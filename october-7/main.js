import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import Stats from 'three/addons/libs/stats.module.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';


function renderScene() {
  const width = 800;
  const height = 600;

  // Scene
  const cena = new THREE.Scene();
  let stats = new Stats()
  let carregador = new GLTFLoader()

  // Camera
  const camara = new THREE.PerspectiveCamera(70, width / height, 0.01, 1000);
  camara.position.set(2, 3, 5);
  camara.lookAt(0, 0, 0);

  // Renderer
  const renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(width, height);
  document.body.appendChild(stats.dom)
  document.body.appendChild(renderer.domElement);

  // Controls
  const controlos = new OrbitControls(camara, renderer.domElement);

  // Helpers
  const grelha = new THREE.GridHelper(10, 10);
  cena.add(grelha);

  const eixos = new THREE.AxesHelper(5);
  cena.add(eixos);

  // Cube
  const geometria = new THREE.BoxGeometry(1, 1, 1);
  const material = new THREE.MeshNormalMaterial();
  const cubo = new THREE.Mesh(geometria, material);
  // cena.add(cubo);
  const luzAmbiente = new THREE.AmbientLight("lightgreen")
  cena.add(luzAmbiente)

  const luzPonto = new THREE.PointLight("red");
  luzPonto.position.set(0, 2, 2);
  luzPonto.intensity = 15;
  cena.add(luzPonto);
  // auxiliar visual
  const LightHelper1 = new THREE.PointLightHelper(luzPonto, 0.2);
  cena.add(LightHelper1)

  const luzDirecional = new THREE.DirectionalLight("white");
  luzDirecional.position.set(3, 2, 0); //aponta na direção de (0, 0, 0)
  luzDirecional.intensity = 30;
  cena.add(luzDirecional);
  // auxiliar visual
  const LightHelper2 = new THREE.DirectionalLightHelper(luzDirecional, 0.2);
  cena.add(LightHelper2)

  carregador.load(
    './notebook.glb',
    function (gltf) {
      cena.add(gltf.scene);
    }
  )

  // Clock for smooth animation
  const relogio = new THREE.Clock();
  let delta = 0;
  const latencia_minima = 1 / 60; // ~60 FPS
  // Animation loop
  function animar() {
    requestAnimationFrame(animar);
    stats.update();
    delta += relogio.getDelta();

    if (delta >= latencia_minima) {
      cubo.rotation.x += 0.01;
      cubo.rotation.y += 0.01;
      delta = delta % latencia_minima;
    }

    controlos.update();
    renderer.render(cena, camara);
  }

  animar();

  return { cena, camara, renderer, cubo, controlos };
}

renderScene();
