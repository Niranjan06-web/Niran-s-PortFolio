import * as THREE from 'https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js';

// ===================================
// 1. CREATE THE 3D PLANET
// ===================================

const container = document.getElementById('planet-container');

if (container) {

    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        45,
        container.clientWidth / container.clientHeight,
        0.1,
        100
    );

    camera.position.z = 5;

    const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setClearColor(0x000000, 0);

    container.appendChild(renderer.domElement);

    // LIGHTING

    const ambientLight = new THREE.AmbientLight(0xffffff, 1.2);
    scene.add(ambientLight);

    const blueLight = new THREE.PointLight(0x5599ff, 35);
    blueLight.position.set(4, 3, 5);
    scene.add(blueLight);

    const purpleLight = new THREE.PointLight(0x9b5cff, 25);
    purpleLight.position.set(-4, -2, 3);
    scene.add(purpleLight);

    // PLANET

    const planetGeometry = new THREE.SphereGeometry(1.35, 96, 96);

    const planetMaterial = new THREE.MeshStandardMaterial({
        color: 0x355fbb,
        roughness: 0.85,
        metalness: 0.05
    });

    const planet = new THREE.Mesh(
        planetGeometry,
        planetMaterial
    );

    scene.add(planet);

    // PLANET ATMOSPHERE

    const atmosphereGeometry = new THREE.SphereGeometry(1.48, 64, 64);

    const atmosphereMaterial = new THREE.MeshBasicMaterial({
        color: 0x8a72ff,
        transparent: true,
        opacity: 0.12,
        side: THREE.BackSide
    });

    const atmosphere = new THREE.Mesh(
        atmosphereGeometry,
        atmosphereMaterial
    );

    scene.add(atmosphere);

    // PLANET RING

    const ringGeometry = new THREE.RingGeometry(1.85, 1.95, 128);

    const ringMaterial = new THREE.MeshBasicMaterial({
        color: 0x9b8aff,
        side: THREE.DoubleSide,
        transparent: true,
        opacity: 0.7
    });

    const ring = new THREE.Mesh(ringGeometry, ringMaterial);

    ring.rotation.x = 1.15;
    ring.rotation.y = 0.25;

    scene.add(ring);

    // STARS

    const starGeometry = new THREE.BufferGeometry();
    const starPositions = [];

    for (let i = 0; i < 1200; i++) {

        starPositions.push(
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 12
        );

    }

    starGeometry.setAttribute(
        'position',
        new THREE.Float32BufferAttribute(starPositions, 3)
    );

    const starMaterial = new THREE.PointsMaterial({
        color: 0xffffff,
        size: 0.025,
        transparent: true,
        opacity: 0.8
    });

    const stars = new THREE.Points(starGeometry, starMaterial);

    scene.add(stars);

    // MOUSE INTERACTION

    let mouseX = 0;
    let mouseY = 0;

    container.addEventListener('mousemove', (event) => {

        const rect = container.getBoundingClientRect();

        mouseX = ((event.clientX - rect.left) / rect.width - 0.5) * 0.5;

        mouseY = ((event.clientY - rect.top) / rect.height - 0.5) * 0.5;

    });

    container.addEventListener('mouseleave', () => {
        mouseX = 0;
        mouseY = 0;
    });

    // ANIMATION

    function animate() {

        requestAnimationFrame(animate);

        planet.rotation.y += 0.002;
        atmosphere.rotation.y += 0.0015;

        ring.rotation.z += 0.001;

        stars.rotation.y += 0.0002;

        planet.rotation.x += (mouseY * 0.15 - planet.rotation.x) * 0.025;
        planet.rotation.y += (mouseX * 0.15) * 0.025;

        renderer.render(scene, camera);

    }

    animate();

    // RESPONSIVE RESIZE

    window.addEventListener('resize', () => {

        const width = container.clientWidth;
        const height = container.clientHeight;

        camera.aspect = width / height;
        camera.updateProjectionMatrix();

        renderer.setSize(width, height);

    });

}


// ===================================
// 2. MOBILE NAVIGATION
// ===================================

const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

menuToggle.addEventListener('click', () => {

    navMenu.classList.toggle('active');

});

document.querySelectorAll('#nav-menu a').forEach(link => {

    link.addEventListener('click', () => {

        navMenu.classList.remove('active');

    });

});


// ===================================
// 3. CONSOLE MESSAGE
// ===================================

console.log(
    '%c Welcome to Niranjan Portfolio! ',
    'background: #7652d5; color: white; padding: 10px; font-size: 15px;'
);