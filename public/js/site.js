// site.js
function initSiteAnimations() {
    console.log("UKVK: Initializing Animations...");
    if (typeof gsap === 'undefined' || typeof THREE === 'undefined' || typeof ScrollTrigger === 'undefined') {
        setTimeout(initSiteAnimations, 100);
        return;
    }
    if (window.siteAnimationsInitialized) return;
    window.siteAnimationsInitialized = true;

    
    // 0. Mobile Navbar Toggle
    const hamburger = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');
    if(hamburger && navLinks) {
        hamburger.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            hamburger.innerHTML = navLinks.classList.contains('active') 
                ? '<i class="fa-solid fa-xmark"></i>'  // Close icon
                : '<i class="fa-solid fa-bars"></i>';  // Hamburger icon
        });
        
        // Auto-close menu when clicking a navigation link
        document.querySelectorAll('#nav-links a').forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
                hamburger.innerHTML = '<i class="fa-solid fa-bars"></i>';
            });
        });
    }

    // 1. GSAP Layout Setup
    try {
        gsap.registerPlugin(ScrollTrigger);

        ScrollTrigger.create({
            start: 'top -50',
            end: 99999,
            toggleClass: {className: 'scrolled', targets: '#navbar'}
        });

        // Default fade for everything EXCEPT premium services cards
        const fadeElements = document.querySelectorAll('.fade-in-section:not(#services .service-card)');
        fadeElements.forEach(el => {
            gsap.fromTo(el, 
                { y: 70, opacity: 0 },
                { 
                    y: 0, opacity: 1, duration: 1.5, ease: "power3.out",
                    scrollTrigger: {
                        trigger: el,
                        start: "top 85%"
                    }
                }
            );
        });

        // Custom Cursor-Triggered Multi-Directional Entry for Premium Services
        const premiumCards = document.querySelectorAll('#services .service-card');
        const servicesGrid = document.querySelector('.services-grid');
        if (premiumCards.length > 0 && servicesGrid) {
            // Set initial scattered positions only for Desktop to avoid center-off-screen shift on small devices
            if (window.innerWidth > 991) {
                premiumCards.forEach((card, index) => {
                    let mod = index % 3;
                    if (mod === 0) gsap.set(card, { x: -150, y: 50, opacity: 0 });      // Left columns
                    else if (mod === 1) gsap.set(card, { y: 150, opacity: 0 });           // Center columns
                    else if (mod === 2) gsap.set(card, { x: 150, y: 50, opacity: 0 });    // Right columns
                });
            } else {
                premiumCards.forEach((card) => {
                    gsap.set(card, { y: 80, opacity: 0 }); // Just fade-up from bottom on mobile
                });
            }

            let hasPlayedPremiumCards = false;

            // Progressive Cascade Entry for Premium Services
            if (window.innerWidth > 991) {
                // Desktop: Trigger on mouse hover over grid
                servicesGrid.addEventListener('mouseenter', () => {
                    if (!hasPlayedPremiumCards) {
                        hasPlayedPremiumCards = true;
                        const tl = gsap.timeline();
                        premiumCards.forEach((card, index) => {
                            let delay = index * 0.18;
                            tl.to(card, { x: 0, y: 0, opacity: 1, duration: 1.4, ease: "power3.out" }, delay);
                        });
                    }
                });
            } else {
                // Mobile: Trigger each card specifically as user scrolls down for UX + Proper Centering
                premiumCards.forEach((card) => {
                    gsap.fromTo(card, 
                        { x: 0, y: 100, opacity: 0 }, // Simplified entry for mobile to avoid side-shifting issues
                        { 
                            x: 0, y: 0, opacity: 1, duration: 1.2, ease: "power3.out",
                            scrollTrigger: {
                                trigger: card,
                                start: "top 90%"
                            }
                        }
                    );
                });
            }
        }

        const heroTitle = document.querySelector('.hero-title');
        if(heroTitle) {
            gsap.fromTo(heroTitle, 
                { y: 100, opacity: 0, clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)' },
                { y: 0, opacity: 1, clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)', duration: 1.8, ease: 'power4.out', delay: 0.1 }
            );
        }

        const counters = document.querySelectorAll('.stat-number');
        counters.forEach(counter => {
            const target = +counter.getAttribute("data-target");
            const obj = { val: 0 };
            ScrollTrigger.create({
                trigger: counter,
                start: 'top 90%',
                once: true,
                onEnter: () => {
                    gsap.to(obj, {
                        val: target,
                        duration: 2.5,
                        ease: "power2.out",
                        onUpdate: function() {
                            counter.innerHTML = Math.round(obj.val) + (target > 50 ? "+" : "");
                            if(target === 98) counter.innerHTML = Math.round(obj.val) + "%";
                        }
                    });
                }
            });
        });

        // Custom Multi-Directional Assembling Animation for 'Why Choose UKVK'
        const whyUsGrid = document.querySelector('#why-us .features-grid');
        const whyUsItems = document.querySelectorAll('#why-us .feature-item');
        if (whyUsGrid && whyUsItems.length === 4) {
            // Set initial scattered positions (Left, Right, Bottom, Top)
            gsap.set(whyUsItems[0], { x: -200, opacity: 0 }); // 1. Left
            gsap.set(whyUsItems[1], { x: 200, opacity: 0 });  // 2. Right
            gsap.set(whyUsItems[2], { y: 200, opacity: 0 });  // 3. Bottom
            gsap.set(whyUsItems[3], { y: -200, opacity: 0 }); // 4. Top
            
            ScrollTrigger.create({
                trigger: whyUsGrid,
                start: "top 80%",
                once: true,
                onEnter: () => {
                    const duration = 1.5;
                    const ease = "power3.out";
                    gsap.to(whyUsItems[0], { x: 0, opacity: 1, duration: duration, ease: ease });
                    gsap.to(whyUsItems[1], { x: 0, opacity: 1, duration: duration, ease: ease });
                    gsap.to(whyUsItems[2], { y: 0, opacity: 1, duration: duration, ease: ease });
                    gsap.to(whyUsItems[3], { y: 0, opacity: 1, duration: duration, ease: ease });
                }
            });
        }

        // Interative Global Tech Logos (Python, Java, PHP)
        const floatShapes = document.querySelectorAll('.floating-shape');
        
        // Move them dynamically on the sides, but restrict movement so they don't drift into the center
        document.addEventListener('mousemove', (e) => {
            const mouseX = (e.clientX / window.innerWidth - 0.5) * 2;
            const mouseY = (e.clientY / window.innerHeight - 0.5) * 2;
            
            floatShapes.forEach((shape, i) => {
                // Reduced depth multiplier from 45 to 15 to keep them on the edges 'agal-bagal'
                const depth = (i + 1) * 15; 
                gsap.to(shape, {
                    x: mouseX * depth,
                    y: mouseY * depth,
                    duration: 1.5,
                    ease: "power2.out"
                });
            });
        });

        // 2. Scatter them dynamically when clicked anywhere on the website
        document.addEventListener('click', () => {
            floatShapes.forEach((shape) => {
                const ranX = (Math.random() - 0.5) * 200;
                const ranY = (Math.random() - 0.5) * 200;
                gsap.to(shape, {
                    x: `+=${ranX}`,
                    y: `+=${ranY}`,
                    rotation: `+=${Math.random() * 180 - 90}`,
                    duration: 0.8,
                    ease: "back.out(1.7)"
                });
            });
        });
    } catch(err) {
        console.error("GSAP Error: ", err);
    }

    // 2. Custom Hologram Text Cloud (Replaces generic squares with Backend Languages)
    try {
        const canvasContainer = document.getElementById('canvas-container');
        if (canvasContainer && typeof THREE !== 'undefined') {
            
            // Container uses natural absolute positioning relative to HTML section boundaries, exactly as prior config.

            const scene = new THREE.Scene();
            scene.fog = new THREE.FogExp2(0xE6E6FA, 0.015);

            const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
            const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: "high-performance" });
            
            renderer.setSize(window.innerWidth, window.innerHeight);
            renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); 
            renderer.setClearColor(0xE6E6FA, 0); // Transparent but hinting at lavender 
            canvasContainer.appendChild(renderer.domElement);

            // Function to generate High-Res Text Graphics in Memory
            function createTextTexture(text, colorHex) {
                const canvas = document.createElement('canvas');
                canvas.width = 1024; // Square canvas to prevent squishing in WebGL Points
                canvas.height = 1024;
                const ctx = canvas.getContext('2d');
                
                ctx.fillStyle = 'transparent';
                ctx.fillRect(0, 0, canvas.width, canvas.height);
                
                ctx.font = 'bold 95px Inter, Helvetica, sans-serif';
                ctx.textAlign = 'center';
                ctx.textBaseline = 'middle';
                
                // Add soft neon glow mapping
                ctx.shadowColor = colorHex;
                ctx.shadowBlur = 25;
                
                ctx.fillStyle = colorHex;
                ctx.fillText(text, canvas.width / 2, canvas.height / 2);
                
                return new THREE.CanvasTexture(canvas);
            }

            const techStack = [
                { text: 'Python', color: '#ea580c' },
                { text: 'Java', color: '#e11d48' },
                { text: 'PHP', color: '#4f46e5' },
                { text: 'ASP.NET', color: '#7e22ce' },
                { text: 'Web Dev', color: '#b45309' },
                { text: 'App Dev', color: '#d97706' },
                { text: 'AI Agent', color: '#0ea5e9' } 
            ];

            const systems = [];
            
            // Loop through the services and make highly legible single holographic objects
            techStack.forEach((tech, index) => {
                const tex = createTextTexture(tech.text, tech.color);
                const mat = new THREE.PointsMaterial({
                    size: 40,             
                    map: tex,
                    transparent: true,
                    opacity: 0.95,
                    depthWrite: false,   
                    blending: THREE.NormalBlending,
                    sizeAttenuation: true
                });

                const pCount = 4; // 7 core items * 4 duplicates = 28 total floating items ('agal bagal 20-25')
                const geo = new THREE.BufferGeometry();
                const pos = new Float32Array(pCount * 3);
                const vels = [];

                for (let i = 0; i < pCount; i++) {
                    const radius = 25 + Math.random() * 45;
                    const theta = Math.random() * Math.PI * 2;
                    const phi = Math.acos(Math.random() * 2 - 1);

                    let px = radius * Math.sin(phi) * Math.cos(theta);
                    
                    // Center Dead-Zone Logic to keep texts out from behind the main heading
                    // Push particles perfectly to 'agal-bagal' (left and right flanks)
                    if (px > -25 && px < 25) {
                        px += px >= 0 ? 30 : -30;
                    }

                    const py = radius * Math.sin(phi) * Math.sin(theta);
                    const pz = radius * Math.cos(phi);

                    pos[i*3] = px; pos[i*3+1] = py; pos[i*3+2] = pz;

                    vels.push({
                        speed: 0.01 + Math.random() * 0.03,
                        angle1: Math.random() * Math.PI * 2,
                        angle2: Math.random() * Math.PI * 2,
                        originX: px, originY: py, originZ: pz,
                        currentX: px, currentY: py, currentZ: pz
                    });
                }
                geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
                const pts = new THREE.Points(geo, mat);
                scene.add(pts);
                systems.push({ points: pts, velocities: vels, count: pCount });
            });

            // Base Electric Cyan Data Stream (Keeps the scene full)
            const dotGeo = new THREE.BufferGeometry();
            const dotPos = new Float32Array(2000 * 3);
            const dotVels = [];
            for (let i=0; i<2000; i++) {
                const radius = 25 + Math.random() * 45;
                const theta = Math.random() * Math.PI * 2;
                const phi = Math.acos(Math.random() * 2 - 1);
                
                const px = radius * Math.sin(phi) * Math.cos(theta);
                const py = radius * Math.sin(phi) * Math.sin(theta);
                const pz = radius * Math.cos(phi);
                
                dotPos[i*3] = px; dotPos[i*3+1] = py; dotPos[i*3+2] = pz;
                dotVels.push({
                    speed: 0.02 + Math.random() * 0.04,
                    angle1: Math.random() * Math.PI * 2, angle2: Math.random() * Math.PI * 2,
                    originX: px, originY: py, originZ: pz,
                    currentX: px, currentY: py, currentZ: pz
                });
            }
            dotGeo.setAttribute('position', new THREE.BufferAttribute(dotPos, 3));
            const dotMat = new THREE.PointsMaterial({
                color: 0x2563EB, size: 0.35, transparent: true, opacity: 0.6, blending: THREE.NormalBlending
            });
            const baseDots = new THREE.Points(dotGeo, dotMat);
            scene.add(baseDots);
            systems.push({ points: baseDots, velocities: dotVels, count: 2000 });

            // Interaction Metrics
            let mouseX = 0; let targetX = 0;
            let mouseY = 0; let targetY = 0;
            let halfX = window.innerWidth / 2; let halfY = window.innerHeight / 2;

            document.addEventListener('mousemove', (e) => {
                mouseX = (e.clientX - halfX);
                mouseY = (e.clientY - halfY);
            });

            window.addEventListener('resize', () => {
                halfX = window.innerWidth / 2; halfY = window.innerHeight / 2;
                camera.aspect = window.innerWidth / window.innerHeight;
                camera.updateProjectionMatrix();
                renderer.setSize(window.innerWidth, window.innerHeight);
            });

            camera.position.z = 50;
            const clock = new THREE.Clock();

            // Master Animation Hook
            function animate() {
                requestAnimationFrame(animate);
                const time = clock.getElapsedTime();

                targetX = mouseX * 0.005;
                targetY = mouseY * 0.005;

                systems.forEach((sys, sIndex) => {
                    // Staggered orbital rotation speeds
                    sys.points.rotation.y += 0.0004 * (sIndex % 2 === 0 ? 1 : -0.6);
                    sys.points.rotation.x += 0.0002;

                    const posArr = sys.points.geometry.attributes.position.array;
                    for (let i = 0; i < sys.count; i++) {
                        let v = sys.velocities[i];
                        let idx = i * 3;
                        let currX = v.currentX; let currY = v.currentY; let currZ = v.currentZ;

                        v.angle1 += v.speed * 0.5; v.angle2 += v.speed * 0.3;

                        // Forceful Mouse Evade logic
                        const mX = targetX * 70; const mY = -targetY * 70; 
                        const distToMouse = Math.sqrt((currX - mX)**2 + (currY - mY)**2);
                        
                        if (distToMouse < 20) {
                            currX += (currX - mX) * 0.05; currY += (currY - mY) * 0.05;
                        } else {
                            // Gentle gravity restoring layout
                            currX += (v.originX - currX) * 0.015;
                            currY += (v.originY - currY) * 0.015;
                            currZ += (v.originZ - currZ) * 0.015;
                        }

                        v.currentX = currX; v.currentY = currY; v.currentZ = currZ;

                        // Shimmer visual offsets
                        const dx = Math.sin(v.angle1)*0.2 + Math.cos(time + i)*0.1;
                        const dy = Math.cos(v.angle2)*0.2 + Math.sin(time + i)*0.1;
                        const dz = Math.sin(v.angle1)*0.1;

                        posArr[idx] = currX + dx;
                        posArr[idx+1] = currY + dy;
                        posArr[idx+2] = currZ + dz;
                    }
                    sys.points.geometry.attributes.position.needsUpdate = true;
                });

                // Camera parallax shift (Interactive Viewport)
                camera.position.x += (mouseX * 0.02 - camera.position.x) * 0.05;
                camera.position.y += (-mouseY * 0.02 - camera.position.y) * 0.05;
                camera.lookAt(scene.position);

                renderer.render(scene, camera);
            }
            animate();
        }
    } catch(err) {
        console.error("Three.js Hologram Array Error: ", err);
    }

    // 3. AI Neural Network Background (Replaces Liquid Glow)
    try {
        const netCanvas = document.createElement('canvas');
        netCanvas.id = 'network-canvas';
        netCanvas.style.position = 'absolute'; // User requested NOT fixed
        netCanvas.style.top = '0';
        netCanvas.style.left = '0';
        netCanvas.style.width = '100%';
        netCanvas.style.zIndex = '-2'; // Behind everything
        netCanvas.style.pointerEvents = 'none';
        
        // Placed in body
        document.body.prepend(netCanvas);

        const nCtx = netCanvas.getContext('2d');
        let nw = window.innerWidth;
        // Get full scroll height of body so it covers entire scrolling area
        let nh = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight, window.innerHeight);

        const isMobile = window.innerWidth < 768; // FIX: Define isMobile for the entire block
        netCanvas.width = nw;
        netCanvas.height = nh;

        let particlesArray = [];
        let mouse = {
            x: null,
            y: null,
            radius: isMobile ? 80 : (window.innerHeight/80) * (nw/80)
        };

        window.addEventListener('mousemove', function(event) {
            // Absolute positioning requires event.pageX and pageY
            mouse.x = event.pageX; 
            mouse.y = event.pageY; 
        });

        window.addEventListener('mouseout', function(){ 
            mouse.x = undefined; 
            mouse.y = undefined; 
        });

        class Particle {
            constructor(x, y, directionX, directionY, size, color) {
                this.x = x;
                this.y = y;
                this.directionX = directionX;
                this.directionY = directionY;
                this.size = size;
                this.color = color;
            }
            draw() {
                nCtx.beginPath();
                nCtx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
                nCtx.fillStyle = this.color;
                nCtx.fill();
            }
            update() {
                if (this.x > nw || this.x < 0 ) this.directionX = -this.directionX;
                if (this.y > nh || this.y < 0) this.directionY = -this.directionY;

                let dx = mouse.x - this.x;
                let dy = mouse.y - this.y;
                let distance = Math.sqrt(dx*dx + dy*dy);
                
                if (distance < mouse.radius + this.size){
                    if(mouse.x < this.x && this.x < nw - this.size * 10) this.x += 2.5;
                    if(mouse.x > this.x && this.x > this.size * 10) this.x -= 2.5;
                    if(mouse.y < this.y && this.y < nh - this.size * 10) this.y += 2.5;
                    if(mouse.y > this.y && this.y > this.size * 10) this.y -= 2.5;
                }
                
                this.x += this.directionX;
                this.y += this.directionY;
                this.draw();
            }
        }

        function initNetwork() {
            particlesArray = [];
            // Optimize particle density for very long scrollable pages
            let baseParticles = (window.innerHeight * nw) / 8000;
            let heightRatio = nh / window.innerHeight;
            let maxParticles = isMobile ? 65 : 600; // Drastically reduce on mobile for performance
            let numberOfParticles = Math.min(baseParticles * heightRatio, maxParticles); 
            
            for (let i = 0; i < numberOfParticles; i++) {
                let size = (Math.random() * 2.5) + 1;
                let x = (Math.random() * ((nw - size * 2) - (size * 2)) + size * 2);
                let y = (Math.random() * ((nh - size * 2) - (size * 2)) + size * 2);
                let directionX = (Math.random() * 1.5) - 0.75;
                let directionY = (Math.random() * 1.5) - 0.75;
                let color = 'rgba(37, 99, 235, 0.8)'; // Cyan / Royal Blue mix
                
                particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
            }
        }

        function animateNetwork() {
            requestAnimationFrame(animateNetwork);
            nCtx.clearRect(0,0,nw, nh);
            
            for (let i = 0; i < particlesArray.length; i++) {
                particlesArray[i].update();
            }
            
            let opacityValue = 1;
            for (let a = 0; a < particlesArray.length; a++) {
                for (let b = a; b < particlesArray.length; b++) {
                    let dX = particlesArray[a].x - particlesArray[b].x;
                    let dY = particlesArray[a].y - particlesArray[b].y;
                    let distance = (dX * dX) + (dY * dY);
                    
                    // MOBILE OPTIMIZATION: Reduce connection distance or skip lines if too many
                    let maxDistance = isMobile ? (nw/10) * (window.innerHeight/10) : (nw/8) * (window.innerHeight/8);
                    if (distance < maxDistance) {
                        opacityValue = 1 - (distance/18000);
                        nCtx.strokeStyle = 'rgba(37, 99, 235,' + opacityValue + ')';
                        nCtx.lineWidth = 1.2;
                        nCtx.beginPath();
                        nCtx.moveTo(particlesArray[a].x, particlesArray[a].y);
                        nCtx.lineTo(particlesArray[b].x, particlesArray[b].y);
                        nCtx.stroke();
                    }
                }
                
                if (mouse.x && mouse.y) {
                    let dX = mouse.x - particlesArray[a].x;
                    let dY = mouse.y - particlesArray[a].y;
                    let d = (dX * dX) + (dY * dY);
                    
                    if (d < 35000) {
                        nCtx.strokeStyle = 'rgba(14, 165, 233, ' + (1 - d/35000) + ')';
                        nCtx.lineWidth = 2;
                        nCtx.beginPath();
                        nCtx.moveTo(mouse.x, mouse.y);
                        nCtx.lineTo(particlesArray[a].x, particlesArray[a].y);
                        nCtx.stroke();
                    }
                }
            }
        }

        window.addEventListener('resize', () => {
            nw = window.innerWidth;
            netCanvas.style.display = 'none'; // CRITICAL: Stop canvas from stretching page height
            nh = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight, window.innerHeight);
            netCanvas.style.display = 'block';
            netCanvas.width = nw;
            netCanvas.height = nh;
            mouse.radius = ((window.innerHeight/80) * (nw/80));
            initNetwork();
        });

        // Ensure canvas expands or shrinks if DOM changes after load
        setTimeout(() => {
            netCanvas.style.display = 'none'; // CRITICAL
            let newNh = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight, window.innerHeight);
            netCanvas.style.display = 'block';
            if (nh !== newNh) {
                nh = newNh;
                netCanvas.height = nh;
                initNetwork();
            }
        }, 1000);

        initNetwork();
        animateNetwork();

    } catch(err) {
        console.error("Network BG Error: ", err);
    }
    // --- PREMIUM UPGRADE LOGIC ---
    
    // 1. Shard-Reveal Animation
    const shardItems = document.querySelectorAll('.shard-reveal');
    const isMobileReveal = window.innerWidth < 768;
    
    shardItems.forEach(item => {
        // PERFORMANCE FIX: Remove blur and heavy rotation on mobile to prevent lag
        gsap.set(item, { 
            opacity: 0, 
            y: isMobileReveal ? 40 : 100, 
            rotationX: isMobileReveal ? 0 : 15, 
            scale: isMobileReveal ? 0.95 : 0.9, 
            filter: isMobileReveal ? 'none' : 'blur(10px)',
            willChange: 'transform, opacity' // Hardware acceleration
        });
        
        ScrollTrigger.create({
            trigger: item,
            start: isMobileReveal ? "top 95%" : "top 92%", // Trigger earlier on mobile
            onEnter: () => {
                gsap.to(item, { 
                    opacity: 1, y: 0, rotationX: 0, scale: 1, filter: 'none',
                    duration: isMobileReveal ? 0.8 : 1.4, // Faster animation on mobile
                    ease: "power3.out"
                });
            }
        });
    });

    // 2. Theme Toggle
    const toggleBtn = document.createElement('button');
    toggleBtn.id = 'theme-toggle';
    toggleBtn.className = 'theme-toggle-btn';
    toggleBtn.innerHTML = '<i class="fa-solid fa-wand-magic-sparkles"></i> Toggle Glow';
    document.body.appendChild(toggleBtn);

    toggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('purple-theme');
        const isPurple = document.body.classList.contains('purple-theme');
        gsap.to(toggleBtn, { scale: 1.2, duration: 0.2, yoyo: true, repeat: 1 });
        
        // Dynamic text and icon change
        toggleBtn.innerHTML = isPurple 
            ? '<i class="fa-solid fa-moon"></i> Purple Mode' 
            : '<i class="fa-solid fa-sun"></i> Blue Mode';
    });

    // 3. FAQ Accordion Logic
    document.querySelectorAll('.faq-header').forEach(header => {
        header.addEventListener('click', () => {
            const item = header.parentElement;
            item.classList.toggle('active');
            const icon = header.querySelector('i');
            if (icon) icon.style.transform = item.classList.contains('active') ? 'rotate(180deg)' : 'rotate(0deg)';
        });
    });
}
window.initSiteAnimations = initSiteAnimations;

// Backup: Try to initialize on DOMContentLoaded if not already done
if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSiteAnimations);
} else {
    initSiteAnimations();
}

// Global backup to ensure it eventually runs
setTimeout(() => {
    if (!window.siteAnimationsInitialized) {
        console.log("UKVK: Backup initialization trigger after 2 seconds.");
        initSiteAnimations();
    }
}, 2000);

