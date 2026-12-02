// Load data
let projectData = null;
let scene, camera, renderer, controls;
let currentView = 'ledger';
let objects = [];

fetch('data/project.json')
    .then(r => r.json())
    .then(data => {
        projectData = data;
        updateStats();
        init();
        showLedger();
    });

function updateStats() {
    document.getElementById('stat-ledger').textContent = projectData.stats.total_commits;
    document.getElementById('stat-weeks').textContent = projectData.stats.weeks_completed;
    document.getElementById('stat-models').textContent = projectData.stats.models_used.length;
    document.getElementById('stat-nash').textContent = projectData.stats.nash_epsilon.toFixed(4);
    document.getElementById('stat-is-nash').textContent = projectData.stats.is_nash;
}

function init() {
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0a0a0a);
    
    camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 30;
    
    renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    document.getElementById('canvas-container').appendChild(renderer.domElement);
    
    // Lights
    const ambientLight = new THREE.AmbientLight(0x404040);
    scene.add(ambientLight);
    
    const directionalLight = new THREE.DirectionalLight(0x00ff00, 1);
    directionalLight.position.set(10, 10, 10);
    scene.add(directionalLight);
    
    // Mouse interaction
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();
    
    renderer.domElement.addEventListener('click', (event) => {
        mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
        
        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObjects(objects);
        
        if (intersects.length > 0) {
            const obj = intersects[0].object;
            showInfo(obj.userData);
        }
    });
    
    animate();
}

function clearObjects() {
    objects.forEach(obj => scene.remove(obj));
    objects = [];
}

function showLedger() {
    clearObjects();
    currentView = 'ledger';
    
    const ledger = projectData.ledger;
    const spacing = 3;
    
    ledger.forEach((entry, i) => {
        const geometry = new THREE.BoxGeometry(2, 2, 2);
        const material = new THREE.MeshPhongMaterial({ 
            color: entry.status === 'completed' ? 0x00ff00 : 0xff0000,
            emissive: 0x003300
        });
        const cube = new THREE.Mesh(geometry, material);
        
        cube.position.x = (i % 10) * spacing - 15;
        cube.position.y = Math.floor(i / 10) * spacing - 10;
        cube.position.z = 0;
        
        cube.userData = {
            type: 'ledger_entry',
            model: entry.model,
            week: entry.week,
            hash: entry.hash ? entry.hash.substring(0, 16) : 'N/A',
            status: entry.status
        };
        
        scene.add(cube);
        objects.push(cube);
        
        // Connect to previous
        if (i > 0) {
            const prevCube = objects[objects.length - 2];
            const lineGeometry = new THREE.BufferGeometry().setFromPoints([
                prevCube.position,
                cube.position
            ]);
            const lineMaterial = new THREE.LineBasicMaterial({ color: 0x00ffff });
            const line = new THREE.Line(lineGeometry, lineMaterial);
            scene.add(line);
        }
    });
}

function showNash() {
    clearObjects();
    currentView = 'nash';
    
    const proposals = projectData.proposals;
    const markets = ['Brazil', 'India', 'Vietnam', 'Nigeria', 'Indonesia'];
    const colors = [0x00ff00, 0x00ffff, 0xff00ff, 0xffff00];
    
    Object.entries(proposals).forEach(([model, alloc], i) => {
        markets.forEach((market, j) => {
            const value = alloc[market];
            const geometry = new THREE.SphereGeometry(value / 10, 16, 16);
            const material = new THREE.MeshPhongMaterial({ 
                color: colors[i],
                emissive: colors[i] * 0.3
            });
            const sphere = new THREE.Mesh(geometry, material);
            
            sphere.position.x = (j - 2) * 8;
            sphere.position.y = (i - 1.5) * 8;
            sphere.position.z = 0;
            
            sphere.userData = {
                type: 'proposal',
                model: model,
                market: market,
                value: value
            };
            
            scene.add(sphere);
            objects.push(sphere);
        });
    });
    
    // Add consensus
    const consensus = projectData.omni.consensus;
    markets.forEach((market, j) => {
        const value = consensus[market];
        const geometry = new THREE.SphereGeometry(value / 8, 16, 16);
        const material = new THREE.MeshPhongMaterial({ 
            color: 0xffffff,
            emissive: 0x333333,
            wireframe: true
        });
        const sphere = new THREE.Mesh(geometry, material);
        
        sphere.position.x = (j - 2) * 8;
        sphere.position.y = 12;
        sphere.position.z = 0;
        
        sphere.userData = {
            type: 'consensus',
            market: market,
            value: value
        };
        
        scene.add(sphere);
        objects.push(sphere);
    });
}

function showTimeline() {
    clearObjects();
    currentView = 'timeline';
    
    const scores = projectData.scores_by_week;
    const weeks = Object.keys(scores);
    
    weeks.forEach((week, i) => {
        const weekScores = scores[week];
        const avgScore = weekScores.reduce((sum, s) => sum + s.score, 0) / weekScores.length;
        
        const geometry = new THREE.CylinderGeometry(3, 3, avgScore / 10, 32);
        const material = new THREE.MeshPhongMaterial({ 
            color: 0x00ff00,
            emissive: 0x003300
        });
        const cylinder = new THREE.Mesh(geometry, material);
        
        cylinder.position.x = (i - weeks.length / 2) * 8;
        cylinder.position.y = 0;
        cylinder.position.z = 0;
        
        cylinder.userData = {
            type: 'week',
            week: week,
            avg_score: avgScore.toFixed(1),
            num_models: weekScores.length
        };
        
        scene.add(cylinder);
        objects.push(cylinder);
    });
}

function showProposals() {
    clearObjects();
    currentView = 'proposals';
    
    const proposals = projectData.proposals;
    const markets = ['Brazil', 'India', 'Vietnam', 'Nigeria', 'Indonesia'];
    
    Object.entries(proposals).forEach(([model, alloc], i) => {
        const total = Object.values(alloc).reduce((sum, v) => sum + v, 0);
        
        const geometry = new THREE.TorusGeometry(5, 0.5, 16, 100);
        const material = new THREE.MeshPhongMaterial({ 
            color: [0x00ff00, 0x00ffff, 0xff00ff, 0xffff00][i],
            emissive: 0x003300
        });
        const torus = new THREE.Mesh(geometry, material);
        
        torus.position.x = (i - 1.5) * 12;
        torus.position.y = 0;
        torus.position.z = 0;
        torus.rotation.x = Math.PI / 2;
        
        torus.userData = {
            type: 'model_proposal',
            model: model,
            total: total.toFixed(1),
            allocation: alloc
        };
        
        scene.add(torus);
        objects.push(torus);
    });
}

function showInfo(data) {
    const panel = document.getElementById('info-panel');
    const title = document.getElementById('info-title');
    const content = document.getElementById('info-content');
    
    panel.style.display = 'block';
    
    if (data.type === 'ledger_entry') {
        title.textContent = 'Ledger Entry';
        content.innerHTML = `
            Model: ${data.model}<br>
            Week: ${data.week}<br>
            Hash: ${data.hash}...<br>
            Status: ${data.status}
        `;
    } else if (data.type === 'proposal') {
        title.textContent = 'Model Proposal';
        content.innerHTML = `
            Model: ${data.model}<br>
            Market: ${data.market}<br>
            Allocation: $${data.value}M
        `;
    } else if (data.type === 'consensus') {
        title.textContent = 'Nash Consensus';
        content.innerHTML = `
            Market: ${data.market}<br>
            Allocation: $${data.value}M
        `;
    } else if (data.type === 'week') {
        title.textContent = data.week;
        content.innerHTML = `
            Avg Score: ${data.avg_score}/150<br>
            Models: ${data.num_models}
        `;
    } else if (data.type === 'model_proposal') {
        title.textContent = data.model;
        content.innerHTML = `
            Total: $${data.total}M<br>
            ${Object.entries(data.allocation).map(([k,v]) => `${k}: $${v}M`).join('<br>')}
        `;
    }
}

function animate() {
    requestAnimationFrame(animate);
    
    // Rotate objects slowly
    objects.forEach((obj, i) => {
        obj.rotation.x += 0.005;
        obj.rotation.y += 0.005;
    });
    
    renderer.render(scene, camera);
}

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});
