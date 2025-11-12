   // script.js
   const scene = new THREE.Scene();
   const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
   const renderer = new THREE.WebGLRenderer();
   renderer.setSize(window.innerWidth, 600);
   document.getElementById('3d-container').appendChild(renderer.domElement);

   // Add lighting
   const light = new THREE.DirectionalLight(0xffffff, 1);
   light.position.set(0, 1, 1).normalize();
   scene.add(light);

   // Load a 3D model (replace 'models/phone.gltf' with your file path)
   const loader = new THREE.GLTFLoader();
   loader.load('models/phone.gltf', function(gltf) {
       scene.add(gltf.scene);
       gltf.scene.position.set(0, 0, 0);
   }, undefined, function(error) {
       console.error(error);
       // Fallback: Add a simple cube if model fails
       const geometry = new THREE.BoxGeometry(1, 2, 0.1);
       const material = new THREE.MeshLambertMaterial({ color: 0x00ff00 });
       const cube = new THREE.Mesh(geometry, material);
       scene.add(cube);
   });

   camera.position.z = 5;

   // Add orbit controls for interaction
   const controls = new THREE.OrbitControls(camera, renderer.domElement);
   controls.enableDamping = true;
   controls.dampingFactor = 0.05;

   function animate() {
       requestAnimationFrame(animate);
       controls.update();
       renderer.render(scene, camera);
   }
   animate();

   // Handle window resize
   window.addEventListener('resize', () => {
       camera.aspect = window.innerWidth / window.innerHeight;
       camera.updateProjectionMatrix();
       renderer.setSize(window.innerWidth, 600);
   });
   