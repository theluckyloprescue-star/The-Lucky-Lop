// Checks used by the Rainbow Bridge functions. Pure code, no network or
// database access, so it can be tested on its own (see memorial.test.ts).

export const PRICE_PENCE = 500;
export const CURRENCY = "gbp";
export const PURPOSE = "rainbow_bridge_memorial";

export const LIMITS = {
  nameMax: 60,
  tributeMax: 500,
  reasonMax: 500,
  photoMaxBytes: 5 * 1024 * 1024, // 5 MB, matches the storage bucket limit
  photoMinSide: 200, // pixels
  photoMaxSide: 6000, // pixels
  photoMaxPixels: 30_000_000,
  earliestYear: 1980,
};

// ---------------------------------------------------------------- text

export type MemorialFields = {
  rabbit_name: string;
  date_of_birth: string | null;
  date_of_passing: string | null;
  tribute: string | null;
};

/** Removes control characters (keeping line breaks if allowed) and tidies spaces. */
export function cleanText(input: unknown, allowNewlines: boolean): string {
  if (typeof input !== "string") return "";
  let s = input.normalize("NFC").replace(/\r\n?/g, "\n");
  // strip control chars, zero-width and bidi-override characters
  s = s.replace(/[\u0000-\u0008\u000B-\u001F\u007F-\u009F​-‏‪-‮⁦-⁩﻿]/g, "");
  if (allowNewlines) {
    s = s.split("\n").map((l) => l.replace(/[ \t]+/g, " ").trim()).join("\n").replace(/\n{3,}/g, "\n\n");
  } else {
    s = s.replace(/\s+/g, " ");
  }
  return s.trim();
}

function parseDate(input: unknown, label: string, errors: string[], today: Date): string | null {
  if (input === undefined || input === null || input === "") return null;
  if (typeof input !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(input)) {
    errors.push(`${label} isn't a valid date.`);
    return null;
  }
  const d = new Date(input + "T00:00:00Z");
  if (isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== input) {
    errors.push(`${label} isn't a valid date.`);
    return null;
  }
  if (d.getUTCFullYear() < LIMITS.earliestYear) {
    errors.push(`${label} is too far in the past.`);
    return null;
  }
  const todayUTC = Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate());
  if (d.getTime() > todayUTC + 24 * 3600 * 1000) { // allow a day for time zones
    errors.push(`${label} can't be in the future.`);
    return null;
  }
  return input;
}

/** Checks the written parts of a memorial. Returns cleaned values or a list of problems. */
export function validateFields(
  raw: Record<string, unknown>,
  today = new Date(),
): { ok: true; value: MemorialFields } | { ok: false; errors: string[] } {
  const errors: string[] = [];
  const name = cleanText(raw.rabbit_name, false);
  if (!name) errors.push("Please enter your rabbit's name.");
  else if ([...name].length > LIMITS.nameMax) errors.push(`The name can be up to ${LIMITS.nameMax} characters.`);
  else if (!/\p{L}|\p{N}/u.test(name)) errors.push("Please enter your rabbit's name.");

  const tribute = cleanText(raw.tribute, true);
  if ([...tribute].length > LIMITS.tributeMax) errors.push(`The tribute can be up to ${LIMITS.tributeMax} characters.`);

  const dob = parseDate(raw.date_of_birth, "Date of birth", errors, today);
  const dop = parseDate(raw.date_of_passing, "Date of passing", errors, today);
  if (dob && dop && dob > dop) errors.push("The date of birth must be before the date of passing.");

  if (errors.length) return { ok: false, errors };
  return { ok: true, value: { rabbit_name: name, date_of_birth: dob, date_of_passing: dop, tribute: tribute || null } };
}

export function isUuid(s: unknown): s is string {
  return typeof s === "string" && /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(s);
}

export function isToken(s: unknown): s is string {
  return typeof s === "string" && /^[A-Za-z0-9_-]{32,128}$/.test(s);
}

export function isSessionId(s: unknown): s is string {
  return typeof s === "string" && /^cs_(test|live)_[A-Za-z0-9]{10,250}$/.test(s);
}

/** A long random code for the private "finish your memorial" link. */
export function newToken(): string {
  const b = new Uint8Array(32);
  crypto.getRandomValues(b);
  return btoa(String.fromCharCode(...b)).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

// ---------------------------------------------------------------- Stripe

type CheckoutLike = {
  mode?: string | null;
  payment_status?: string | null;
  status?: string | null;
  amount_total?: number | null;
  currency?: string | null;
  metadata?: Record<string, string> | null;
};

/** True only for a completed, paid, £5.00 GBP Rainbow Bridge checkout. */
export function isPaidMemorialCheckout(s: CheckoutLike): { ok: true } | { ok: false; reason: string } {
  if (s.metadata?.purpose !== PURPOSE) return { ok: false, reason: "not a memorial checkout" };
  if (s.mode !== "payment") return { ok: false, reason: "wrong mode" };
  if (s.status && s.status !== "complete") return { ok: false, reason: "checkout not complete" };
  if (s.payment_status !== "paid") return { ok: false, reason: "not paid" };
  if (s.amount_total !== PRICE_PENCE) return { ok: false, reason: `wrong amount ${s.amount_total}` };
  if ((s.currency || "").toLowerCase() !== CURRENCY) return { ok: false, reason: `wrong currency ${s.currency}` };
  return { ok: true };
}

// ---------------------------------------------------------------- images

export type ImageType = "jpeg" | "png" | "webp";
export const IMAGE_EXT: Record<ImageType, string> = { jpeg: "jpg", png: "png", webp: "webp" };
export const IMAGE_MIME: Record<ImageType, string> = { jpeg: "image/jpeg", png: "image/png", webp: "image/webp" };

export type CheckedImage = { type: ImageType; width: number; height: number; bytes: Uint8Array };

const u16be = (b: Uint8Array, i: number) => (b[i] << 8) | b[i + 1];
const u32be = (b: Uint8Array, i: number) => ((b[i] << 24) >>> 0) + (b[i + 1] << 16) + (b[i + 2] << 8) + b[i + 3];
const u16le = (b: Uint8Array, i: number) => b[i] | (b[i + 1] << 8);
const u24le = (b: Uint8Array, i: number) => b[i] | (b[i + 1] << 8) | (b[i + 2] << 16);
const u32le = (b: Uint8Array, i: number) => (b[i] | (b[i + 1] << 8) | (b[i + 2] << 16) | (b[i + 3] << 24)) >>> 0;
const ascii = (b: Uint8Array, i: number, n: number) => String.fromCharCode(...b.subarray(i, i + n));

class BadImage extends Error {}

/** JPEG: checks the structure, reads the size and rebuilds the file
 *  without metadata segments (EXIF incl. GPS location, XMP, comments)
 *  and without anything hidden after the end of the image. */
function jpeg(b: Uint8Array): CheckedImage {
  if (b[0] !== 0xff || b[1] !== 0xd8 || b[2] !== 0xff) throw new BadImage("not a JPEG");
  const out: Uint8Array[] = [b.subarray(0, 2)];
  let i = 2, width = 0, height = 0;
  for (;;) {
    if (i + 4 > b.length) throw new BadImage("JPEG ends too early");
    if (b[i] !== 0xff) throw new BadImage("broken JPEG");
    let m = b[i + 1];
    while (m === 0xff) { i++; m = b[i + 1]; } // fill bytes
    if (m === 0xd8 || m === 0xd9 || (m >= 0xd0 && m <= 0xd7) || m === 0x01) throw new BadImage("unexpected JPEG marker");
    const len = u16be(b, i + 2);
    if (len < 2 || i + 2 + len > b.length) throw new BadImage("broken JPEG segment");
    const seg = b.subarray(i, i + 2 + len);
    const isSOF = m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc;
    if (isSOF) { height = u16be(b, i + 5); width = u16be(b, i + 7); }
    // drop APP1–APP13, APP15 and COM; keep APP0 (JFIF), APP14 (Adobe colour info) and image data
    const drop = (m >= 0xe1 && m <= 0xed) || m === 0xef || m === 0xfe;
    if (!drop) out.push(seg);
    i += 2 + len;
    if (m === 0xda) break; // start of scan: compressed data follows
  }
  // copy compressed data up to and including the end-of-image marker
  let end = -1;
  for (let j = i; j + 1 < b.length; j++) {
    if (b[j] === 0xff && b[j + 1] === 0xd9) { end = j + 2; break; }
  }
  if (end < 0) throw new BadImage("JPEG has no end marker");
  out.push(b.subarray(i, end));
  if (!width || !height) throw new BadImage("JPEG has no size");
  return { type: "jpeg", width, height, bytes: concat(out) };
}

/** PNG: checks the structure and size, keeps only image chunks, rejects animation. */
function png(b: Uint8Array): CheckedImage {
  const sig = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
  if (sig.some((v, k) => b[k] !== v)) throw new BadImage("not a PNG");
  const out: Uint8Array[] = [b.subarray(0, 8)];
  let i = 8, width = 0, height = 0, sawIDAT = false;
  const drop = new Set(["tEXt", "zTXt", "iTXt", "eXIf", "tIME"]);
  for (;;) {
    if (i + 12 > b.length) throw new BadImage("PNG ends too early");
    const len = u32be(b, i);
    const type = ascii(b, i + 4, 4);
    if (!/^[A-Za-z]{4}$/.test(type) || i + 12 + len > b.length) throw new BadImage("broken PNG chunk");
    if (i === 8) {
      if (type !== "IHDR" || len !== 13) throw new BadImage("PNG has no header");
      width = u32be(b, i + 8); height = u32be(b, i + 12);
    }
    if (type === "acTL") throw new BadImage("animated images aren't supported");
    if (type === "IDAT") sawIDAT = true;
    if (!drop.has(type)) out.push(b.subarray(i, i + 12 + len));
    i += 12 + len;
    if (type === "IEND") break;
  }
  if (!sawIDAT || !width || !height) throw new BadImage("PNG has no image data");
  return { type: "png", width, height, bytes: concat(out) };
}

/** WebP: checks the container and size, removes EXIF/XMP, rejects animation. */
function webp(b: Uint8Array): CheckedImage {
  if (ascii(b, 0, 4) !== "RIFF" || ascii(b, 8, 4) !== "WEBP") throw new BadImage("not a WebP");
  const riffEnd = 8 + u32le(b, 4);
  if (riffEnd > b.length || riffEnd < 20) throw new BadImage("broken WebP");
  const chunks: Uint8Array[] = [];
  let i = 12, width = 0, height = 0, vp8x: Uint8Array | null = null, sawImage = false;
  while (i + 8 <= riffEnd) {
    const type = ascii(b, i, 4);
    const len = u32le(b, i + 4);
    const total = 8 + len + (len & 1);
    if (i + 8 + len > riffEnd) throw new BadImage("broken WebP chunk");
    const c = b.slice(i, Math.min(i + total, riffEnd));
    if (type === "ANIM" || type === "ANMF") throw new BadImage("animated images aren't supported");
    if (type === "VP8X") {
      if (len < 10) throw new BadImage("broken WebP");
      if (c[8] & 0x02) throw new BadImage("animated images aren't supported");
      width = u24le(c, 12) + 1; height = u24le(c, 15) + 1;
      c[8] &= ~(0x04 | 0x08); // clear the EXIF and XMP flags
      vp8x = c; chunks.push(c);
    } else if (type === "VP8 ") {
      if (len < 10 || c[11] !== 0x9d || c[12] !== 0x01 || c[13] !== 0x2a) throw new BadImage("broken WebP image");
      if (!vp8x) { width = u16le(c, 14) & 0x3fff; height = u16le(c, 16) & 0x3fff; }
      sawImage = true; chunks.push(c);
    } else if (type === "VP8L") {
      if (len < 5 || c[8] !== 0x2f) throw new BadImage("broken WebP image");
      if (!vp8x) {
        const bits = u32le(c, 9);
        width = (bits & 0x3fff) + 1; height = ((bits >>> 14) & 0x3fff) + 1;
      }
      sawImage = true; chunks.push(c);
    } else if (type === "EXIF" || type === "XMP ") {
      // dropped
    } else {
      chunks.push(c); // e.g. ICCP colour profile, ALPH transparency
    }
    i += total;
  }
  if (!sawImage || !width || !height) throw new BadImage("WebP has no image data");
  const body = concat(chunks);
  const head = new Uint8Array(12);
  head.set([0x52, 0x49, 0x46, 0x46]);
  const size = 4 + body.length;
  head[4] = size & 0xff; head[5] = (size >> 8) & 0xff; head[6] = (size >> 16) & 0xff; head[7] = (size >>> 24) & 0xff;
  head.set([0x57, 0x45, 0x42, 0x50], 8);
  return { type: "webp", width, height, bytes: concat([head, body]) };
}

function concat(parts: Uint8Array[]): Uint8Array {
  const out = new Uint8Array(parts.reduce((n, p) => n + p.length, 0));
  let o = 0;
  for (const p of parts) { out.set(p, o); o += p.length; }
  return out;
}

/** Works out what a file really is from its contents (not its name or
 *  the browser's label), checks it, limits its size and dimensions, and
 *  returns a cleaned copy with hidden metadata removed. */
export function checkImage(bytes: Uint8Array): { ok: true; image: CheckedImage } | { ok: false; error: string } {
  if (bytes.length === 0) return { ok: false, error: "Please choose a photo." };
  if (bytes.length > LIMITS.photoMaxBytes) return { ok: false, error: "The photo is too large. Please use one under 5 MB." };
  let image: CheckedImage;
  try {
    if (bytes[0] === 0xff && bytes[1] === 0xd8) image = jpeg(bytes);
    else if (bytes[0] === 0x89 && bytes[1] === 0x50) image = png(bytes);
    else if (ascii(bytes, 0, 4) === "RIFF" && ascii(bytes, 8, 4) === "WEBP") image = webp(bytes);
    else return { ok: false, error: "Please choose a JPG, PNG or WebP photo." };
  } catch (e) {
    const msg = e instanceof BadImage ? e.message : "unreadable";
    if (/animated/.test(msg)) return { ok: false, error: "Animated images can't be used. Please choose a still photo." };
    return { ok: false, error: "That photo couldn't be read. Please try another JPG, PNG or WebP photo." };
  }
  const { width, height } = image;
  if (width < LIMITS.photoMinSide || height < LIMITS.photoMinSide) {
    return { ok: false, error: `The photo is too small. Please use one at least ${LIMITS.photoMinSide} pixels wide and tall.` };
  }
  if (width > LIMITS.photoMaxSide || height > LIMITS.photoMaxSide || width * height > LIMITS.photoMaxPixels) {
    return { ok: false, error: "The photo's dimensions are too large. Please use a smaller photo." };
  }
  return { ok: true, image };
}
