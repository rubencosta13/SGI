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

const width = window.innerWidth;
const height = window.innerWidth;

let originalScene = null;
let originalCuboMaterial = null;
let candidatos = [];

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

function pegarTodos() {
  raycaster.setFromCamera(rato, camera);

  let intersetados = raycaster.intersectObjects(candidatos);
  intersetados.forEach(function (i) {
    if (cubo && i.object.name.includes("Botao")) {
      cubo.material = i.object.material;
    }
  });
}

// Render loop (sem rotação)
function render() {
  requestAnimationFrame(render);
  controls.update();
  renderer.render(scene, camera);
}

render();
