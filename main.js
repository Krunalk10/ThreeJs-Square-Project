import * as three from "three";

const renderer = new three.WebGLRenderer();
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const camera = new three.PerspectiveCamera(
	75,
	window.innerWidth / window.innerHeight,
	0.1,
	1000
);

const scene = new three.Scene();

const geomentry = new three.BoxGeometry();
const material = new three.MeshBasicMaterial({ color: 0x00ff00 });
const cube = new three.Mesh(geomentry, material);
scene.add(cube);

camera.position.z = 5;

function animate() {
	renderer.render(scene, camera);
	cube.rotation.x += 0.01;
	cube.rotation.y += 0.01;
}
renderer.setAnimationLoop(animate);
