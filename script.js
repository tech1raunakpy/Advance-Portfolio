// --- INITIALIZATION & PRELOADER ---
const preloader = document.getElementById('preloader');
const forceShow = () => { if(preloader) { preloader.style.opacity = '0'; setTimeout(() => preloader.style.display = 'none', 500); } };
window.onload = forceShow;
setTimeout(forceShow, 3000);

// --- CINEMATIC THREE.JS BACKGROUND ---
const canvas = document.querySelector('#hero-canvas');
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

// 1. THE ENERGY CORE
const coreGroup = new THREE.Group();
const coreGeo = new THREE.SphereGeometry(2, 64, 64);
const coreMat = new THREE.MeshStandardMaterial({ 
    color: 0x00d2ff, wireframe: true, transparent: true, opacity: 0.3,
    emissive: 0x00d2ff, emissiveIntensity: 2
});
const core = new THREE.Mesh(coreGeo, coreMat);
coreGroup.add(core);

// Inner Core Glow
const innerGeo = new THREE.SphereGeometry(1.5, 32, 32);
const innerMat = new THREE.MeshBasicMaterial({ color: 0x00d2ff, transparent: true, opacity: 0.1 });
coreGroup.add(new THREE.Mesh(innerGeo, innerMat));
scene.add(coreGroup);

// 2. CINEMATIC PARTICLES (Nebula Dust)
const partGeo = new THREE.BufferGeometry();
const partCount = 5000;
const posArr = new Float32Array(partCount * 3);
for(let i=0; i<partCount*3; i++) posArr[i] = (Math.random() - 0.5) * 40;
partGeo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
const partMat = new THREE.PointsMaterial({ size: 0.012, color: 0x00d2ff, transparent: true, opacity: 0.6 });
const particles = new THREE.Points(partGeo, partMat);
scene.add(particles);

// Lights
const pLight = new THREE.PointLight(0x00d2ff, 10, 50);
pLight.position.set(0, 0, 5);
scene.add(pLight);
scene.add(new THREE.AmbientLight(0xffffff, 0.2));

camera.position.z = 8;

// 3. MOUSE INTERACTION (LERP)
let mX = 0, mY = 0; // Current mouse pos
let tX = 0, tY = 0; // Target mouse pos (raw input)
const glow = document.getElementById('mouse-glow');

window.addEventListener('mousemove', (e) => {
    tX = e.clientX;
    tY = e.clientY;
});

function animate() {
    requestAnimationFrame(animate);
    
    // Smooth Lerping for Mouse
    mX += (tX - mX) * 0.08;
    mY += (tY - mY) * 0.08;

    // Update HTML Glow
    if(glow) {
        glow.style.left = mX + 'px';
        glow.style.top = mY + 'px';
    }

    // Update 3D Camera & Scene Parallax
    const moveX = (mX - window.innerWidth / 2) / 200;
    const moveY = (mY - window.innerHeight / 2) / 200;
    
    camera.position.x += (moveX - camera.position.x) * 0.05;
    camera.position.y += (-moveY - camera.position.y) * 0.05;
    camera.lookAt(scene.position);

    coreGroup.rotation.y += 0.002;
    coreGroup.rotation.z += 0.001;
    particles.rotation.y -= 0.0002;

    renderer.render(scene, camera);
}
animate();

// Handle Resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// --- CHATBOT & NAVIGATION (Maintain Existing) ---
document.addEventListener('DOMContentLoaded', () => {
    const chatToggle = document.querySelector('.chat-toggle');
    const chatWindow = document.querySelector('.chat-window');
    if(chatToggle) {
        chatToggle.onclick = () => chatWindow.classList.toggle('active');
    }
});
