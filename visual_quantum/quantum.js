// Quantum Protocol Visualization
let projectData = null;
let scene, camera, renderer;
let particles = [];
let connections = [];
let view = 'superposition';
let time = 0;

fetch('data/project.json')
    .then(r => r.json())
    .then(data => {
        projectData = data;
        updateMetrics();
        init();
    });

function updateMetrics() {
    document.getElementById('m-states').textContent = projectData.stats.total_commits;
    document.getElementById('m-entangle').textContent = projectData.ledger.filter(e => e.prev_hash).length;
    document.getElementById('m-nash').textContent = projectData.stats.is_nash ? 'ACHIEVED (ε=' + projectData.stats.nash_epsilon.toFixed(4) + ')' : 'CONVERGING';
    document.getElementById('m-proof').textContent = 4;
}

function init() {
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0xffffff);
    scene.fog = new THREE.Fog(0xffffff, 20, 100);
    
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 40;
    
    renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('canvas'), antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    
    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambient);
    
    const light1 = new THREE.DirectionalLight(0xffd700, 0.8);
    light1.position.set(10, 10, 10);
    scene.add(light1);
    
    const light2 = new THREE.DirectionalLight(0x00ffff, 0.5);
    light2.position.set(-10, -10, -10);
    scene.add(light2);
    
    // Mouse interaction
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    
    renderer.domElement.addEventListener('click', (e) => {
        mouse.x = (e.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(e.clientY / window.innerHeight) * 2 + 1;
        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObjects(particles);
        if (intersects.length > 0) showInfo(intersects[0].object.userData);
    });
    
    createSuperposition();
    animate();
}

function clearAll() {
    particles.forEach(p => scene.remove(p));
    connections.forEach(c => scene.remove(c));
    particles = [];
    connections = [];
}

function createSuperposition() {
    clearAll();
    const ledger = projectData.ledger;
    
    ledger.forEach((entry, i) => {
        // Quantum particle (superposition sphere)
        const geometry = new THREE.SphereGeometry(0.8, 32, 32);
        const material = new THREE.MeshPhongMaterial({
            color: 0xffd700,
            emissive: 0xffa500,
            shininess: 100,
            transparent: true,
            opacity: 0.8
        });
        const sphere = new THREE.Mesh(geometry, material);
        
        // Position in spiral
        const angle = i * 0.5;
        const radius = 5 + i * 0.3;
        sphere.position.x = Math.cos(angle) * radius;
        sphere.position.y = Math.sin(angle) * radius;
        sphere.position.z = (i - ledger.length / 2) * 2;
        
        sphere.userData = {
            type: 'quantum_state',
            model: entry.model,
            week: entry.week,
            hash: entry.hash ? entry.hash.substring(0, 16) : 'N/A'
        };
        
        scene.add(sphere);
        particles.push(sphere);
        
        // Wave function (orbiting ring)
        const ringGeo = new THREE.TorusGeometry(1.5, 0.05, 16, 100);
        const ringMat = new THREE.MeshBasicMaterial({ color: 0x00ffff, transparent: true, opacity: 0.3 });
        const ring = new THREE.Mesh(ringGeo, ringMat);
        ring.position.copy(sphere.position);
        ring.rotation.x = Math.random() * Math.PI;
        ring.rotation.y = Math.random() * Math.PI;
        scene.add(ring);
        particles.push(ring);
    });
}

function createEntanglement() {
    clearAll();
    const proposals = projectData.proposals;
    const markets = ['Brazil', 'India', 'Vietnam', 'Nigeria', 'Indonesia'];
    const colors = [0xffd700, 0x00ffff, 0xff00ff, 0x00ff00];
    
    Object.entries(proposals).forEach(([model, alloc], i) => {
        markets.forEach((market, j) => {
            const value = alloc[market];
            const geometry = new THREE.SphereGeometry(value / 15, 32, 32);
            const material = new THREE.MeshPhongMaterial({
                color: colors[i],
                emissive: colors[i],
                emissiveIntensity: 0.3,
                transparent: true,
                opacity: 0.7
            });
            const sphere = new THREE.Mesh(geometry, material);
            
            sphere.position.x = (j - 2) * 10;
            sphere.position.y = (i - 1.5) * 10;
            sphere.position.z = 0;
            
            sphere.userData = {
                type: 'entangled_state',
                model: model,
                market: market,
                value: value
            };
            
            scene.add(sphere);
            particles.push(sphere);
        });
    });
    
    // Entanglement connections
    for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
            if (particles[i].userData.market === particles[j].userData.market) {
                const lineGeo = new THREE.BufferGeometry().setFromPoints([
                    particles[i].position,
                    particles[j].position
                ]);
                const lineMat = new THREE.LineBasicMaterial({ 
                    color: 0x000000, 
                    transparent: true, 
                    opacity: 0.1 
                });
                const line = new THREE.Line(lineGeo, lineMat);
                scene.add(line);
                connections.push(line);
            }
        }
    }
}

function createMeasurement() {
    clearAll();
    const consensus = projectData.omni.consensus;
    const markets = ['Brazil', 'India', 'Vietnam', 'Nigeria', 'Indonesia'];
    
    markets.forEach((market, i) => {
        const value = consensus[market];
        
        // Collapsed state (crystal)
        const geometry = new THREE.OctahedronGeometry(value / 8, 0);
        const material = new THREE.MeshPhongMaterial({
            color: 0x1a1a1a,
            emissive: 0x333333,
            shininess: 200,
            transparent: true,
            opacity: 0.9
        });
        const crystal = new THREE.Mesh(geometry, material);
        
        crystal.position.x = (i - 2) * 12;
        crystal.position.y = 0;
        crystal.position.z = 0;
        
        crystal.userData = {
            type: 'measured_state',
            market: market,
            value: value
        };
        
        scene.add(crystal);
        particles.push(crystal);
        
        // Measurement field (expanding rings)
        for (let r = 1; r <= 3; r++) {
            const ringGeo = new THREE.RingGeometry(value / 10 + r * 0.5, value / 10 + r * 0.5 + 0.1, 64);
            const ringMat = new THREE.MeshBasicMaterial({ 
                color: 0x000000, 
                transparent: true, 
                opacity: 0.1 / r,
                side: THREE.DoubleSide
            });
            const ring = new THREE.Mesh(ringGeo, ringMat);
            ring.position.copy(crystal.position);
            ring.rotation.x = Math.PI / 2;
            scene.add(ring);
            particles.push(ring);
        }
    });
}

function createCrystal() {
    clearAll();
    
    // Proof crystal (icosahedron)
    const geometry = new THREE.IcosahedronGeometry(8, 1);
    const material = new THREE.MeshPhongMaterial({
        color: 0xffffff,
        emissive: 0xffd700,
        emissiveIntensity: 0.5,
        shininess: 300,
        transparent: true,
        opacity: 0.3,
        wireframe: true
    });
    const crystal = new THREE.Mesh(geometry, material);
    crystal.position.set(0, 0, 0);
    crystal.userData = { type: 'proof_crystal', name: 'Lean 4 Constitution' };
    scene.add(crystal);
    particles.push(crystal);
    
    // 4 invariant nodes
    const invariants = ['Isolation', 'Scoring', 'Ledger', 'Semantics'];
    invariants.forEach((inv, i) => {
        const angle = (i / 4) * Math.PI * 2;
        const nodeGeo = new THREE.SphereGeometry(1.5, 32, 32);
        const nodeMat = new THREE.MeshPhongMaterial({
            color: 0x000000,
            emissive: 0xffd700,
            emissiveIntensity: 0.8
        });
        const node = new THREE.Mesh(nodeGeo, nodeMat);
        node.position.x = Math.cos(angle) * 15;
        node.position.y = Math.sin(angle) * 15;
        node.position.z = 0;
        node.userData = { type: 'invariant', name: inv };
        scene.add(node);
        particles.push(node);
        
        // Connection to center
        const lineGeo = new THREE.BufferGeometry().setFromPoints([
            new THREE.Vector3(0, 0, 0),
            node.position
        ]);
        const lineMat = new THREE.LineBasicMaterial({ color: 0x000000, transparent: true, opacity: 0.3 });
        const line = new THREE.Line(lineGeo, lineMat);
        scene.add(line);
        connections.push(line);
    });
}

function showInfo(data) {
    const panel = document.getElementById('info');
    const title = document.getElementById('info-title');
    const content = document.getElementById('info-content');
    
    panel.style.display = 'block';
    
    if (data.type === 'quantum_state') {
        title.textContent = 'Quantum State';
        content.innerHTML = `Model: ${data.model}<br>Week: ${data.week}<br>Hash: ${data.hash}...`;
    } else if (data.type === 'entangled_state') {
        title.textContent = 'Entangled Proposal';
        content.innerHTML = `Model: ${data.model}<br>Market: ${data.market}<br>Allocation: $${data.value}M`;
    } else if (data.type === 'measured_state') {
        title.textContent = 'Measured Consensus';
        content.innerHTML = `Market: ${data.market}<br>Final Allocation: $${data.value}M`;
    } else if (data.type === 'proof_crystal') {
        title.textContent = data.name;
        content.innerHTML = '4 invariants formally verified in Lean 4';
    } else if (data.type === 'invariant') {
        title.textContent = data.name;
        content.innerHTML = 'Mathematically proven property of the protocol';
    }
}

function animate() {
    requestAnimationFrame(animate);
    time += 0.01;
    
    particles.forEach((p, i) => {
        if (view === 'superposition') {
            p.rotation.x += 0.01;
            p.rotation.y += 0.01;
            p.position.y += Math.sin(time + i) * 0.02;
        } else if (view === 'entanglement') {
            p.position.z = Math.sin(time * 2 + i) * 2;
        } else if (view === 'measurement') {
            p.rotation.y += 0.005;
        } else if (view === 'crystal') {
            p.rotation.x += 0.003;
            p.rotation.y += 0.005;
        }
    });
    
    renderer.render(scene, camera);
}

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
