import assert from 'node:assert/strict';
import { chromium } from 'playwright';
const browser = await chromium.launch({args:['--enable-gpu','--use-angle=metal']});
const page = await browser.newPage({viewport:{width:1280,height:720}});
const errors=[]; page.on('pageerror',e=>errors.push(String(e)));
try {
  await page.goto(process.env.DEMO_URL ?? 'http://127.0.0.1:7781/?demo');
  await page.waitForFunction(()=>window.__kubeaquarium?.pods>0);
  const result=await page.evaluate(async()=>{
    window.__kubeaquarium.pause();
    const THREE=await import('/node_modules/.vite/deps/three.js');
    const {layoutNamespaces}=await import('/src/namespaces.ts');
    const {HybridCamera}=await import('/src/camera.ts');
    const {AquariumScene}=await import('/src/scene.ts');
    const check=(v,m)=>{if(!v)throw new Error(m)};
    const state={allocations:new Map()};
    let layouts=layoutNamespaces(['a','b'],new Map([['a',1],['b',100]]),state);
    const old=layouts.get('a').center.clone();
    layouts=layoutNamespaces(['a','b'],new Map([['a',1000],['b',100]]),state);
    const radius=layouts.get('a').radius;
    layouts=layoutNamespaces(['a','b','c'],new Map([['a',1000],['b',100],['c',20]]),state);
    check(layouts.get('a').radius>=radius,'new namespace shrank existing radius');
    layoutNamespaces(['b'],new Map([['b',100]]),state);
    layouts=layoutNamespaces(['a','b','c'],new Map([['a',1000],['b',100],['c',20]]),state);
    check(layouts.get('a').center.equals(old),'namespace reappearance moved center');
    for(const a of layouts.values())for(const b of layouts.values())if(a!==b)check(Math.hypot(a.center.x-b.center.x,a.center.z-b.center.z)-a.radius-b.radius>=4-1e-8,'namespace overlap');
    const canvas=document.createElement('canvas');document.body.append(canvas);
    const camera=new THREE.PerspectiveCamera(55,16/9,.1,500);const hybrid=new HybridCamera(camera,canvas);
    const many=layoutNamespaces(Array.from({length:30},(_,i)=>`ns-${i}`),new Map(),{allocations:new Map()});
    const bounds=new THREE.Box3();for(const l of many.values()){bounds.expandByPoint(l.center.clone().addScalar(l.radius));bounds.expandByPoint(l.center.clone().addScalar(-l.radius));}
    for(const aspect of [16/9,9/16]){camera.aspect=aspect;hybrid.frameBounds(bounds);camera.updateMatrixWorld();for(const l of many.values())for(const x of [-1,1])for(const y of [-1,1])for(const z of [-1,1]){const p=l.center.clone().add(new THREE.Vector3(x,y,z).multiplyScalar(l.radius)).project(camera);check(Math.abs(p.x)<=1&&Math.abs(p.y)<=1&&p.z<1,'overview clips bounds');}}
    const scene=new AquariumScene(canvas);
    scene.setPreferences({lookSensitivity:1,invertY:false,reducedMotion:true});
    scene.rebuildNamespaceBubbles(new Map([['test',4]]), []);
    const base={namespace:'test',containerCount:1,resourceSource:'configured',node:'node',ready:true,restartCount:0,reason:'',cpuMillis:100,memMib:128,createdAt:'2026-09-22T00:00:00Z',controller:null,deletionTimestamp:''};
    for(const [i,phase] of ['Running','Pending','Failed','Succeeded'].entries())scene.upsertPod({...base,containerCount:i+1,uid:String(i),name:String(i),phase},new Map());
    const completed=scene.slots.get('3');const completedPos=completed.pos.clone();scene.simulate(.05);check(completed.pos.equals(completedPos),'completed pod moves');
    scene.showOverview();
    scene.start();
    const nextFrame = () => new Promise(resolve => requestAnimationFrame(resolve));
    await nextFrame();
    const states = [scene.nearWhales, scene.farWhales].flatMap(batch =>
      Array.from({length: batch.count}, (_, i) => batch.geometry.getAttribute('tintAndState').getW(i))
    ).sort();
    const full = scene.nearWhales.geometry.index.count;
    check(scene.farWhales.geometry.index.count < full / 2, 'distant whales must use fewer triangles');
    const boxes = () => scene.cargo.children.reduce((n, batch) => n + batch.count, 0);
    check(boxes() === 10, 'expected one box per workload container');
    const before = completed.pos.clone();
    completed.pos.set(10000, 10000, 10000);
    await nextFrame();
    check(scene.nearWhales.count + scene.farWhales.count === 3, 'offscreen whale was rendered');
    check(boxes() === 6, 'offscreen cargo still rendered');
    completed.pos.copy(before);
    completed.baseScale = .01;
    await nextFrame();
    check(boxes() === 10, 'distant pod lost its containers');
    const far = scene.farWhales;
    check(far.count > 0 && far.geometry.getAttribute('tintAndState').getW(far.count - 1) === 3,
      'distant completed pod lost its status');
    scene.setFocused(completed.uid);
    await nextFrame();
    const near = scene.nearWhales;
    check(near.count > 0 && near.geometry.getAttribute('tintAndState').getW(near.count - 1) === 3,
      'focused pod must regain full detail and retain its status');
    const updated = {...base,uid:'3',name:'3',phase:'Succeeded',containerCount:17,cpuMillis:8000,memMib:16384};
    scene.upsertPod(updated, new Map());
    await nextFrame();
    check(boxes() === 23 && completed.pos.equals(before), 'update truncated cargo or moved the focused pod');
    check(completed.baseScale > scene.slots.get('0').baseScale * 4, 'large workload not obvious');
    scene.setFocused(null);
    scene.paused = true;
    check(states.join() === '0,1,2,3',`incorrect instance states ${states}`);
    const returning={...base,uid:'returning',name:'returning',namespace:'returning',phase:'Running'};
    scene.rebuildNamespaceBubbles(new Map([['returning',1]]), []);
    scene.upsertPod(returning,new Map());
    scene.reconcilePods(new Set());
    scene.rebuildNamespaceBubbles(new Map(), []);
    scene.rebuildNamespaceBubbles(new Map([['returning',1]]), []);
    scene.upsertPod(returning,new Map());
    check(scene.bubbleMembers.get('returning')?.has('returning'),'returning pod remains a bubble member during its removal animation');
    scene.showOverview();scene.camera.updateMatrixWorld();scene.computeNamespaceLabelTargets();
    check(scene.getNamespaceLabelTargets().find(target=>target.namespace==='returning')?.total===1,'returning pod is counted by the namespace summary');
    scene.rebuildNamespaceBubbles(new Map([['test',4],['returning',1]]), []);
    for (const [i,phase] of ['Running','Pending','Failed','Succeeded'].entries()) scene.upsertPod({...base,containerCount:i+1,uid:String(i),name:String(i),phase},new Map());
    scene.camera.position.set(500, 20, 500);
    const distantPose = scene.camera.position.clone();
    scene.resolveSubmarineCollisions();
    check(scene.camera.position.equals(distantPose), 'dive clamps a large cluster to the old world radius');
    scene.setInputBlocked(true);
    scene.camera.position.copy(scene.slots.get('0').pos).add(new THREE.Vector3(.1, 0, 0));
    const blockedPose = scene.camera.position.clone();
    scene.resolveSubmarineCollisions();
    check(scene.camera.position.equals(blockedPose), 'pod collision moves camera while a panel blocks input');
    scene.setInputBlocked(false);
    scene.showOverview();check(Math.exp(-((scene.scene.fog.density*scene.camera.position.length())**2))>=.5,'overview fog hides cluster');
    const panel=document.getElementById('detail');panel.classList.remove('hidden');
    for(const scale of [.3,3]){scene.slots.get('0').baseScale=scale;scene.focusOnPod('0');scene.camera.updateMatrixWorld();const p=scene.slots.get('0').pos.clone().project(scene.camera);const px=(p.x*.5+.5)*innerWidth;check(px<panel.getBoundingClientRect().left,'focused pod behind detail');const d=scene.camera.position.distanceTo(scene.slots.get('0').pos);const r=scale*1.72;check(r/(Math.sqrt(d*d-r*r)*Math.tan(THREE.MathUtils.degToRad(scene.camera.fov)/2))<=.601,'focused pod exceeds 60%');}
    panel.classList.add('hidden');
    scene.setReducedMotion(false);scene.spawnExplosion(new THREE.Vector3(),new THREE.Vector3(0,0,1));
    check(scene.particles.length===12&&scene.fragments.length===4,'normal impact particle budgets');check(scene.particles.every(p=>p.ttl<=.45)&&scene.fragments.every(p=>p.ttl<=.45),'normal impact lifetime');scene.updateExplosionFx(0);check(scene.flashMat.opacity<=.25,'flash opacity');
    scene.particles=[];scene.fragments=[];scene.setReducedMotion(true);scene.spawnExplosion(new THREE.Vector3(),new THREE.Vector3(0,0,1));check(scene.particles.length===6&&scene.fragments.length===0&&!scene.flashMesh.visible,'reduced impact budgets');check(scene.particles.every(p=>p.ttl<=.25),'reduced impact lifetime');
    scene.particles = [];
    scene.setSubmarineModel('atlas');
    scene.toggleDive();
    const rotors = scene.submarine.rotors;
    scene.updateSubmarine(.05);
    check(rotors.every(rotor => rotor.rotation.z === 0) && scene.particles.length === 0,
      'reduced motion must suppress rotor animation and wakes');
    scene.setReducedMotion(false);
    scene.updateSubmarine(.05);
    check(rotors.every(rotor => rotor.rotation.z > 0), 'drives did not spin in dive mode');
    check(scene.particles.length === 2, 'Atlas must emit from both drives');
    scene.camera.updateMatrixWorld();
    for (const [i, particle] of scene.particles.entries()) {
      const source = rotors[i].getWorldPosition(new THREE.Vector3());
      check(particle.pos.distanceTo(source) < .2, 'wake detached from rotor');
      check(scene.camera.worldToLocal(particle.pos.clone()).z < 0, 'wake spawned behind camera');
    }
    scene.setSubmarineModel('chaos-chimp');
    const key = scene.submarine.getObjectByName('clockwork');
    const idle = key.rotation.clone();
    scene.ocean.time.value = 1;
    scene.updateSubmarine(.05);
    check(!key.rotation.equals(idle), 'clockwork must turn while diving');
    scene.setReducedMotion(true);
    scene.updateSubmarine(.05);
    check(key.rotation.equals(idle), 'reduced motion must stop the clockwork');
    canvas.remove();return {states};
  });
  assert.deepEqual(errors,[]);console.log('scene layout, state, focus and impact checks passed',result);
} finally {await browser.close();}
