import { chromium } from 'playwright';
import { writeFile } from 'node:fs/promises';
import { assertNoUnsafeNetwork, blockUnsafeNetwork, requireDemoUrl } from './recovery-demo.mjs';

// Bake transparent portraits from the same meshes used in the cockpit.
// The picker needs neither a second live renderer nor remote model files.
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ viewport: { width: 1440, height: 640 } });
  const blocked = await blockUnsafeNetwork(page);
  const errors = [];
  page.on('pageerror', error => errors.push(error));
  await page.goto(requireDemoUrl());
  await page.waitForFunction(() => window.__kubeaquarium?.pods > 0);
  const thumbnails = await page.evaluate(async () => {
    window.__kubeaquarium.pause();
    document.getElementById("stats-container").style.display = "none";
    const T = await import('/node_modules/.vite/deps/three.js');
    const { buildSubmarineCockpit, SUBMARINE_MODELS } = await import('/src/submarine.ts');
    const renderer = new T.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(640, 400);
    const camera = new T.OrthographicCamera(-1.2,1.2,.75,-.75,.1,20);
    const scene = new T.Scene();
    const light = new T.DirectionalLight(0xfff4dc, 2);
    light.position.set(4,3,5);
    scene.add(light, new T.AmbientLight(0xd2eaff, 1.1));
    const sheet = document.createElement('div');
    sheet.style.cssText = 'position:fixed;inset:0;z-index:9999;display:grid;grid-template-columns:repeat(3,1fr);background:linear-gradient(#0b2a43,#041421);color:white';
    document.body.append(sheet);
    const result = {};
    for (const [i,model] of SUBMARINE_MODELS.entries()) {
      const vessel = buildSubmarineCockpit(model.id);
      vessel.position.set(0,0,0);
      vessel.scale.setScalar(1);
      scene.add(vessel);
      vessel.salvage?.animate(.08,0);
      camera.position.set(i < 3 ? 2.8 : 1.25, i < 3 ? 2.6 : 1.45, 6);
      camera.lookAt(0,0,0);
      camera.updateMatrixWorld();
      const bounds = new T.Box3();
      vessel.updateMatrixWorld(true);
      vessel.traverse(child => {
        if (!child.isMesh) return;
        const matrix = camera.matrixWorldInverse.clone().multiply(child.matrixWorld);
        const points = child.geometry.attributes.position;
        const point = new T.Vector3();
        for (let j=0;j<points.count;j++) bounds.expandByPoint(point.fromBufferAttribute(points,j).applyMatrix4(matrix));
      });
      const center = bounds.getCenter(new T.Vector3()), size = bounds.getSize(new T.Vector3());
      vessel.position.set(-center.x,-center.y,0).applyQuaternion(camera.quaternion);
      camera.zoom = .89 * Math.min(2.4 / size.x,1.5 / size.y);
      camera.updateProjectionMatrix();
      renderer.render(scene,camera);
      const canvas = document.createElement('canvas');
      canvas.width = 256;
      canvas.height = 160;
      const ctx = canvas.getContext('2d');
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(renderer.domElement,0,0,256,160);
      result[model.id] = canvas.toDataURL('image/webp', .93).split(',')[1];
      const tile = document.createElement('div');
      tile.style.cssText = 'display:grid;justify-items:center;align-content:center;background:radial-gradient(ellipse at center,'+model.color+'21,transparent 68%)';
      const image = document.createElement('img');
      image.src = renderer.domElement.toDataURL();
      image.width = 354;
      await image.decode();
      const name = document.createElement('div');
      name.style.cssText = 'font:600 25px system-ui;color:'+model.color;
      name.textContent = model.name;
      tile.append(image,name);
      sheet.append(tile);
      scene.remove(vessel);
    }
    return result;
  });
  await page.screenshot({ path: 'docs/screenshots/fleet.png' });
  for (const [name, data] of Object.entries(thumbnails)) {
    await writeFile('web/src/hud/fleet/' + name + '.webp', Buffer.from(data,'base64'));
  }
  assertNoUnsafeNetwork(blocked);
  if (errors.length) throw errors[0];
} finally {
  await browser.close();
}
