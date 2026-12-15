// Tests for the memorial checks. Run from the repository root:
//   deno test --allow-read --allow-write --allow-run supabase/functions/_shared/memorial.test.ts
// (Make the test images first with: python3 supabase/tests/make_fixtures.py)
import { checkImage, cleanText, isPaidMemorialCheckout, isSessionId, isToken, newToken, validateFields } from "./memorial.ts";

const FIX = new URL("../../tests/fixtures/", import.meta.url);
const read = (name: string) => Deno.readFileSync(new URL(name, FIX));
const has = (b: Uint8Array, text: string) => new TextDecoder("latin1").decode(b).includes(text);

function assert(cond: unknown, msg: string): asserts cond {
  if (!cond) throw new Error(msg);
}

/** Opens the cleaned file with Pillow (Python) to prove it is still a valid image. */
async function decodesWithPillow(bytes: Uint8Array): Promise<string> {
  const p = await Deno.makeTempFile();
  await Deno.writeFile(p, bytes);
  const out = await new Deno.Command("python3", {
    args: ["-c", "import sys;from PIL import Image;im=Image.open(sys.argv[1]);im.load();print(im.format,im.size[0],im.size[1],len(im.getexif()))", p],
  }).output();
  await Deno.remove(p);
  assert(out.code === 0, "Pillow could not open the cleaned image: " + new TextDecoder().decode(out.stderr));
  return new TextDecoder().decode(out.stdout).trim();
}

// ------------------------------------------------------------ good photos
const good: [string, string, number, number][] = [
  ["jpeg-exif-gps.jpg", "jpeg", 400, 300],
  ["jpeg-progressive.jpg", "jpeg", 400, 300],
  ["png-text.png", "png", 300, 260],
  ["png-rgba.png", "png", 250, 250],
  ["webp-exif.webp", "webp", 320, 240],
  ["webp-lossless.webp", "webp", 260, 210],
  ["webp-plain.webp", "webp", 300, 300],
];
for (const [file, type, w, h] of good) {
  Deno.test(`accepts ${file} and strips hidden data`, async () => {
    const r = checkImage(read(file));
    assert(r.ok, `${file} was refused: ${!r.ok && r.error}`);
    assert(r.image.type === type, `type ${r.image.type}`);
    assert(r.image.width === w && r.image.height === h, `size ${r.image.width}x${r.image.height}`);
    for (const secret of ["SECRET", "Exif", "TestCam", "<?php", "<script"]) {
      assert(!has(r.image.bytes, secret), `${file}: "${secret}" still present after cleaning`);
    }
    const info = await decodesWithPillow(r.image.bytes);
    const [fmt, pw, ph, exifCount] = info.split(" ");
    assert(fmt === { jpeg: "JPEG", png: "PNG", webp: "WEBP" }[type], `Pillow format ${fmt}`);
    assert(+pw === w && +ph === h, `Pillow size ${pw}x${ph}`);
    assert(exifCount === "0", `EXIF entries left: ${exifCount}`);
  });
}

// ------------------------------------------------------------ bad files
const bad: [string, RegExp][] = [
  ["too-small.jpg", /too small/],
  ["too-wide.png", /dimensions are too large/],
  ["animated.png", /Animated/],
  ["animated.webp", /Animated/],
  ["real.gif", /JPG, PNG or WebP/],
  ["fake.jpg", /JPG, PNG or WebP/],
  ["image.svg", /JPG, PNG or WebP/],
  ["truncated.jpg", /couldn't be read/],
  ["empty.jpg", /choose a photo/],
];
for (const [file, msg] of bad) {
  Deno.test(`refuses ${file}`, () => {
    const r = checkImage(read(file));
    assert(!r.ok, `${file} was accepted`);
    assert(msg.test(r.error), `${file}: unexpected message "${r.error}"`);
  });
}

Deno.test("refuses files over 5 MB", () => {
  const big = new Uint8Array(5 * 1024 * 1024 + 1);
  big.set(read("jpeg-exif-gps.jpg"));
  const r = checkImage(big);
  assert(!r.ok && /too large/.test(r.error), "big file accepted");
});

Deno.test("refuses random bytes and corrupted images without crashing", () => {
  const src = read("jpeg-exif-gps.jpg");
  for (let n = 0; n < 300; n++) {
    const b = src.slice();
    for (let k = 0; k < 20; k++) b[4 + Math.floor(Math.random() * (b.length - 4))] = Math.floor(Math.random() * 256);
    checkImage(b); // must never throw
    const r = new Uint8Array(1000); crypto.getRandomValues(r);
    checkImage(r);
  }
  for (const f of ["png-text.png", "webp-exif.webp"]) {
    const s = read(f);
    for (let cut = 1; cut < s.length; cut += 7) checkImage(s.subarray(0, cut));
  }
});

// ------------------------------------------------------------ text
const today = new Date("2026-12-15T12:00:00Z");

Deno.test("valid memorial text", () => {
  const r = validateFields({ rabbit_name: "  Bramble \n", date_of_birth: "2015-04-01", date_of_passing: "2026-11-30", tribute: "Our  gentle girl.\r\n\r\n\r\n\r\nForever loved." }, today);
  assert(r.ok, "should be ok");
  assert(r.value.rabbit_name === "Bramble", r.value.rabbit_name);
  assert(r.value.tribute === "Our gentle girl.\n\nForever loved.", JSON.stringify(r.value.tribute));
});

Deno.test("dates are optional and empty tribute becomes null", () => {
  const r = validateFields({ rabbit_name: "Pip", date_of_birth: "", tribute: "   " }, today);
  assert(r.ok && r.value.date_of_birth === null && r.value.date_of_passing === null && r.value.tribute === null, JSON.stringify(r));
});

Deno.test("text problems are reported", () => {
  const cases: [Record<string, unknown>, RegExp][] = [
    [{ rabbit_name: "" }, /name/],
    [{ rabbit_name: "   ​ " }, /name/],
    [{ rabbit_name: "!!!" }, /name/],
    [{ rabbit_name: "x".repeat(61) }, /60/],
    [{ rabbit_name: "Pip", tribute: "x".repeat(501) }, /500/],
    [{ rabbit_name: "Pip", date_of_birth: "2026-02-30" }, /valid date/],
    [{ rabbit_name: "Pip", date_of_birth: "15/04/2015" }, /valid date/],
    [{ rabbit_name: "Pip", date_of_passing: "2027-06-01" }, /future/],
    [{ rabbit_name: "Pip", date_of_birth: "1900-01-01" }, /past/],
    [{ rabbit_name: "Pip", date_of_birth: "2020-01-01", date_of_passing: "2019-01-01" }, /before/],
    [{ rabbit_name: 42 }, /name/],
  ];
  for (const [input, msg] of cases) {
    const r = validateFields(input, today);
    assert(!r.ok, `accepted ${JSON.stringify(input)}`);
    assert(r.errors.some((e) => msg.test(e)), `${JSON.stringify(input)} -> ${r.errors}`);
  }
});

Deno.test("tribute exactly 500 characters (including emoji) is allowed", () => {
  const r = validateFields({ rabbit_name: "Pip", tribute: "🐰".repeat(500) }, today);
  assert(r.ok, "500 emoji refused");
});

Deno.test("control and invisible characters are removed, HTML is kept as plain text", () => {
  assert(cleanText("Bun\u0000ny‮", false) === "Bunny", "control chars");
  assert(cleanText("<b>Pip</b>", false) === "<b>Pip</b>", "html should stay as text (it is displayed as text, never as HTML)");
});

// ------------------------------------------------------------ payment checks
const paid = { mode: "payment", status: "complete", payment_status: "paid", amount_total: 500, currency: "gbp", metadata: { purpose: "rainbow_bridge_memorial" } };

Deno.test("only a paid £5 GBP memorial checkout counts", () => {
  assert(isPaidMemorialCheckout(paid).ok, "good checkout refused");
  const bad = [
    { ...paid, payment_status: "unpaid" },
    { ...paid, payment_status: "no_payment_required" },
    { ...paid, status: "open" },
    { ...paid, amount_total: 499 },
    { ...paid, amount_total: 50000 },
    { ...paid, currency: "usd" },
    { ...paid, mode: "subscription" },
    { ...paid, metadata: {} },
    { ...paid, metadata: null },
  ];
  for (const s of bad) assert(!isPaidMemorialCheckout(s).ok, `accepted ${JSON.stringify(s)}`);
});

Deno.test("ids and tokens", () => {
  const t = newToken();
  assert(isToken(t) && t.length === 43, t);
  assert(newToken() !== t, "tokens repeat");
  assert(!isToken("short") && !isToken("x".repeat(31)) && !isToken("a b".repeat(20)), "bad token accepted");
  assert(isSessionId("cs_test_a1B2c3D4e5F6g7H8i9J0"), "session id");
  assert(!isSessionId("cs_test_../../etc") && !isSessionId("pi_123") && !isSessionId(""), "bad session id accepted");
});
