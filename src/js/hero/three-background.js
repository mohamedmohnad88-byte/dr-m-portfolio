import * as THREE from 'three';
// three-background.js - Three.js Grid & Particles Background
export async function initThreeBackground() {
  const canvas = document.getElementById('three-bg');
  if (!canvas) return null;

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Load Three.js from CDN
  

  // Scene setup
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
  camera.position.z = 50;

  const renderer = new THREE.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    powerPreference: 'high-performance'
  });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.setClearColor(0x030307, 1);

  // Colors
  const CYAN = 0x00ffff;
  const GOLD = 0xffd700;

  // Grid lines
  const gridGroup = new THREE.Group();
  scene.add(gridGroup);

  const gridSize = 100;
  const gridDivisions = 50;
  const gridStep = gridSize / gridDivisions;

  const lineMaterial = new THREE.LineBasicMaterial({
    color: CYAN,
    transparent: true,
    opacity: 0.08,
    linewidth: 1
  });

  // Vertical lines
  for (let i = -gridDivisions / 2; i <= gridDivisions / 2; i++) {
    const points = [
      new THREE.Vector3(i * gridStep, -gridSize / 2, 0),
      new THREE.Vector3(i * gridStep, gridSize / 2, 0)
    ];
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const line = new THREE.Line(geometry, lineMaterial);
    gridGroup.add(line);
  }

  // Horizontal lines
  for (let i = -gridDivisions / 2; i <= gridDivisions / 2; i++) {
    const points = [
      new THREE.Vector3(-gridSize / 2, i * gridStep, 0),
      new THREE.Vector3(gridSize / 2, i * gridStep, 0)
    ];
    const geometry = new THREE.BufferGeometry().setFromPoints(points);
    const line = new THREE.Line(geometry, lineMaterial);
    gridGroup.add(line);
  }

  // Particles (gold dust)
  const particleCount = 800;
  const particleGeometry = new THREE.BufferGeometry();
  const particlePositions = new Float32Array(particleCount * 3);
  const particleSizes = new Float32Array(particleCount);
  const particleAlphas = new Float32Array(particleCount);

  for (let i = 0; i < particleCount; i++) {
    const radius = 10 + Math.random() * 40;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);

    particlePositions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    particlePositions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    particlePositions[i * 3 + 2] = (Math.random() - 0.5) * 20;

    particleSizes[i] = 0.5 + Math.random() * 1.5;
    particleAlphas[i] = 0.1 + Math.random() * 0.3;
  }

  particleGeometry.setAttribute('position', new THREE.BufferAttribute(particlePositions, 3));
  particleGeometry.setAttribute('size', new THREE.BufferAttribute(particleSizes, 1));
  particleGeometry.setAttribute('alpha', new THREE.BufferAttribute(particleAlphas, 1));

  const particleMaterial = new THREE.PointsMaterial({
    color: GOLD,
    size: 1,
    transparent: true,
    opacity: 1,
    vertexColors: false,
    sizeAttenuation: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  // Custom shader for per-particle size and alpha
  const particleShaderMaterial = new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uPixelRatio: { value: renderer.getPixelRatio() }
    },
    vertexShader: `
      attribute float size;
      attribute float alpha;
      varying float vAlpha;
      uniform float uTime;
      uniform float uPixelRatio;
      void main() {
        vAlpha = alpha;
        vec3 pos = position;
        // Slow rotation
        float angle = uTime * 0.02;
        float s = sin(angle);
        float c = cos(angle);
        mat3 rot = mat3(c, 0, s, 0, 1, 0, -s, 0, c);
        pos = rot * pos;
        // Gentle float
        pos.y += sin(uTime * 0.5 + position.x * 0.1) * 0.5;
        vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
        gl_PointSize = size * uPixelRatio * (300.0 / -mvPosition.z);
        gl_Position = projectionMatrix * mvPosition;
      }
    `,
    fragmentShader: `
      varying float vAlpha;
      void main() {
        float dist = length(gl_PointCoord - 0.5);
        if (dist > 0.5) discard;
        float alpha = smoothstep(0.5, 0.0, dist) * vAlpha;
        gl_FragColor = vec4(1.0, 0.84, 0.0, alpha);
      }
    `,
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false
  });

  const particles = new THREE.Points(particleGeometry, particleShaderMaterial);
  scene.add(particles);

  // Animation loop
  let animationId;
  let time = 0;

  function animate() {
    if (prefersReducedMotion) return;

    animationId = requestAnimationFrame(animate);
    time += 1/60;

    // Grid slow rotation
    gridGroup.rotation.z = time * 0.005;
    gridGroup.rotation.x = Math.sin(time * 0.1) * 0.1;

    // Particles
    particleShaderMaterial.uniforms.uTime.value = time;

    renderer.render(scene, camera);
  }

  animate();

  // Handle resize
  function onResize() {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    particleShaderMaterial.uniforms.uPixelRatio.value = renderer.getPixelRatio();
  }
  window.addEventListener('resize', onResize);

  // Parallax on scroll (called externally)
  function setScrollProgress(progress) {
    // Move camera slightly based on scroll
    camera.position.z = 50 + progress * 10;
    gridGroup.position.y = -progress * 5;
    particles.position.y = -progress * 3;
  }

  // Cleanup
  function destroy() {
    cancelAnimationFrame(animationId);
    window.removeEventListener('resize', onResize);
    renderer.dispose();
    gridGroup.clear();
    scene.clear();
  }

  return {
    setScrollProgress,
    destroy,
    scene,
    camera,
    renderer
  };
}