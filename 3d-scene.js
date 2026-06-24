// Particles.js initialization
if (document.getElementById('particles-js')) {
    particlesJS('particles-js', {
        "particles": {
            "number": { "value": 60, "density": { "enable": true, "value_area": 800 } },
            "color": { "value": "#c9a84c" },
            "shape": { "type": "circle" },
            "opacity": { "value": 0.5, "random": true },
            "size": { "value": 3, "random": true },
            "line_linked": { "enable": true, "distance": 150, "color": "#c9a84c", "opacity": 0.2, "width": 1 },
            "move": { "enable": true, "speed": 2, "direction": "none", "random": true, "straight": false, "out_mode": "out", "bounce": false }
        },
        "interactivity": {
            "detect_on": "canvas",
            "events": { "onhover": { "enable": true, "mode": "grab" }, "onclick": { "enable": true, "mode": "push" }, "resize": true },
            "modes": { "grab": { "distance": 140, "line_linked": { "opacity": 0.5 } }, "push": { "particles_nb": 4 } }
        },
        "retina_detect": true
    });
}

// Three.js 3D Rotating Tooth
document.addEventListener('DOMContentLoaded', () => {
    const container = document.getElementById('three-canvas');
    if (!container || typeof THREE === 'undefined') return;

    const scene = new THREE.Scene();
    
    // Transparent background
    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    container.appendChild(renderer.domElement);

    // Create a generic tooth-like shape using a custom geometry or combined primitives 
    // Since we can't easily load an external OBJ/GLTF file without a server and assets, 
    // we'll build a stylized 3D tooth using Box/Cylinder/Sphere geometries.
    
    const toothGroup = new THREE.Group();

    // Crown (top part)
    const crownGeo = new THREE.BoxGeometry(2, 2, 2);
    // Smooth out the crown a bit
    const crownMat = new THREE.MeshPhysicalMaterial({ 
        color: 0xffffff,
        metalness: 0.1,
        roughness: 0.1,
        transmission: 0.1, // glass-like
        thickness: 0.5,
        envMapIntensity: 1.0,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1
    });
    const crown = new THREE.Mesh(crownGeo, crownMat);
    crown.position.y = 1;
    toothGroup.add(crown);

    // Roots
    const rootGeo = new THREE.CylinderGeometry(0.8, 0.2, 2.5, 16);
    const root1 = new THREE.Mesh(rootGeo, crownMat);
    root1.position.set(-0.5, -1.25, 0);
    root1.rotation.z = -0.1;
    toothGroup.add(root1);

    const root2 = new THREE.Mesh(rootGeo, crownMat);
    root2.position.set(0.5, -1.25, 0);
    root2.rotation.z = 0.1;
    toothGroup.add(root2);

    scene.add(toothGroup);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight = new THREE.PointLight(0xc9a84c, 2, 50); // Gold light
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    const pointLight2 = new THREE.PointLight(0x007bff, 1, 50); // Blue light
    pointLight2.position.set(-5, 0, 5);
    scene.add(pointLight2);

    camera.position.z = 8;
    camera.position.y = 0;

    // Animation loop
    const animate = function () {
        requestAnimationFrame(animate);

        toothGroup.rotation.y += 0.01;
        toothGroup.rotation.x = Math.sin(Date.now() * 0.001) * 0.1;

        renderer.render(scene, camera);
    };

    animate();

    // Handle Resize
    window.addEventListener('resize', () => {
        if(container.clientWidth > 0) {
            camera.aspect = container.clientWidth / container.clientHeight;
            camera.updateProjectionMatrix();
            renderer.setSize(container.clientWidth, container.clientHeight);
        }
    });
});
