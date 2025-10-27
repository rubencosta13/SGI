import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

/*
  • Cena Three.js com canvas 800x600
  • Câmara inicial em (4, 3, 2)
  • OrbitControls
  • Cena carregada via glTF
  • Ponto de luz branca (3, 4, 0), intensidade 30
*/

//  #region s

const width = 800;
const height = 600;

let originalScene = null;
let originalCuboMaterial = null;

// Canvas + Renderer
const canvas = document.getElementById("meuCanvas");
const renderer = new THREE.WebGLRenderer({ canvas });
renderer.shadowMap.enabled = true;
renderer.setSize(width, height);

// Cena
const scene = new THREE.Scene();

// Câmara
const camera = new THREE.PerspectiveCamera(70, width / height, 0.01, 1000);
camera.position.set(4, 3, 2);
camera.lookAt(0, 0, 0);

// Controles orbitais
const controls = new OrbitControls(camera, renderer.domElement);

// Luz
const light = new THREE.PointLight("white", 30);
light.position.set(3, 4, 0);
light.castShadow = true;
scene.add(light);

// Carregar cena glTF
const loader = new GLTFLoader();
let cubo = null;

loader.load(
  "../gtlf/cena.gltf", // corrigido caminho
  (gltf) => {
    scene.add(gltf.scene);

    // Ativar sombras e procurar o cubo
    scene.traverse((obj) => {
      if (obj.isMesh) {
        obj.castShadow = true;
        obj.receiveShadow = true;
        candidatos.push(obj); // adicionar ao raycaster
      }
      if (obj.name === "Cubo") {
        cubo = obj;
        originalCuboMaterial = cubo.material.clone();
      }
    });
    originalScene = gltf.scene.clone(true);
  },
  undefined,
  (error) => console.error("Erro ao carregar GLTF:", error)
);

const visibilityButton = document.getElementById("btn_vis");
let sceneVisible = true;
visibilityButton.addEventListener("click", () => {
  sceneVisible = !sceneVisible;

  scene.traverse((obj) => {
    if (!(obj instanceof THREE.Light) && !(obj instanceof THREE.Camera)) {
      obj.visible = sceneVisible;
    }
  });
});

const resetSceneButton = document.getElementById("btn_repor");
resetSceneButton.addEventListener("click", () => {
  if (!originalScene) {
    console.warn("Cena original ainda não carregada.");
    return;
  }
  scene.children
    .filter(
      (obj) => !(obj instanceof THREE.Camera) && !(obj instanceof THREE.Light)
    )
    .forEach((obj) => scene.remove(obj));

  const restoredScene = originalScene.clone(true);
  scene.add(restoredScene);

  candidatos = [];
  restoredScene.traverse((obj) => {
    if (obj.isMesh) {
      obj.castShadow = true;
      obj.receiveShadow = true;
      candidatos.push(obj);
    }
    if (obj.name === "Cubo") {
      cubo = obj;
      if (originalCuboMaterial) cubo.material = originalCuboMaterial.clone();
    }
  });
  camera.position.set(4, 3, 2);
  camera.lookAt(0, 0, 0);
  controls.target.set(0, 0, 0);
  controls.update();
  renderer.shadowMap.enabled = true;
  light.castShadow = true;
  light.intensity = 30;
  restoredScene.traverse((obj) => (obj.visible = true));
});

const castShadowButton = document.getElementById("btn_sombra");
let shadowsEnabled = true;
castShadowButton.addEventListener("click", () => {
  shadowsEnabled = !shadowsEnabled;
  renderer.shadowMap.enabled = shadowsEnabled;
  light.castShadow = shadowsEnabled;
  scene.traverse((obj) => {
    if (obj.isMesh) {
      obj.castShadow = shadowsEnabled;
      obj.receiveShadow = shadowsEnabled;
    }
  });
  light.intensity = shadowsEnabled ? 30 : 30;
  renderer.shadowMap.needsUpdate = true;
});

const changeMaterialButton = document.getElementById("btn_material");
changeMaterialButton.addEventListener("click", () => {
  if (!cubo) {
    console.warn("Cubo ainda não carregado.");
    return;
  }
  cubo.material = new THREE.MeshStandardMaterial({
    color: cubo.material.color,
    metalness: Math.random(),
    roughness: Math.random(),
  });
});

// Botão para mudar o material do cubo
const changeColorButton = document.getElementById("btn_cor");
changeColorButton.addEventListener("click", () => {
  if (!cubo) {
    console.warn("Cubo ainda não carregado.");
    return;
  }

  const randomColor = new THREE.Color(
    Math.random(),
    Math.random(),
    Math.random()
  );

  // Criar novo material
  const novoMaterial = new THREE.MeshStandardMaterial({
    color: randomColor,
    metalness: 0.8,
    roughness: 0.3,
  });

  // Liberar o material antigo
  if (cubo.material) cubo.material.dispose();

  // Substituir
  cubo.material = novoMaterial;
});

let raycaster = new THREE.Raycaster();
let rato = new THREE.Vector2();

window.onclick = function (evento) {
  // corrigido para o tamanho real do canvas
  const rect = renderer.domElement.getBoundingClientRect();
  rato.x = ((evento.clientX - rect.left) / rect.width) * 2 - 1;
  rato.y = -((evento.clientY - rect.top) / rect.height) * 2 + 1;
  pegarTodos();
  // invocar raycaster
};

let candidatos = [];
function pegarTodos() {
  raycaster.setFromCamera(rato, camera);

  let intersetados = raycaster.intersectObjects(candidatos);
  intersetados.forEach(function (i) {
    // fazer o que houver a fazer com cada intersetado
  });
}

// Render loop (sem rotação)
function render() {
  requestAnimationFrame(render);
  controls.update();
  renderer.render(scene, camera);
}

render();
