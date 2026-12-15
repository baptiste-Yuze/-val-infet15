// Partie B : la scène 3D. Écris ton code sous chaque consigne.
import * as THREE from 'three';

const canvas = document.querySelector('#scene');

// B1. Crée la scène, la caméra et le moteur de rendu. Place un premier objet dans la scène.
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);

// const cube = new THREE.Mesh(
//   new THREE.BoxGeometry(1, 1, 1),
//   new THREE.MeshBasicMaterial({ color: '#4fd1c5' })
// );
// scene.add(cube);

// renderer.render(scene, camera);
//-------------------------------------------------------------//
// B2. Fabrique la platine : un disque et son étiquette, éclairés.

const platine = new THREE.Group();

const disque = new THREE.Mesh(
  new THREE.CylinderGeometry(2, 2, 0.1, 64),
  new THREE.MeshStandardMaterial({ color: '#1a1a24' })
);

const etiquette = new THREE.Mesh(
  new THREE.CylinderGeometry(0.6, 0.6, 0.12, 64),
  new THREE.MeshStandardMaterial({ color: '#4fd1c5' })
);
etiquette.position.set(0.9, 0.11, 0);

platine.add(disque, etiquette);
scene.add(platine);

camera.position.set(0, 4, 5);
camera.lookAt(0, 0, 0);

const ambiance = new THREE.AmbientLight('#ffffff', 0.6);
const soleil = new THREE.DirectionalLight('#ffffff', 2);
soleil.position.set(3, 5, 2);
scene.add(ambiance, soleil);

renderer.render(scene, camera);

// B3. Fais tourner la platine dans la boucle, avec le delta.
let vitesse = 2;
let enPause = false;
let precedent = 0;

renderer.setAnimationLoop((temps) => {
  const delta = (temps - precedent) / 1000;
  precedent = temps;

  if (!enPause) {
    platine.rotation.y += vitesse * delta;
  }

  renderer.render(scene, camera);
});

// B4. Commande la platine au clavier.

window.addEventListener('keydown', (event) => {
  if (event.code === 'Space') {
    event.preventDefault();
    if (!event.repeat) enPause = !enPause;
  }

  if (event.code === 'ArrowUp') {
    event.preventDefault();
    vitesse = THREE.MathUtils.clamp(vitesse + 1, 1, 6);
  }

  if (event.code === 'ArrowDown') {
    event.preventDefault();
    vitesse = THREE.MathUtils.clamp(vitesse - 1, 1, 6);
  }
});