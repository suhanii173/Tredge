import { useRef, useEffect } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

export default function EarthCanvas({ height = 500, ecoScore = 50 }) {
  const mountRef = useRef(null);
  const rendererRef = useRef(null);
  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const earthRef = useRef(null);
  const controlsRef = useRef(null);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Scene
    const scene = new THREE.Scene();
    sceneRef.current = scene;

    // Camera
    const camera = new THREE.PerspectiveCamera(45, container.clientWidth / container.clientHeight, 0.1, 100);
    camera.position.set(0, 0.5, 4.5);
    cameraRef.current = camera;

    // Renderer
    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Lights
    const ambientLight = new THREE.AmbientLight(0x404060, 1.2);
    scene.add(ambientLight);
    const directionalLight = new THREE.DirectionalLight(0xffffff, 1.8);
    directionalLight.position.set(5, 3, 5);
    scene.add(directionalLight);
    const backLight = new THREE.DirectionalLight(0x3366ff, 0.4);
    backLight.position.set(-3, -1, -3);
    scene.add(backLight);

    // Stars
    const starsGeo = new THREE.BufferGeometry();
    const starsCount = 800;
    const starsPos = new Float32Array(starsCount * 3);
    for (let i = 0; i < starsCount * 3; i += 3) {
      starsPos[i] = (Math.random() - 0.5) * 30;
      starsPos[i + 1] = (Math.random() - 0.5) * 30;
      starsPos[i + 2] = (Math.random() - 0.5) * 30;
    }
    starsGeo.setAttribute('position', new THREE.BufferAttribute(starsPos, 3));
    const starsMat = new THREE.PointsMaterial({ color: 0xffffff, size: 0.02, transparent: true, opacity: 0.8 });
    const stars = new THREE.Points(starsGeo, starsMat);
    scene.add(stars);

    // Earth sphere
    const earthGeo = new THREE.SphereGeometry(1.3, 64, 64);

    // Ocean base material
    const oceanColor = new THREE.Color().setHSL(0.58, 0.7, 0.35);
    const landColor = new THREE.Color().setHSL(0.25, 0.7, 0.3);

    // Procedural earth-like material using a canvas texture
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 512;
    const ctx = canvas.getContext('2d');

    // Ocean base
    const oceanGrad = ctx.createLinearGradient(0, 0, 0, 512);
    oceanGrad.addColorStop(0, '#1a3a5c');
    oceanGrad.addColorStop(0.3, '#1e5080');
    oceanGrad.addColorStop(0.5, '#1a6090');
    oceanGrad.addColorStop(0.7, '#1e5080');
    oceanGrad.addColorStop(1, '#1a3a5c');
    ctx.fillStyle = oceanGrad;
    ctx.fillRect(0, 0, 1024, 512);

    // Add land-like shapes (simplified continents)
    ctx.fillStyle = '#2d6a2d';
    // North America
    ctx.beginPath();
    ctx.ellipse(180, 100, 100, 80, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(140, 160, 60, 90, 0.1, 0, Math.PI * 2);
    ctx.fill();
    // South America
    ctx.beginPath();
    ctx.ellipse(190, 290, 40, 100, 0.15, 0, Math.PI * 2);
    ctx.fill();
    // Europe
    ctx.beginPath();
    ctx.ellipse(480, 90, 55, 45, 0, 0, Math.PI * 2);
    ctx.fill();
    // Africa
    ctx.beginPath();
    ctx.ellipse(490, 250, 50, 110, 0, 0, Math.PI * 2);
    ctx.fill();
    // Asia
    ctx.beginPath();
    ctx.ellipse(650, 100, 130, 70, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(700, 180, 70, 50, 0, 0, Math.PI * 2);
    ctx.fill();
    // Australia
    ctx.beginPath();
    ctx.ellipse(760, 350, 35, 25, 0.2, 0, Math.PI * 2);
    ctx.fill();
    // Antarctica
    ctx.fillStyle = '#d8e8e8';
    ctx.fillRect(0, 440, 1024, 72);

    // Green patches for vegetation
    ctx.fillStyle = '#3a8c3a';
    ctx.beginPath();
    ctx.ellipse(160, 230, 35, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(440, 210, 30, 25, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.ellipse(620, 150, 45, 30, 0, 0, Math.PI * 2);
    ctx.fill();

    const earthTex = new THREE.CanvasTexture(canvas);
    const earthMat = new THREE.MeshStandardMaterial({
      map: earthTex,
      roughness: 0.7,
      metalness: 0.05,
    });
    const earth = new THREE.Mesh(earthGeo, earthMat);
    scene.add(earth);
    earthRef.current = earth;

    // Atmosphere glow
    const atmosphereGeo = new THREE.SphereGeometry(1.35, 64, 64);
    const atmosphereMat = new THREE.ShaderMaterial({
      vertexShader: `
        varying vec3 vNormal;
        varying vec3 vPosition;
        void main() {
          vNormal = normalize(normalMatrix * normal);
          vPosition = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,
      fragmentShader: `
        varying vec3 vNormal;
        varying vec3 vPosition;
        void main() {
          float intensity = pow(0.65 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.5);
          vec3 atmosphereColor = vec3(0.3, 0.6, 1.0);
          gl_FragColor = vec4(atmosphereColor, intensity * 0.35);
        }
      `,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      transparent: true,
      depthWrite: false,
    });
    const atmosphere = new THREE.Mesh(atmosphereGeo, atmosphereMat);
    scene.add(atmosphere);

    // Orbit Controls
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.minDistance = 2.2;
    controls.maxDistance = 8;
    controls.target.set(0, 0, 0);
    controls.autoRotate = true;
    controls.autoRotateSpeed = 0.4;
    controls.enablePan = false;
    controlsRef.current = controls;

    // Animation loop
    let animationId;
    const animate = () => {
      animationId = requestAnimationFrame(animate);
      controls.update();
      stars.rotation.y += 0.0001;
      renderer.render(scene, camera);
    };
    animate();

    // Resize handler
    const handleResize = () => {
      if (!container || !renderer || !camera) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationId);
      controls.dispose();
      renderer.dispose();
      earthGeo.dispose();
      earthMat.dispose();
      earthTex.dispose();
      atmosphereGeo.dispose();
      atmosphereMat.dispose();
      starsGeo.dispose();
      starsMat.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  // Update earth color based on ecoScore
  useEffect(() => {
    if (!earthRef.current) return;
    const material = earthRef.current.material;
    if (ecoScore >= 70) {
      material.color = new THREE.Color().setHSL(0.35, 0.8, 0.5);
      material.emissive = new THREE.Color().setHSL(0.3, 0.6, 0.1);
    } else if (ecoScore >= 40) {
      material.color = new THREE.Color().setHSL(0.45, 0.5, 0.45);
      material.emissive = new THREE.Color().setHSL(0.4, 0.3, 0.05);
    } else {
      material.color = new THREE.Color().setHSL(0.55, 0.4, 0.4);
      material.emissive = new THREE.Color().setHSL(0.5, 0.2, 0.02);
    }
  }, [ecoScore]);

  return (
    <div ref={mountRef} style={{ width: '100%', height }} className="cursor-grab active:cursor-grabbing" />
  );
}