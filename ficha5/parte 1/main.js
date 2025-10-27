import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

const width = 800;
const height = 600;

const canvas = document.getElementById("meuCanvas");
const renderer = new THREE.WebGLRenderer({ canvas });
renderer.setSize(width, height);
renderer.shadowMap.enabled = true;

const state = {
  shouldPlay: true,
};

const animations = {
  locYAction: undefined,
  locZAction: undefined,
  rotZAction: undefined,
};

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(70, width / height, 0.01, 1000);
camera.position.set(6, 4, 7);
camera.lookAt(0, 0, 0);

const light = new THREE.PointLight(0xffffff, 30);
light.position.set(5, 3, 5);
scene.add(light);

const grid = new THREE.GridHelper(10, 10);
scene.add(grid);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 0, 0);
controls.update();
const clock = new THREE.Clock();

let mixer = null;

function startAnimation(animations) {
  animations.forEach((animation) => {
    if (animation && !animation.isRunning()) {
      animation.reset();
      animation.play();
      animation.timeScale = 1;
    }
  });
}

function pauseAnimations(animations) {
  animations.forEach((animation) => {
    if (animation && animation.isRunning()) {
      animation.stop();
    }
  });
}

const playBtn = document.getElementById("btn_play");
playBtn?.addEventListener("click", () => {
  const animationsToRun = [
    animations.locYAction,
    animations.locZAction,
    animations.rotZAction,
  ];
  startAnimation(animationsToRun);
});

const stopBtn = document.getElementById("btn_stop");
stopBtn?.addEventListener("click", () => {});

const pauseBtn = document.getElementById("btn_pause");
pauseBtn?.addEventListener("click", () => {
  const animationsToPause = [
    animations.locYAction,
    animations.locZAction,
    animations.rotZAction,
  ];
  pauseAnimations(animationsToPause);
});

const loader = new GLTFLoader();
loader.load(
  "./blender/cena-rotZ-LocY-LocZ.gltf",
  (gltf) => {
    scene.add(gltf.scene);
    console.log("Model loaded:", gltf);

    if (gltf.animations) {
      mixer = new THREE.AnimationMixer(gltf.scene);

      const clipLocY = THREE.AnimationClip.findByName(gltf.animations, "LocY");
      if (!clipLocY) {
        console.error("Clip LocY not found");
      } else {
        animations.locYAction = mixer.clipAction(clipLocY);
      }

      const clipLocZ = THREE.AnimationClip.findByName(gltf.animations, "LocZ");
      if (!clipLocY) {
        console.error("Clip LocZ not found");
      } else {
        animations.locZAction = mixer.clipAction(clipLocZ);
      }

      const clipRotZ = THREE.AnimationClip.findByName(gltf.animations, "RotZ");
      if (!clipRotZ) {
        console.error("Clip RotZ not found");
      } else {
        animations.rotZAction = mixer.clipAction(clipRotZ);
      }
    }
  },
  undefined,
  (err) => console.error(err)
);

function render() {
  requestAnimationFrame(render);
  const delta = clock.getDelta();

  if (mixer) mixer.update(delta);

  controls.update();
  renderer.render(scene, camera);
}

render();
