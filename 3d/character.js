// The 3D woman in the opening. Hair, skin and clothes colours are set here.
import { Scene, PerspectiveCamera, WebGLRenderer, HemisphereLight, DirectionalLight, AnimationMixer, LoopOnce, Group, Mesh, MeshStandardMaterial, PlaneGeometry, TubeGeometry, SphereGeometry, QuadraticBezierCurve3, Matrix4, Float32BufferAttribute, MeshBasicMaterial, CanvasTexture, Quaternion, Vector3, Box3 } from './three.module.min.js';
import { GLTFLoader } from './GLTFLoader.js';
import { mergeVertices } from './BufferGeometryUtils.js';

const colours = { Hair_Blond: '#2b1812', Skin: '#dda680', Black: '#1f1a1c', White: '#f7f1e9' };
const UP = new Vector3(0, 1, 0), SIDE = new Vector3(1, 0, 0);

// Shape changes, in the model file's own units (x across, y back, z up; U is about a thousandth of a head)
const U = 1e-5, clamp = v => Math.max(0, Math.min(1, v));
const shape = {
  // Longer hair: the back falls behind the shoulders, the side strands fall in front of them
  Hair_Blond(v) {
    const z = v.z / U, k = clamp((1625 - z) / 85); if (!k) return;
    const y = v.y / U, front = y < -62;
    v.z -= k * k * (front ? 125 : 215) * U; v.y += k * ((front ? -178 : 48) - y) * (front ? .8 : .7) * U;
    if (front) v.x *= 1 - k * .06;
  }
};

export async function load(canvas) {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, preserveDrawingBuffer: true });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio || 1));
  const file = await new GLTFLoader().loadAsync(new URL('./woman.glb', import.meta.url).href);
  const scene = new Scene(), body = new Group(), model = file.scene; let face = null;
  model.traverse(o => {
    if (!o.isMesh) return;
    o.frustumCulled = false;
    // Smooth the flat facets
    const g = o.geometry, at = g.attributes.position, change = shape[o.material.name], v = new Vector3(); g.deleteAttribute('normal');
    if (change) for (let i = 0; i < at.count; i++) { v.fromBufferAttribute(at, i); change(v); at.setXYZ(i, v.x, v.y, v.z); }
    // The bit of shirt that shows under the jacket is made dark like the suit
    if (o.material.name === 'White') { const c = []; for (let i = 0; i < at.count; i++) { const d = Math.abs(at.getX(i)) < 300 * U && at.getZ(i) < 1280 * U ? .02 : 1; c.push(d, d, d); } g.setAttribute('color', new Float32BufferAttribute(c, 3)); o.material.vertexColors = true; }
    if (o.material.name === 'Hair_Brown' || o.material.name === 'Brown') o.visible = false; // square eyes and eyebrows, redrawn below
    if (o.material.name === 'Skin' && o.skeleton && !face) face = o; o.geometry = mergeVertices(g); o.geometry.computeVertexNormals();
    const m = o.material; m.metalness = 0; m.roughness = m.name === 'Skin' ? .6 : m.name.startsWith('Hair') ? .5 : .8; if (colours[m.name]) m.color.set(colours[m.name]);
  });
  // Eyes, eyebrows and a small smile, fixed to the head
  const bones = face.skeleton, toHead = new Matrix4().multiplyMatrices(bones.boneInverses[bones.bones.findIndex(b => b.name === 'Head')], face.bindMatrix), P = (x, y, z) => new Vector3(x * U, y * U, z * U);
  const add = (g, colour) => { const m = new Mesh(g.applyMatrix4(toHead), new MeshStandardMaterial({ color: colour, roughness: .7 })); m.frustumCulled = false; model.getObjectByName('Head').add(m); };
  const line = (a, b, c, r, colour) => add(new TubeGeometry(new QuadraticBezierCurve3(P(...a), P(...b), P(...c)), 14, r * U, 6), colour);
  line([-19, -151, 1618], [0, -160, 1606], [19, -151, 1618], 2.1, '#9c3f3f');
  for (const x of [-1, 1]) {
    add(new SphereGeometry(1, 20, 14).scale(10 * U, 6 * U, 12.5 * U).rotateZ(x * .3).translate(x * 47 * U, -151 * U, 1689 * U), '#21130f');
    add(new SphereGeometry(2.8 * U, 8, 6).translate((x * 47 + 3) * U, -158 * U, 1693 * U), '#ffffff');
    line([x * 34, -163, 1697], [x * 47, -170, 1711], [x * 64, -150, 1698], 1.8, '#21130f'); // lashes
    line([x * 25, -169, 1720], [x * 48, -171, 1732], [x * 71, -152, 1718], 2.6, '#2b1812'); // eyebrow
  }

  // Scale to exactly 1 unit tall, feet on the floor
  model.updateMatrixWorld(true);
  const box = new Box3().setFromObject(model, true), k = 1 / (box.max.y - box.min.y);
  model.scale.multiplyScalar(k); model.position.y = -box.min.y * k; body.add(model); scene.add(body);

  scene.add(new HemisphereLight('#fffaf2', '#cbb5a0', 2.1));
  const key = new DirectionalLight('#fff3e2', 2.6); key.position.set(-1.2, 1.8, 2.2); scene.add(key);
  const rim = new DirectionalLight('#ffe2d6', 2.2); rim.position.set(1.6, 1.4, -1.8); scene.add(rim);
  // Soft shadow under the feet
  const c = document.createElement('canvas'); c.width = c.height = 128;
  const g = c.getContext('2d'), r = g.createRadialGradient(64, 64, 0, 64, 64, 64); r.addColorStop(0, '#2a1f1d99'); r.addColorStop(.45, '#2a1f1d44'); r.addColorStop(1, '#2a1f1d00'); g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  const shade = new Mesh(new PlaneGeometry(.62, .42), new MeshBasicMaterial({ map: new CanvasTexture(c), transparent: true, depthWrite: false })); shade.rotation.x = -Math.PI / 2; shade.position.y = .002; scene.add(shade);

  const camera = new PerspectiveCamera(20, .9, .1, 20); camera.position.set(0, .72, 3.3); camera.lookAt(0, .5, 0); camera.updateMatrixWorld();
  const mixer = new AnimationMixer(model), clip = n => mixer.clipAction(file.animations.find(a => a.name === n));
  const idle = clip('Idle_Neutral'), wave = clip('Wave'); wave.setLoop(LoopOnce); idle.play(); mixer.update(0);
  const hello = () => { if (wave.isRunning()) return; wave.reset().fadeIn(.25).play(); idle.fadeOut(.25); };
  mixer.addEventListener('finished', () => { idle.reset().fadeIn(.35).play(); wave.fadeOut(.35); });
  canvas.addEventListener('click', hello);

  const head = model.getObjectByName('Head'), neck = model.getObjectByName('Neck'), q = new Quaternion(), pq = new Quaternion();
  // Turns a bone around a direction in the room, on top of what the animation is doing
  const nudge = (bone, axis, angle) => { bone.parent.getWorldQuaternion(pq); q.setFromAxisAngle(axis, angle); bone.quaternion.premultiply(pq.clone().invert().multiply(q).multiply(pq)); };
  // The animation only writes a bone when its value changes, so the turn from the last frame is taken off first; otherwise it adds up and the head spins
  const rest = [neck, head].map(b => [b, b.quaternion.clone()]), limit = (v, m) => Math.max(-m, Math.min(m, v));
  let last = 0, waved = 0, sharp = Math.min(2, devicePixelRatio || 1), slow = 0;
  return {
    // height of the woman and where her feet stand, in page pixels
    size(tall, floor) {
      const span = 2 * Math.tan(10 * Math.PI / 180) * 3.3, h = tall * span; // canvas height that makes 1 unit = tall
      renderer.setSize(h * .9, h, false); canvas.style.width = `${h * .9}px`; canvas.style.height = `${h}px`; camera.updateProjectionMatrix();
      const foot = new Vector3(0, 0, 0).project(camera); canvas.style.top = `${floor - h * (1 - foot.y) / 2}px`;
    },
    // how far the head is turned from the body, in degrees (for checking)
    get turned() { const a = new Vector3(0, 0, 1), f = o => a.clone().applyQuaternion(o.getWorldQuaternion(new Quaternion())); return Math.round(f(head).angleTo(f(head.parent.parent)) * 57.3); },
    draw({ time, show, turn, look, wave: want }) {
      const dt = Math.min(.1, Math.max(0, time - last)); last = time;
      // On a slow device, draw her a little less sharply so scrolling stays smooth
      if (dt > 0) { slow = dt > .03 ? slow + 1 : Math.max(0, slow - 1); if (slow > 45 && sharp > .8) { sharp = Math.max(.75, sharp * .75); slow = 0; renderer.setPixelRatio(sharp); } }
      canvas.style.opacity = show; canvas.style.visibility = show > 0 ? 'visible' : 'hidden'; if (!show) return;
      if (want && want !== waved && show > .9) { waved = want; hello(); } else if (!want) waved = 0;
      for (const [b, r] of rest) b.quaternion.copy(r);
      mixer.update(dt);
      for (const [b, r] of rest) r.copy(b.quaternion);
      body.rotation.y = turn * Math.PI * 2 + look.x * .3 + (1 - show) * -1.2; body.updateMatrixWorld(true);
// She looks towards the mouse, with a slow glance of her own. Never past about 32 degrees sideways or 10 up and down
      const side = limit(look.x * .5 + Math.sin(time * .37) * Math.sin(time * .23) * .14, .56), tilt = limit(look.y * .16 + Math.sin(time * .31) * .03, .17);
      nudge(neck, UP, side * .4); neck.updateMatrixWorld(true); nudge(head, UP, side * .6); head.updateMatrixWorld(true); nudge(head, SIDE, tilt);
      renderer.render(scene, camera);
    }
  };
}
