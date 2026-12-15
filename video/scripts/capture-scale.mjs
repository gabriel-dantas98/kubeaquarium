import { chromium } from 'playwright';
import { assertNoUnsafeNetwork, blockUnsafeNetwork, requireDemoUrl } from './recovery-demo.mjs';

// Compare real meshes at the same distance without the inspection camera's zoom.
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 540 } });
  const blocked = await blockUnsafeNetwork(page);
  const errors = [];
  page.on('pageerror', error => errors.push(error));
  await page.goto(requireDemoUrl());
  await page.waitForFunction(() => window.__kubeaquarium?.pods > 0);
  await page.evaluate(async () => {
    window.__kubeaquarium.pause();
    const T = await import('/node_modules/.vite/deps/three.js');
    const { WhaleBatch, Cargo, buildWhaleMaterial } = await import('/src/whale.ts');
    const { resourceScale } = await import('/src/namespaces.ts');
    const { water, motes } = (await import('/src/water.ts')).createWater();
    const scene = new T.Scene();
    const camera = new T.PerspectiveCamera(35, innerWidth / innerHeight, .1, 100);
    const pixels = 46;
    camera.position.z = innerHeight / (2 * pixels * Math.tan(T.MathUtils.degToRad(camera.fov / 2)));
    const renderer = new T.WebGLRenderer({ antialias: true });
    renderer.setSize(innerWidth, innerHeight);
    const material = buildWhaleMaterial();
    const whales = new WhaleBatch(material, 3, 'near');
    const cargo = new Cargo(material, 16);
    scene.add(whales, cargo, water, motes);
    const chart = document.createElement('div');
    chart.style.cssText = 'position:fixed;inset:0;z-index:10000;background:#041421;color:white';
    chart.append(renderer.domElement);
    document.body.append(chart);
    for (const [x, cpu, mem, count] of [[180, 100, 128, 1], [560, 1000, 1024, 2], [1090, 4000, 8192, 5]]) {
      const scale = resourceScale(cpu, mem);
      const body = new T.Matrix4().makeRotationY(-.21);
      body.scale(new T.Vector3(scale, scale, scale));
      body.setPosition((x - innerWidth / 2) / pixels + .15 * scale, -.28, 0);
      const blue = new T.Color(0x2496ed);
      whales.append(body, blue, 0, 64);
      cargo.append(body, count, blue, 0, 64);
      const caption = document.createElement('div');
      caption.style.cssText = `position:absolute;left:${x}px;bottom:35px;transform:translateX(-50%);text-align:center;white-space:nowrap;font:600 25px system-ui`;
      caption.textContent = `${cpu < 1000 ? cpu + 'm' : cpu / 1000 + (cpu === 1000 ? ' core' : ' cores')}  ·  ${mem < 1024 ? mem + ' MiB' : mem / 1024 + ' GiB'}`;
      const boxes = document.createElement('div');
      boxes.style.cssText = 'margin-top:6px;color:#82e9ed;font:20px system-ui';
      boxes.textContent = count + (count === 1 ? ' container' : ' containers');
      caption.append(boxes);
      chart.append(caption);
    }
    whales.upload();
    cargo.upload();
    renderer.render(scene, camera);
  });
  await page.screenshot({ path: 'docs/screenshots/whale-scale.png' });
  assertNoUnsafeNetwork(blocked);
  if (errors.length) throw errors[0];
} finally {
  await browser.close();
}
