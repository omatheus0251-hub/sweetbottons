/* ============ Sweet Bottons — visualizador 3D ============ */
/* Botton modelado em Three.js: corpo cilíndrico de metal, face com a arte
   SVG do catálogo como textura, costas com alfinete e brilho de verniz.
   Arraste para girar, role/pinche para dar zoom. */
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

(() => {
  'use strict';
  const SB = window.SB;
  const stage = document.getElementById('viewerStage');
  if (!SB || !stage) return;

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const params = new URLSearchParams(window.location.search);
  let current = SB.getProduct(params.get('id')) ? params.get('id') : SB.PRODUCTS[0].id;

  /* ---------- Cena ---------- */
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  stage.appendChild(renderer.domElement);
  renderer.domElement.setAttribute('aria-hidden', 'true');
  stage.classList.add('is-ready');
  document.getElementById('viewerFallback')?.remove();

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
  camera.position.set(2.4, 1.4, 4.6);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = !reduceMotion;
  controls.dampingFactor = 0.08;
  controls.enablePan = false;
  controls.minDistance = 2.4;
  controls.maxDistance = 7;
  controls.autoRotateSpeed = 2.2;

  scene.add(new THREE.AmbientLight(0xffffff, 0.85));
  const key = new THREE.DirectionalLight(0xffffff, 2.2);
  key.position.set(3.5, 4, 4);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xffd9e8, 1.1);
  rim.position.set(-4, -1.5, -3);
  scene.add(rim);

  /* ---------- Texturas (arte do catálogo virando textura) ---------- */
  const svgUrl = svg => {
    // Parseia pelo DOM (parser HTML tolera as artes do catálogo) e serializa
    // um SVG/XML válido para poder virar textura de imagem.
    const holder = document.createElement('div');
    holder.innerHTML = svg;
    const node = holder.querySelector('svg')?.cloneNode(true);
    if (!node) return '';
    node.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    node.setAttribute('width', '1024');
    node.setAttribute('height', '1024');
    node.removeAttribute('class');
    node.removeAttribute('aria-hidden');
    node.removeAttribute('focusable');
    const clean = new XMLSerializer().serializeToString(node);
    return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(clean)}`;
  };

  const faceTexture = product => {
    const size = 1024;
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext('2d');
    ctx.fillStyle = SB.toneColor(product.tone);
    ctx.fillRect(0, 0, size, size);
    // aro interno desenhado, como nos bottons reais
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size * 0.495, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(52,22,46,.9)';
    ctx.lineWidth = size * 0.012;
    ctx.stroke();
    const img = new Image();
    img.onload = () => {
      const s = size * 0.9;
      ctx.drawImage(img, (size - s) / 2, (size - s) / 2, s, s);
      // véu de verniz: brilho diagonal suave sobre a arte
      const grad = ctx.createLinearGradient(0, 0, size, size);
      grad.addColorStop(0, 'rgba(255,255,255,.30)');
      grad.addColorStop(0.32, 'rgba(255,255,255,.05)');
      grad.addColorStop(0.55, 'rgba(255,255,255,0)');
      grad.addColorStop(1, 'rgba(52,22,46,.08)');
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(size / 2, size / 2, size * 0.495, 0, Math.PI * 2);
      ctx.fill();
      tex.needsUpdate = true;
    };
    img.onerror = () => { tex.needsUpdate = true; };
    img.src = svgUrl(SB.PIN_ART[product.id]);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.anisotropy = 8;
    // a tampa do cilindro mapeia a textura girada: compensa -90°
    tex.center.set(0.5, 0.5);
    tex.rotation = Math.PI / 2;
    return tex;
  };

  const backTexture = () => {
    const size = 1024;
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = size;
    const ctx = canvas.getContext('2d');
    const metal = ctx.createRadialGradient(size / 2, size / 2, 60, size / 2, size / 2, size / 2);
    metal.addColorStop(0, '#F4F4F8');
    metal.addColorStop(0.75, '#C9C9D4');
    metal.addColorStop(1, '#A8A8B8');
    ctx.fillStyle = metal;
    ctx.fillRect(0, 0, size, size);
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size * 0.38, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(90,90,110,.55)';
    ctx.lineWidth = size * 0.014;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(size / 2, size / 2, size * 0.47, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,.5)';
    ctx.lineWidth = size * 0.01;
    ctx.stroke();
    ctx.fillStyle = 'rgba(80,80,100,.8)';
    ctx.font = `700 ${size * 0.055}px "DM Sans", sans-serif`;
    ctx.textAlign = 'center';
    ctx.fillText('Sweet Bottons ♡ 44 mm', size / 2, size * 0.72);
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.center.set(0.5, 0.5);
    tex.rotation = Math.PI / 2;
    return tex;
  };

  /* ---------- Modelo do botton ---------- */
  const DEPTH = 0.16;
  const pin = new THREE.Group();
  const metal = new THREE.MeshStandardMaterial({ color: 0xd8d8e2, metalness: 0.9, roughness: 0.32 });
  const darkMetal = new THREE.MeshStandardMaterial({ color: 0x9a9aa8, metalness: 0.9, roughness: 0.42 });
  const faceMat = new THREE.MeshPhysicalMaterial({
    metalness: 0.05, roughness: 0.18, clearcoat: 1, clearcoatRoughness: 0.12, envMapIntensity: 0.45,
  });
  const backMat = new THREE.MeshStandardMaterial({ map: backTexture(), metalness: 0.75, roughness: 0.38 });

  const bodyGeo = new THREE.CylinderGeometry(1, 1, DEPTH, 96, 1, false);
  bodyGeo.rotateX(Math.PI / 2); // topo (+Y) vira frente (+Z)
  const body = new THREE.Mesh(bodyGeo, [metal, faceMat, backMat]);
  pin.add(body);

  // bordas arredondadas (aros de metal na frente e atrás)
  const rimGeo = new THREE.TorusGeometry(0.985, 0.05, 20, 96);
  const rimFront = new THREE.Mesh(rimGeo, metal);
  rimFront.position.z = DEPTH / 2;
  const rimBack = new THREE.Mesh(rimGeo, darkMetal);
  rimBack.position.z = -DEPTH / 2;
  pin.add(rimFront, rimBack);

  // cúpula de verniz transparente sobre a arte
  const domeGeo = new THREE.SphereGeometry(0.97, 64, 24, 0, Math.PI * 2, 0, 0.42);
  domeGeo.rotateX(Math.PI / 2);
  domeGeo.translate(0, 0, -Math.cos(0.42) * 0.97);
  domeGeo.scale(1, 1, 0.35);
  const dome = new THREE.Mesh(domeGeo, new THREE.MeshPhysicalMaterial({
    color: 0xffffff, transparent: true, opacity: 0.13, roughness: 0.05,
    metalness: 0, clearcoat: 1, depthWrite: false,
  }));
  dome.position.z = DEPTH / 2 - 0.005;
  pin.add(dome);

  // alfinete das costas: agulha, dobradiças e trava
  const hardware = new THREE.Group();
  const needleGeo = new THREE.CylinderGeometry(0.022, 0.008, 1.35, 12);
  needleGeo.rotateZ(Math.PI / 2);
  const needle = new THREE.Mesh(needleGeo, metal);
  needle.position.set(-0.08, 0.16, -DEPTH / 2 - 0.07);
  hardware.add(needle);
  [-0.62, 0.5].forEach(x => {
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.026, 12, 24), darkMetal);
    loop.position.set(x, 0.16, -DEPTH / 2 - 0.045);
    hardware.add(loop);
  });
  const clasp = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.03, 12, 24, Math.PI * 1.5), darkMetal);
  clasp.position.set(-0.72, 0.16, -DEPTH / 2 - 0.05);
  clasp.rotation.z = Math.PI / 2;
  hardware.add(clasp);
  pin.add(hardware);

  pin.rotation.set(-0.12, -0.35, 0.06);
  scene.add(pin);

  /* ---------- Sombra suave no chão ---------- */
  const shadow = new THREE.Mesh(
    new THREE.CircleGeometry(1.15, 48),
    new THREE.MeshBasicMaterial({ color: 0x34162e, transparent: true, opacity: 0.16, depthWrite: false }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -1.35;
  shadow.scale.set(1, 0.55, 1);
  scene.add(shadow);

  /* ---------- Seleção de botton ---------- */
  const $ = id => document.getElementById(id);
  const nameEl = $('viewerName'), metaEl = $('viewerMeta'), blurbEl = $('viewerBlurb');
  const priceEl = $('viewerPrice'), tagEl = $('viewerTag'), addBtn = $('viewerAdd');
  const fallbackPin = $('viewerFallbackPin');

  const applyProduct = product => {
    current = product.id;
    faceMat.map?.dispose();
    faceMat.map = faceTexture(product);
    faceMat.needsUpdate = true;
    nameEl.textContent = product.name;
    metaEl.textContent = `${product.catLabel} · 44 mm`;
    blurbEl.textContent = product.blurb;
    priceEl.textContent = SB.brl(product.price);
    tagEl.textContent = product.tag || '';
    tagEl.hidden = !product.tag;
    addBtn.dataset.add = product.id;
    addBtn.setAttribute('aria-label', `Adicionar ${product.name} à sacola`);
    if (fallbackPin) {
      fallbackPin.className = `pin pin--${product.tone}`;
      fallbackPin.dataset.pin = product.id;
      delete fallbackPin.dataset.ready;
      fallbackPin.innerHTML = SB.pinInner(product.id);
      fallbackPin.dataset.ready = '1';
    }
    document.querySelectorAll('[data-viewer-pick]').forEach(btn => {
      const active = btn.dataset.viewerPick === product.id;
      btn.setAttribute('aria-pressed', String(active));
      btn.classList.toggle('is-active', active);
    });
    const url = new URL(window.location.href);
    url.searchParams.set('id', product.id);
    window.history.replaceState(null, '', url);
    // piscadinha de troca: volta de costas pra frente com um pulinho
    flipTarget = 0;
    flipBtn?.setAttribute('aria-pressed', 'false');
    flipBtn?.querySelector('[data-flip-label]')?.replaceChildren('Ver as costas');
    pin.userData.pop = 1;
  };

  document.querySelectorAll('[data-viewer-pick]').forEach(btn => {
    btn.addEventListener('click', () => {
      const p = SB.getProduct(btn.dataset.viewerPick);
      if (p && p.id !== current) applyProduct(p);
    });
  });

  /* ---------- Controles da vista ---------- */
  let flipTarget = 0; // 0 = frente, PI = costas
  const flipBtn = $('viewerFlip');
  flipBtn?.addEventListener('click', () => {
    flipTarget = flipTarget === 0 ? Math.PI : 0;
    flipBtn.setAttribute('aria-pressed', String(flipTarget !== 0));
    flipBtn.querySelector('[data-flip-label]').textContent = flipTarget === 0 ? 'Ver as costas' : 'Ver a frente';
    // para a virada não brigar com o giro automático da câmera
    setSpin(false);
    camera.position.set(1.7, 1.0, 6.1);
    controls.target.set(0, 0, 0);
    controls.update();
  });

  const spinBtn = $('viewerSpin');
  const setSpin = on => {
    controls.autoRotate = on && !reduceMotion;
    spinBtn?.setAttribute('aria-pressed', String(on));
  };
  spinBtn?.addEventListener('click', () => setSpin(controls.autoRotate !== true));
  if (!reduceMotion) setSpin(true);

  $('viewerReset')?.addEventListener('click', () => {
    camera.position.set(2.4, 1.4, 4.6);
    controls.target.set(0, 0, 0);
    flipTarget = 0;
    flipBtn?.setAttribute('aria-pressed', 'false');
    const lbl = flipBtn?.querySelector('[data-flip-label]');
    if (lbl) lbl.textContent = 'Ver as costas';
    controls.update();
  });

  const zoomRange = $('viewerZoom');
  zoomRange?.addEventListener('input', () => {
    const d = THREE.MathUtils.mapLinear(Number(zoomRange.value), 0, 100, 6.5, 2.5);
    const dir = camera.position.clone().sub(controls.target).normalize();
    camera.position.copy(dir.multiplyScalar(d).add(controls.target));
  });
  controls.addEventListener('change', () => {
    if (!zoomRange) return;
    const d = camera.position.distanceTo(controls.target);
    zoomRange.value = String(THREE.MathUtils.mapLinear(d, 6.5, 2.5, 0, 100));
  });

  // acabamento brilhante / fosco
  document.querySelectorAll('[data-finish]').forEach(btn => {
    btn.addEventListener('click', () => {
      const fosco = btn.dataset.finish === 'fosco';
      document.querySelectorAll('[data-finish]').forEach(b =>
        b.setAttribute('aria-pressed', String(b === btn)));
      faceMat.roughness = fosco ? 0.72 : 0.18;
      faceMat.clearcoat = fosco ? 0.15 : 1;
      dome.material.opacity = fosco ? 0.04 : 0.13;
      faceMat.needsUpdate = true;
    });
  });

  /* ---------- Render ---------- */
  const resize = () => {
    const w = stage.clientWidth, h = stage.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  new ResizeObserver(resize).observe(stage);
  resize();

  applyProduct(SB.getProduct(current));
  pin.userData.pop = 0;

  const clock = new THREE.Clock();
  const baseTilt = new THREE.Euler(-0.12, -0.35, 0.06);
  renderer.setAnimationLoop(() => {
    const t = clock.getElapsedTime();
    // flutuação suave + virada frente/costas com easing
    const flip = THREE.MathUtils.lerp(pin.rotation.y, flipTarget - 0.35 + (flipTarget ? Math.PI : 0) * 0, 0.08);
    pin.rotation.y = flip;
    pin.rotation.x = baseTilt.x + (reduceMotion ? 0 : Math.sin(t * 0.9) * 0.05);
    pin.rotation.z = baseTilt.z + (reduceMotion ? 0 : Math.sin(t * 0.7) * 0.03);
    pin.position.y = reduceMotion ? 0 : Math.sin(t * 1.1) * 0.06;
    if (pin.userData.pop > 0.001) {
      pin.userData.pop *= 0.88;
      const s = 1 + Math.sin(pin.userData.pop * Math.PI) * 0.08;
      pin.scale.setScalar(s);
    } else pin.scale.setScalar(1);
    shadow.material.opacity = 0.16 - pin.position.y * 0.25;
    shadow.scale.set(1 + pin.position.y * 0.3, 0.55, 1);
    controls.update();
    renderer.render(scene, camera);
  });

  // teclado: setas giram a câmera (acessível sem arrastar o mouse)
  stage.addEventListener('keydown', e => {
    const step = 0.22;
    const offset = camera.position.clone().sub(controls.target);
    const sph = new THREE.Spherical().setFromVector3(offset);
    if (e.key === 'ArrowLeft') sph.theta += step;
    if (e.key === 'ArrowRight') sph.theta -= step;
    if (e.key === 'ArrowUp') sph.phi = THREE.MathUtils.clamp(sph.phi - step / 2, 0.35, Math.PI - 0.35);
    if (e.key === 'ArrowDown') sph.phi = THREE.MathUtils.clamp(sph.phi + step / 2, 0.35, Math.PI - 0.35);
    if (['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) {
      e.preventDefault();
      camera.position.copy(new THREE.Vector3().setFromSpherical(sph).add(controls.target));
      camera.lookAt(controls.target);
    }
  });
})();
