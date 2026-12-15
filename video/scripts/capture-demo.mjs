import { mkdtemp, readFile, copyFile, rm, writeFile } from "node:fs/promises";
import { execFileSync } from "node:child_process";
import { tmpdir } from "node:os";
import path from "node:path";
import { chromium } from "playwright";
import { assertNoUnsafeNetwork, blockUnsafeNetwork, requireDemoUrl, verifyApiWebSocketBlocked } from "./recovery-demo.mjs";

const root = path.resolve(import.meta.dirname, "..");
const { fps } = JSON.parse(await readFile(path.join(root, "timing.json"), "utf8"));
const output = path.join(root, "public", "kubeaquarium-footage.webm");
const beatsFile = path.join(root, "public", "kubeaquarium-beats.json");
const url = requireDemoUrl();
const W = 1280;
const H = 720;
const timeout = 10_000;
const expectedController = { uid: "demo-rs-checkout", kind: "ReplicaSet", name: "checkout-demo" };

const rawDir = await mkdtemp(path.join(tmpdir(), "aquarium-frames-"));
const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: W, height: H } });
const session = await page.context().newCDPSession(page);
const start = new Date();
await page.clock.install({ time: start });
await page.clock.pauseAt(new Date(start.getTime() + 1000));

// Advance the actual app by one output frame, even on a slow software GPU.
// Capture the HUD and WebGL together. Rounding the absolute time prevents
// fractional milliseconds from accumulating over the length of the film.
let frame = 0;
const timeAt = index => Math.round(index * 1000 / fps);
async function capture() {
  await page.clock.fastForward(timeAt(frame + 1) - timeAt(frame));
  const { data } = await session.send("Page.captureScreenshot", { format: "jpeg", quality: 96 });
  await writeFile(path.join(rawDir, frame + ".jpg"), data, "base64");
  frame++;
}
async function hold(seconds) {
  for (let i = 0; i < Math.round(seconds * fps); i++) await capture();
}
async function until(predicate, description) {
  for (let i = 0; i < fps * timeout / 1000; i++) {
    if (await predicate()) return;
    await capture();
  }
  throw new Error("Timed out waiting for " + description);
}

const errors = [];
page.on("pageerror", (error) => errors.push(String(error)));
const violations = await blockUnsafeNetwork(page);
const beats = [];

const beat = (name) => {
  const at = frame / fps;
  beats.push({ name, at });
  console.log(`[beat +${at.toFixed(1)}s] ${name}`);
};

async function waitForPhase(phase) {
  const card = page.locator(`[data-operation-phase="${phase}"][data-target-uid="demo-mission-old"]`);
  await until(() => card.isVisible(), phase);
  return card;
}

try {
  await page.goto(url, { waitUntil: "domcontentloaded" });
  const mission = page.locator("#demo-mission");
  await mission.getByText("SIMULATED · No cluster changes", { exact: true }).waitFor({ state: "visible", timeout });
  await page.clock.runFor(300);
  await until(() => page.evaluate(() => window.__kubeaquarium?.pods > 0), "initial pods");
  await page.addStyleTag({ content: "#stats-container { display: none !important; }" });
  await until(() => page.locator('.namespace-label.visible').first().isVisible(), 'namespace labels');
  beat("overview");
  await hold(1);
  await page.mouse.move(900, 400);
  await page.mouse.down();
  for (let i = 1; i <= 3 * fps; i++) {
    const t = (1 - Math.cos(Math.PI * i / (3 * fps))) / 2;
    await page.mouse.move(900 - 170 * t, 400 + 55 * t);
    await capture();
  }
  await page.mouse.up();
  await hold(.5);

  await page.keyboard.press('/');
  await page.locator('#search-input').fill('ns:bench-payments');
  await page.waitForFunction(() => window.__kubeaquarium?.matched > 0);
  beat('filter');
  await hold(3);
  await page.keyboard.press('Escape');
  await page.keyboard.press('ControlOrMeta+k');
  await page.locator('#radar-input').fill('checkout');
  await page.waitForFunction(() => getComputedStyle(document.getElementById('radar')).opacity === '1');
  beat('radar');
  await hold(3);
  await page.keyboard.press('Escape');

  await page.keyboard.press('f');
  await page.waitForFunction(() => window.__kubeaquarium?.diveMode === true);
  await page.locator('#camera-settings summary').click();
  beat('fleet');
  for (const model of ['nautilus', 'manta', 'atlas', 'prometoast', 'argo-squid', 'chaos-chimp']) {
    await page.locator(`#submarine-model input[value="${model}"]`).check();
    await hold(1.5);
  }
  await page.locator('#camera-settings summary').click();
  await page.locator('#overview-toggle').click();
  await page.waitForFunction(() => !window.__kubeaquarium?.diveMode);

  await mission.getByRole("button", { name: "Find pod" }).click();
  await mission.getByRole("button", { name: "Inspect failure" }).click();
  await page.locator("#demo-mission[data-mission-step=fire]").waitFor({ state: "visible", timeout });
  beat("inspect");
  await hold(4);
  if (await page.locator('#d-count').textContent() !== '3' ||
      await page.locator('#d-cpu').textContent() !== '2 cores' ||
      await page.locator('#d-mem').textContent() !== '4 GiB') {
    throw new Error("Unexpected resources or cargo for the simulated checkout pod");
  }

  // The local demo URL and visible simulation badge were confirmed before attack input.
  await mission.getByRole("button", { name: "Prepare submarine" }).click();
  await until(() => page.evaluate(() => window.__kubeaquarium?.diveMode === true), "dive");
  beat("dive");
  await hold(3);
  await page.mouse.click(W / 2, H / 2);
  await waitForPhase("accepted");
  beat("request");
  await waitForPhase("absent");
  beat("absent");
  await waitForPhase("candidate");
  beat("candidate");
  const ready = await waitForPhase("ready");
  const candidate = await ready.getAttribute("data-candidate-uid");
  if (candidate !== "demo-mission-new") {
    throw new Error(`Unexpected Ready candidate: ${candidate}`);
  }
  for (const [field, value] of Object.entries(expectedController)) {
    const targetController = await ready.getAttribute(`data-target-controller-${field}`);
    const candidateController = await ready.getAttribute(`data-candidate-controller-${field}`);
    if (targetController !== value || candidateController !== value) {
      throw new Error(`Unexpected controller ${field}: target=${targetController}, candidate=${candidateController}, expected=${value}`);
    }
  }
  beat("ready");
  await hold(4);

  await page.locator('#overview-toggle').click();
  await page.waitForFunction(() => !window.__kubeaquarium?.diveMode);
  await hold(.8);
  beat("closing");
  await hold(4);
  assertNoUnsafeNetwork(violations);
  await verifyApiWebSocketBlocked(page, violations);
  if (errors.length) throw new Error(`Page errors: ${errors.join("\n")}`);

  const encoded = path.join(rawDir, "capture.webm");
  execFileSync("ffmpeg", [
    "-loglevel", "error", "-framerate", String(fps), "-i", path.join(rawDir, "%d.jpg"),
    "-pix_fmt", "yuv420p", "-c:v", "libvpx-vp9", "-row-mt", "1", "-threads", "4",
    "-speed", "5", "-crf", "21", "-b:v", "0", encoded,
  ]);
  await copyFile(encoded, output);
} finally {
  await browser.close();
  await rm(rawDir, { recursive: true });
}
await writeFile(beatsFile, `${JSON.stringify(beats, null, 2)}\n`);
console.log(JSON.stringify({ video: output, beats }, null, 2));
