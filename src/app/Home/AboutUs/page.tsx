export const metadata = {
  title: 'About Us - UKVK',
};

export default function AboutUs() {
  const htmlContent = `
<!-- Hero Section -->
<section class="hero-section" style="height: 55vh; min-height: 420px; display: flex; align-items: center; justify-content: center; text-align: center; position: relative; overflow: hidden;">
    <div class="hero-bg" style="background-image: url('https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2070&auto=format&fit=crop'); filter: contrast(110%) brightness(105%);"></div>
    <div class="hero-overlay"></div>
    <div id="canvas-container" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: 0; pointer-events: none;"></div>

    <!-- Floating Shapes -->
    <div class="floating-shape shape-1"></div>
    <div class="floating-shape shape-2"></div>
    <div class="floating-shape shape-3"></div>

    <div class="container hero-content fade-in-section is-visible" style="margin-top: 0; z-index: 2;">
        <p style="color: var(--accent-cyan); font-family: 'Orbitron', sans-serif; font-size: 0.9rem; letter-spacing: 5px; text-transform: uppercase; margin-bottom: 15px; font-weight: 700;">WHO WE ARE</p>
        <h1 class="hero-title" style="font-size: 3.8rem;">About <span class="cyan-text cyan-glow">UKVK</span></h1>
        <p style="color: rgba(0,0,0,0.7); max-width: 700px; margin: 0 auto 30px; line-height: 1.7; font-size: 1.15rem; font-weight: 600; text-transform: none; letter-spacing: 0.5px;">
            We are a passionate team of innovators, engineers, and strategists — building cutting-edge technology solutions that power modern businesses.
        </p>
        <div class="hero-tags" style="justify-content: center;">
            <span class="tech-tag">IT Company</span>
            <span class="tech-tag">Est. 2020</span>
            <span class="tech-tag">Lucknow, India</span>
        </div>
    </div>
</section>

<!-- Who We Are Section -->
<section class="section-padding" style="background: linear-gradient(135deg, rgba(255,255,255,0.8) 0%, rgba(37,99,235,0.04) 100%); border-top: 1px solid rgba(0,0,0,0.05);">
    <div class="container">
        <div style="display: flex; flex-wrap: wrap; gap: 60px; align-items: center;">
            <!-- Left: Text -->
            <div style="flex: 1; min-width: 280px;">
                <p style="color: var(--accent-cyan); font-family: 'Orbitron', sans-serif; font-size: 0.85rem; letter-spacing: 4px; text-transform: uppercase; margin-bottom: 12px; font-weight: 700;">OUR STORY</p>
                <h2 style="font-size: 2.5rem; margin-bottom: 25px; line-height: 1.2;">Building Tomorrow's <span class="cyan-text">Technology</span> Today</h2>
                <p style="color: var(--text-muted); line-height: 1.9; font-size: 1.05rem; margin-bottom: 20px; font-weight: 500;">
                    UKVK Softwork was founded with a single, powerful vision — to bridge the gap between businesses and world-class technology. From a small dedicated team in Lucknow, we have grown into a trusted IT partner for clients across industries.
                </p>
                <p style="color: var(--text-muted); line-height: 1.9; font-size: 1.05rem; font-weight: 500;">
                    We specialize in delivering custom software, web applications, AI-powered tools, and comprehensive digital strategies that help our clients scale faster, smarter, and stronger.
                </p>
                <div style="margin-top: 35px; display: flex; gap: 15px; flex-wrap: wrap;">
                    <a href="/Home/Services" class="btn-cyan" style="padding: 12px 28px; font-size: 0.9rem;">Explore Services</a>
                    <a href="/Home/Contact" class="btn-cyan btn-solid" style="padding: 12px 28px; font-size: 0.9rem;">Work With Us</a>
                </div>
            </div>
            <!-- Right: Stats -->
            <div style="flex: 1; min-width: 280px;">
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
                    <!-- Clients -->
                    <div class="glass-panel" style="padding: 30px 20px; text-align: center; border-bottom: 4px solid #2563eb; background: #fff; box-shadow: 0 10px 30px rgba(0,0,0,0.05); transition: transform 0.3s ease;">
                        <div style="width: 50px; height: 50px; background: #2563eb; border-radius: 10px; display: flex; align-items: center; justify-content: center; margin: 0 auto 15px; color: #fff; font-size: 1.5rem;">
                            <i class="fa-solid fa-users"></i>
                        </div>
                        <div class="stat-number" style="font-size: 2.2rem; font-weight: 800; color: #000; margin-bottom: 5px;">50<span style="color: #2563eb;">+</span></div>
                        <div style="font-size: 0.8rem; text-transform: uppercase; letter-spacing: 2px; color: #4b5563; font-weight: 700; font-family: 'Orbitron', sans-serif;">Clients</div>
                    </div>
                    <!-- Projects -->
                    <div class="glass-panel" style="padding: 30px 20px; text-align: center; border-bottom: 4px solid #c026d3; background: #fff; box-shadow: 0 10px 30px rgba(0,0,0,0.05); transition: transform 0.3s ease;">
                        <div style="width: 50px; height: 50px; background: #c026d3; border-radius: 10px; display: flex; align-items: center; justify-content: center; margin: 0 auto 15px; color: #fff; font-size: 1.5rem;">
                            <i class="fa-solid fa-diagram-project"></i>
                        </div>
                        <div class="stat-number" style="font-size: 2.2rem; font-weight: 800; color: #000; margin-bottom: 5px;">200<span style="color: #c026d3;">+</span></div>
                        <div style="font-size: 0.8rem; text-transform: uppercase; letter-spacing: 2px; color: #4b5563; font-weight: 700; font-family: 'Orbitron', sans-serif;">Projects</div>
                    </div>
                    <!-- Years -->
                    <div class="glass-panel" style="padding: 30px 20px; text-align: center; border-bottom: 4px solid #10b981; background: #fff; box-shadow: 0 10px 30px rgba(0,0,0,0.05); transition: transform 0.3s ease;">
                        <div style="width: 50px; height: 50px; background: #10b981; border-radius: 10px; display: flex; align-items: center; justify-content: center; margin: 0 auto 15px; color: #fff; font-size: 1.5rem;">
                            <i class="fa-solid fa-calendar-check"></i>
                        </div>
                        <div class="stat-number" style="font-size: 2.2rem; font-weight: 800; color: #000; margin-bottom: 5px;">5<span style="color: #10b981;">+</span></div>
                        <div style="font-size: 0.8rem; text-transform: uppercase; letter-spacing: 2px; color: #4b5563; font-weight: 700; font-family: 'Orbitron', sans-serif;">Years</div>
                    </div>
                    <!-- Technologies -->
                    <div class="glass-panel" style="padding: 30px 20px; text-align: center; border-bottom: 4px solid #eab308; background: #fff; box-shadow: 0 10px 30px rgba(0,0,0,0.05); transition: transform 0.3s ease;">
                        <div style="width: 50px; height: 50px; background: #eab308; border-radius: 10px; display: flex; align-items: center; justify-content: center; margin: 0 auto 15px; color: #fff; font-size: 1.5rem;">
                            <i class="fa-solid fa-microchip"></i>
                        </div>
                        <div class="stat-number" style="font-size: 2.2rem; font-weight: 800; color: #000; margin-bottom: 5px;">30<span style="color: #eab308;">+</span></div>
                        <div style="font-size: 0.8rem; text-transform: uppercase; letter-spacing: 2px; color: #4b5563; font-weight: 700; font-family: 'Orbitron', sans-serif;">Technologies</div>
                    </div>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Core Values Section -->
<section class="section-padding" style="background: linear-gradient(180deg, var(--primary-navy) 0%, rgba(5,7,12,1) 100%);">
    <div class="container" style="text-align: center;">
        <p style="color: var(--accent-cyan); font-family: 'Orbitron', sans-serif; font-size: 0.85rem; letter-spacing: 4px; text-transform: uppercase; margin-bottom: 12px; font-weight: 700;">WHAT DRIVES US</p>
        <h2 style="font-size: 2.6rem; margin-bottom: 12px; color: #fff;">Our <span class="cyan-text">Core Values</span></h2>
        <p style="color: rgba(255,255,255,0.6); margin-bottom: 60px; max-width: 550px; margin-left: auto; margin-right: auto; font-size: 1.05rem;">The principles that guide every decision we make and every product we build.</p>

        <div class="services-grid" style="grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); perspective: 800px;">
            <!-- Innovation -->
            <div class="service-card glass-panel fade-in-section" style="padding: 45px 30px; text-align: center;">
                <div class="service-icon-wrapper" style="width: 80px; height: 80px; font-size: 36px; margin: 0 auto 25px; border-color: rgba(37,99,235,0.5);">
                    <i class="fa-solid fa-lightbulb" style="color: var(--accent-cyan);"></i>
                </div>
                <h3 style="font-size: 1.5rem; margin-bottom: 15px; color: #fff; letter-spacing: 2px;">Innovation</h3>
                <p style="color: rgba(255,255,255,0.65); line-height: 1.8; font-size: 1rem;">We push boundaries with AI, cloud, and modern frameworks — constantly evolving to stay ahead of the technology curve.</p>
            </div>
            <!-- Integrity -->
            <div class="service-card glass-panel fade-in-section" style="padding: 45px 30px; text-align: center;">
                <div class="service-icon-wrapper" style="width: 80px; height: 80px; font-size: 36px; margin: 0 auto 25px; border-color: rgba(192,38,211,0.5); box-shadow: 0 0 20px rgba(192,38,211,0.15) inset;">
                    <i class="fa-solid fa-handshake" style="color: var(--accent-purple);"></i>
                </div>
                <h3 style="font-size: 1.5rem; margin-bottom: 15px; color: #fff; letter-spacing: 2px;">Integrity</h3>
                <p style="color: rgba(255,255,255,0.65); line-height: 1.8; font-size: 1rem;">Transparency, honesty, and trust are non-negotiables. Every client relationship is built on clear communication and zero compromises.</p>
            </div>
            <!-- Excellence -->
            <div class="service-card glass-panel fade-in-section" style="padding: 45px 30px; text-align: center;">
                <div class="service-icon-wrapper" style="width: 80px; height: 80px; font-size: 36px; margin: 0 auto 25px; border-color: rgba(234,179,8,0.5); box-shadow: 0 0 20px rgba(234,179,8,0.15) inset;">
                    <i class="fa-solid fa-trophy" style="color: #eab308;"></i>
                </div>
                <h3 style="font-size: 1.5rem; margin-bottom: 15px; color: #fff; letter-spacing: 2px;">Excellence</h3>
                <p style="color: rgba(255,255,255,0.65); line-height: 1.8; font-size: 1rem;">Average is not an option. We deliver premium-quality products that exceed expectations and stand the test of time and scale.</p>
            </div>
        </div>
    </div>
</section>

<!-- Vision & Mission Section -->
<section class="section-padding" style="background: linear-gradient(135deg, rgba(255,255,255,0.7) 0%, rgba(37,99,235,0.04) 100%);">
    <div class="container">
        <div style="text-align: center; margin-bottom: 60px;">
            <p style="color: var(--accent-cyan); font-family: 'Orbitron', sans-serif; font-size: 0.85rem; letter-spacing: 4px; text-transform: uppercase; margin-bottom: 12px; font-weight: 700;">GUIDING PRINCIPLES</p>
            <h2 style="font-size: 2.6rem;">Vision <span class="cyan-text">&</span> Mission</h2>
        </div>
        <div style="display: flex; flex-wrap: wrap; gap: 30px;">
            <!-- Mission Card -->
            <div class="glass-panel fade-in-section" style="flex: 1; min-width: 300px; padding: 55px 40px; border-bottom: 5px solid var(--accent-cyan); background: rgba(255,255,255,0.95);">
                <div class="service-icon-wrapper" style="width: 90px; height: 90px; font-size: 40px; margin: 0 auto 25px; border-color: rgba(37,99,235,0.4);">
                    <i class="fa-solid fa-rocket" style="color: var(--accent-cyan);"></i>
                </div>
                <h3 style="font-size: 2rem; margin-bottom: 20px; text-align: center; color: var(--text-main);">Our <span class="cyan-text">Mission</span></h3>
                <p style="color: var(--text-muted); line-height: 1.9; font-size: 1.08rem; text-align: center; font-weight: 500;">
                    To consistently deliver exceptional digital products and unmatched IT services that fuel the aggressive growth of modern enterprises across the globe.
                </p>
            </div>
            <!-- Vision Card -->
            <div class="glass-panel fade-in-section" style="flex: 1; min-width: 300px; padding: 55px 40px; border-bottom: 5px solid var(--accent-purple); background: rgba(255,255,255,0.95);">
                <div class="service-icon-wrapper" style="width: 90px; height: 90px; font-size: 40px; margin: 0 auto 25px; border-color: rgba(192,38,211,0.4); box-shadow: 0 0 25px rgba(192,38,211,0.15) inset;">
                    <i class="fa-solid fa-eye" style="color: var(--accent-purple);"></i>
                </div>
                <h3 style="font-size: 2rem; margin-bottom: 20px; text-align: center; color: var(--text-main);">Our <span style="color: var(--accent-purple);">Vision</span></h3>
                <p style="color: var(--text-muted); line-height: 1.9; font-size: 1.08rem; text-align: center; font-weight: 500;">
                    To be recognized worldwide as the undisputed technical partner for businesses ready to scale, innovate, and dominate within their respective industries.
                </p>
            </div>
        </div>
    </div>
</section>

<!-- Journey Timeline Section -->
<section class="section-padding" style="background: linear-gradient(180deg, rgba(5,7,12,1) 0%, var(--primary-navy) 100%);">
    <div class="container">
        <div style="text-align: center; margin-bottom: 70px;">
            <p style="color: var(--accent-cyan); font-family: 'Orbitron', sans-serif; font-size: 0.85rem; letter-spacing: 4px; text-transform: uppercase; margin-bottom: 12px; font-weight: 700;">OUR JOURNEY</p>
            <h2 style="font-size: 2.6rem; color: #fff;">Milestones That <span class="cyan-text">Define Us</span></h2>
        </div>

        <!-- Timeline -->
        <div style="position: relative; max-width: 800px; margin: 0 auto;">
            <!-- Vertical Line -->
            <div style="position: absolute; left: 50%; top: 0; bottom: 0; width: 2px; background: linear-gradient(to bottom, var(--accent-cyan), var(--accent-purple)); transform: translateX(-50%); z-index: 0;"></div>

            <!-- Milestone 1 -->
            <div class="fade-in-section" style="display: flex; justify-content: flex-end; padding-right: calc(50% + 40px); margin-bottom: 60px; position: relative; z-index: 1;">
                <div class="glass-panel" style="padding: 25px 30px; max-width: 320px; background: rgba(255,255,255,0.07); border-color: rgba(37,99,235,0.3);">
                    <p style="color: var(--accent-cyan); font-family: 'Orbitron', sans-serif; font-size: 0.8rem; letter-spacing: 3px; margin-bottom: 8px; font-weight: 700;">2020</p>
                    <h4 style="color: #fff; font-size: 1.1rem; margin-bottom: 10px; letter-spacing: 1px;">Company Founded</h4>
                    <p style="color: rgba(255,255,255,0.6); font-size: 0.95rem; line-height: 1.7;">UKVK Softwork was established in Lucknow with a mission to deliver world-class IT solutions to businesses.</p>
                </div>
                <div style="position: absolute; right: calc(50% - 10px); top: 25px; width: 20px; height: 20px; background: var(--accent-cyan); border-radius: 50%; border: 3px solid #0b0f19; box-shadow: 0 0 15px var(--accent-cyan); z-index: 2;"></div>
            </div>

            <!-- Milestone 2 -->
            <div class="fade-in-section" style="display: flex; justify-content: flex-start; padding-left: calc(50% + 40px); margin-bottom: 60px; position: relative; z-index: 1;">
                <div class="glass-panel" style="padding: 25px 30px; max-width: 320px; background: rgba(255,255,255,0.07); border-color: rgba(192,38,211,0.3);">
                    <p style="color: var(--accent-purple); font-family: 'Orbitron', sans-serif; font-size: 0.8rem; letter-spacing: 3px; margin-bottom: 8px; font-weight: 700;">2021</p>
                    <h4 style="color: #fff; font-size: 1.1rem; margin-bottom: 10px; letter-spacing: 1px;">First Major Client</h4>
                    <p style="color: rgba(255,255,255,0.6); font-size: 0.95rem; line-height: 1.7;">Secured first enterprise-level project, delivering a full-stack web platform within record time.</p>
                </div>
                <div style="position: absolute; left: calc(50% - 10px); top: 25px; width: 20px; height: 20px; background: var(--accent-purple); border-radius: 50%; border: 3px solid #0b0f19; box-shadow: 0 0 15px var(--accent-purple); z-index: 2;"></div>
            </div>

            <!-- Milestone 3 -->
            <div class="fade-in-section" style="display: flex; justify-content: flex-end; padding-right: calc(50% + 40px); margin-bottom: 60px; position: relative; z-index: 1;">
                <div class="glass-panel" style="padding: 25px 30px; max-width: 320px; background: rgba(255,255,255,0.07); border-color: rgba(16,185,129,0.3);">
                    <p style="color: #10b981; font-family: 'Orbitron', sans-serif; font-size: 0.8rem; letter-spacing: 3px; margin-bottom: 8px; font-weight: 700;">2023</p>
                    <h4 style="color: #fff; font-size: 1.1rem; margin-bottom: 10px; letter-spacing: 1px;">AI & Cloud Expansion</h4>
                    <p style="color: rgba(255,255,255,0.6); font-size: 0.95rem; line-height: 1.7;">Launched AI-integrated solutions and cloud infrastructure services, expanding our technical capabilities.</p>
                </div>
                <div style="position: absolute; right: calc(50% - 10px); top: 25px; width: 20px; height: 20px; background: #10b981; border-radius: 50%; border: 3px solid #0b0f19; box-shadow: 0 0 15px #10b981; z-index: 2;"></div>
            </div>

            <!-- Milestone 4 -->
            <div class="fade-in-section" style="display: flex; justify-content: flex-start; padding-left: calc(50% + 40px); position: relative; z-index: 1;">
                <div class="glass-panel" style="padding: 25px 30px; max-width: 320px; background: rgba(255,255,255,0.07); border-color: rgba(234,179,8,0.3);">
                    <p style="color: #eab308; font-family: 'Orbitron', sans-serif; font-size: 0.8rem; letter-spacing: 3px; margin-bottom: 8px; font-weight: 700;">2025</p>
                    <h4 style="color: #fff; font-size: 1.1rem; margin-bottom: 10px; letter-spacing: 1px;">Incubation Center</h4>
                    <p style="color: rgba(255,255,255,0.6); font-size: 0.95rem; line-height: 1.7;">Moved to the Jaipuria Institute Incubation Center, establishing a premium workspace and mentorship ecosystem.</p>
                </div>
                <div style="position: absolute; left: calc(50% - 10px); top: 25px; width: 20px; height: 20px; background: #eab308; border-radius: 50%; border: 3px solid #0b0f19; box-shadow: 0 0 15px #eab308; z-index: 2;"></div>
            </div>
        </div>
    </div>
</section>

<!-- Team Section -->
<section class="section-padding" style="background: linear-gradient(135deg, rgba(255,255,255,0.8) 0%, rgba(37,99,235,0.04) 100%);">
    <div class="container" style="text-align: center;">
        <p style="color: var(--accent-cyan); font-family: 'Orbitron', sans-serif; font-size: 0.85rem; letter-spacing: 4px; text-transform: uppercase; margin-bottom: 12px; font-weight: 700;">THE TEAM</p>
        <h2 style="font-size: 2.6rem; margin-bottom: 12px;">Minds Behind <span class="cyan-text">UKVK</span></h2>
        <p style="color: var(--text-muted); margin-bottom: 60px; max-width: 550px; margin-left: auto; margin-right: auto; font-size: 1.05rem; font-weight: 500;">A passionate team of engineers, designers, and strategists — driven by purpose.</p>

        <div style="display: flex; flex-wrap: wrap; gap: 30px; justify-content: center;">
            <!-- Team Card 1 -->
            <div class="glass-panel fade-in-section" style="padding: 40px 30px; width: 240px; text-align: center; background: rgba(255,255,255,0.92); transition: transform 0.3s ease; cursor: pointer;">
                <div style="width: 90px; height: 90px; border-radius: 50%; margin: 0 auto 20px; background: linear-gradient(135deg, var(--accent-cyan), var(--accent-purple)); display: flex; align-items: center; justify-content: center; font-size: 2.2rem; color: #fff; box-shadow: 0 0 25px rgba(37,99,235,0.3);">
                    <i class="fa-solid fa-user-tie"></i>
                </div>
                <h4 style="font-size: 1.1rem; margin-bottom: 6px; letter-spacing: 1px;">Founder & CEO</h4>
                <p style="color: var(--accent-cyan); font-size: 0.85rem; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; font-family: 'Orbitron', sans-serif;">UKVK Leadership</p>
            </div>
            <!-- Team Card 2 -->
            <div class="glass-panel fade-in-section" style="padding: 40px 30px; width: 240px; text-align: center; background: rgba(255,255,255,0.92); transition: transform 0.3s ease; cursor: pointer;">
                <div style="width: 90px; height: 90px; border-radius: 50%; margin: 0 auto 20px; background: linear-gradient(135deg, #10b981, var(--accent-cyan)); display: flex; align-items: center; justify-content: center; font-size: 2.2rem; color: #fff; box-shadow: 0 0 25px rgba(16,185,129,0.3);">
                    <i class="fa-solid fa-code"></i>
                </div>
                <h4 style="font-size: 1.1rem; margin-bottom: 6px; letter-spacing: 1px;">Lead Developer</h4>
                <p style="color: #10b981; font-size: 0.85rem; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; font-family: 'Orbitron', sans-serif;">Engineering</p>
            </div>
            <!-- Team Card 3 -->
            <div class="glass-panel fade-in-section" style="padding: 40px 30px; width: 240px; text-align: center; background: rgba(255,255,255,0.92); transition: transform 0.3s ease; cursor: pointer;">
                <div style="width: 90px; height: 90px; border-radius: 50%; margin: 0 auto 20px; background: linear-gradient(135deg, var(--accent-purple), #ec4899); display: flex; align-items: center; justify-content: center; font-size: 2.2rem; color: #fff; box-shadow: 0 0 25px rgba(192,38,211,0.3);">
                    <i class="fa-solid fa-palette"></i>
                </div>
                <h4 style="font-size: 1.1rem; margin-bottom: 6px; letter-spacing: 1px;">UI/UX Designer</h4>
                <p style="color: var(--accent-purple); font-size: 0.85rem; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; font-family: 'Orbitron', sans-serif;">Design</p>
            </div>
            <!-- Team Card 4 -->
            <div class="glass-panel fade-in-section" style="padding: 40px 30px; width: 240px; text-align: center; background: rgba(255,255,255,0.92); transition: transform 0.3s ease; cursor: pointer;">
                <div style="width: 90px; height: 90px; border-radius: 50%; margin: 0 auto 20px; background: linear-gradient(135deg, #eab308, #f97316); display: flex; align-items: center; justify-content: center; font-size: 2.2rem; color: #fff; box-shadow: 0 0 25px rgba(234,179,8,0.3);">
                    <i class="fa-solid fa-chart-line"></i>
                </div>
                <h4 style="font-size: 1.1rem; margin-bottom: 6px; letter-spacing: 1px;">Business Analyst</h4>
                <p style="color: #eab308; font-size: 0.85rem; font-weight: 700; letter-spacing: 2px; text-transform: uppercase; font-family: 'Orbitron', sans-serif;">Strategy</p>
            </div>
        </div>
    </div>
</section>

<!-- CTA Section -->
<section style="padding: 100px 20px; text-align: center; background: linear-gradient(180deg, rgba(5,7,12,0.95) 0%, var(--primary-navy) 100%);">
    <div class="container">
        <div class="glass-panel" style="padding: 70px 40px; max-width: 800px; margin: 0 auto; background: rgba(255,255,255,0.05); border-color: rgba(37,99,235,0.2);">
            <p style="color: var(--accent-cyan); font-family: 'Orbitron', sans-serif; font-size: 0.85rem; letter-spacing: 4px; text-transform: uppercase; margin-bottom: 15px; font-weight: 700;">LET'S BUILD TOGETHER</p>
            <h2 style="font-size: 2.5rem; color: #fff; margin-bottom: 20px;">Ready to Elevate Your <span class="cyan-text">Business?</span></h2>
            <p style="color: rgba(255,255,255,0.65); font-size: 1.1rem; margin-bottom: 45px; max-width: 500px; margin-left: auto; margin-right: auto; line-height: 1.7; text-transform: none; letter-spacing: 0.3px;">
                Partner with UKVK and experience what cutting-edge technology and dedicated expertise can do for your brand.
            </p>
            <div style="display: flex; gap: 20px; justify-content: center; flex-wrap: wrap;">
                <a href="/Home/Contact" class="btn-cyan btn-solid" style="padding: 14px 35px;">Get In Touch</a>
                <a href="/Home/Services" class="btn-cyan" style="padding: 14px 35px; color: #fff; border-color: rgba(255,255,255,0.3);">Our Services</a>
            </div>
        </div>
    </div>
</section>
  `;

  return <div dangerouslySetInnerHTML={{ __html: htmlContent }} />;
}
