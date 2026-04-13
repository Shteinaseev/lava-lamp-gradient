import * as THREE from 'three';
import vertexShader from './shader/vertex.glsl';
import fragmentShader from './shader/fragment.glsl';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

import palettes from "nice-color-palettes";
let ind = Math.floor(Math.random() * palettes.length);

const pallete = [
  new THREE.Color("#0A0A2A"), // тёмный индиго‑синий
  new THREE.Color("#001550"), // глубокий ультрамарин
  new THREE.Color("#0c41b4"), // яркий насыщенный синий
  new THREE.Color("#420aac"), // светящийся небесно‑синий
  new THREE.Color("#60A5FA"), // мягкий голубой акцент
];
const renderer = new THREE.WebGLRenderer();

renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);
const scene = new THREE.Scene();

const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
directionalLight.position.set(0, 1, 1);

const camera = new THREE.PerspectiveCamera(
    75,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);
camera.position.set(0, 0, 0.4);

const controls = new OrbitControls(camera, renderer.domElement);
controls.update();

const planeGeometry = new THREE.PlaneGeometry(1.5, 1.5, 100, 100);
const planeMaterial = new THREE.ShaderMaterial({
    vertexShader: vertexShader,
    fragmentShader: fragmentShader,
    uniforms: {
        time: { value: 0 },
        resolution: { value: new THREE.Vector4() },
        uColor: { value: pallete },
        pixels: { value: new THREE.Vector2(window.innerWidth, window.innerHeight) }
    },
    side: THREE.DoubleSide,
});


const planeMesh = new THREE.Mesh(planeGeometry, planeMaterial);
scene.add(planeMesh);
planeMesh.receiveShadow = true;

function animate(time) {
    planeMaterial.uniforms.time.value = time * 0.00004; // Передаем время в секундах
    renderer.render(scene, camera);
}

renderer.setAnimationLoop(animate);

window.addEventListener('resize', function () {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    planeMaterial.uniforms.pixels.value.set(window.innerWidth, window.innerHeight);
});