export const metadata = {
  title: 'Premium IT Services - UKVK',
};

export default function Services() {
  const htmlContent = `
<!-- Services Hero Section -->
<section class="hero-section" style="height: 60vh; min-height: 400px; display: flex; align-items: center; justify-content: center; text-align: center; position: relative;">
    <div class="hero-bg" style="background-image: url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop'); filter: contrast(120%) brightness(110%);"></div>
    <div class="hero-overlay"></div>
    
    <!-- 3D WebGL Background Container isolated to Header/Hero Section ONLY -->
    <div id="canvas-container" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: 0; pointer-events: none;"></div>

    <div class="container hero-content fade-in-section is-visible" style="margin-top: 0; z-index: 2;">
        <h1 class="hero-title" style="font-size: 3.8rem;">Our <span class="cyan-text cyan-glow">Premium Services</span></h1>
        <p class="hero-subtitle mb-4" style="color: rgba(0,0,0,0.7); max-width: 750px; margin: 0 auto 30px; line-height: 1.6; text-transform: none; letter-spacing: 1px; font-weight: 600; font-size: 1.2rem;">
            We don't just build software, we build businesses. End-to-end digital transformation for modern enterprises.
        </p>
    </div>
</section>

<!-- Detailed Service Sections -->
<section class="section-padding" style="background: linear-gradient(135deg, rgba(255,255,255,0.6) 0%, rgba(37,99,235,0.05) 100%); border-top: 1px solid rgba(0,0,0,0.05);">
    <div class="container">
        <!-- Service 1 -->
        <div class="glass-panel" style="margin-bottom: 50px; padding: 50px; display: flex; flex-wrap: wrap; gap: 40px; align-items: center; background: rgba(255,255,255,0.9); box-shadow: 0 15px 40px rgba(0,0,0,0.05); border-left: 5px solid var(--accent-cyan); transition: transform 0.4s ease;">
            <div style="flex: 1; min-width: 300px;">
                <div class="service-icon-wrapper" style="width: 80px; height: 80px; font-size: 35px; margin-bottom: 20px; box-shadow: 0 0 20px rgba(0,245,255,0.1) inset;">
                    <i class="fa-solid fa-code" style="color: var(--accent-cyan);"></i>
                </div>
                <h2 style="font-size: 2.2rem; margin-bottom: 15px; color: var(--text-main); font-weight: 900;">Custom Software &amp; <span class="cyan-text">App Dev</span></h2>
                <p style="color: var(--text-muted); font-size: 1.1rem; margin-bottom: 20px; font-weight: 600; line-height: 1.6;">From scalable mobile applications (iOS/Android) to robust enterprise resource planning (ERP) systems, we architect software that solves complex business problems efficiently.</p>
                <div class="hero-tags" style="margin-bottom: 0;">
                    <span class="tech-tag" style="padding: 5px 12px; font-size: 0.8rem; background: rgba(0,0,0,0.05); color: #000; border: 1px solid rgba(0,0,0,0.1);">React Native</span>
                    <span class="tech-tag" style="padding: 5px 12px; font-size: 0.8rem; background: rgba(0,0,0,0.05); color: #000; border: 1px solid rgba(0,0,0,0.1);">Flutter</span>
                    <span class="tech-tag" style="padding: 5px 12px; font-size: 0.8rem; background: rgba(0,0,0,0.05); color: #000; border: 1px solid rgba(0,0,0,0.1);">.NET Core</span>
                </div>
            </div>
            <div style="flex: 1; min-width: 300px; text-align: center;">
                <div style="width: 100%; height: 280px; border-radius: 12px; background: url('https://images.unsplash.com/photo-1605379399642-870262d3d051?q=80&w=1000&auto=format&fit=crop') center/cover; box-shadow: 0 10px 30px rgba(0,0,0,0.15);"></div>
            </div>
        </div>

        <!-- Service 2 -->
        <div class="glass-panel" style="margin-bottom: 50px; padding: 50px; display: flex; flex-wrap: wrap-reverse; gap: 40px; align-items: center; background: rgba(255,255,255,0.9); box-shadow: 0 15px 40px rgba(0,0,0,0.05); border-left: 5px solid var(--accent-purple); transition: transform 0.4s ease;">
            <div style="flex: 1; min-width: 300px; text-align: center;">
                <div style="width: 100%; height: 280px; border-radius: 12px; background: url('https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1000&auto=format&fit=crop') center/cover; box-shadow: 0 10px 30px rgba(0,0,0,0.15);"></div>
            </div>
            <div style="flex: 1; min-width: 300px;">
                <div class="service-icon-wrapper" style="width: 80px; height: 80px; font-size: 35px; margin-bottom: 20px; border-color: rgba(192,38,211,0.5); box-shadow: 0 0 20px rgba(192,38,211,0.1) inset;">
                    <i class="fa-solid fa-globe" style="color: var(--accent-purple);"></i>
                </div>
                <h2 style="font-size: 2.2rem; margin-bottom: 15px; color: var(--text-main); font-weight: 900;">Advanced <span class="cyan-text" style="color: var(--accent-purple);">Web Development</span></h2>
                <p style="color: var(--text-muted); font-size: 1.1rem; margin-bottom: 20px; font-weight: 600; line-height: 1.6;">We craft cutting-edge E-commerce platforms, dynamic corporate websites, and secure web portals ensuring lightning-fast performance and seamless user experience.</p>
                <div class="hero-tags" style="margin-bottom: 0;">
                    <span class="tech-tag" style="padding: 5px 12px; font-size: 0.8rem; background: rgba(0,0,0,0.05); color: #000; border: 1px solid rgba(0,0,0,0.1);">React.js</span>
                    <span class="tech-tag" style="padding: 5px 12px; font-size: 0.8rem; background: rgba(0,0,0,0.05); color: #000; border: 1px solid rgba(0,0,0,0.1);">ASP.NET MVC</span>
                    <span class="tech-tag" style="padding: 5px 12px; font-size: 0.8rem; background: rgba(0,0,0,0.05); color: #000; border: 1px solid rgba(0,0,0,0.1);">PHP / Laravel</span>
                </div>
            </div>
        </div>

        <!-- Service 3 -->
        <div class="glass-panel" style="margin-bottom: 50px; padding: 50px; display: flex; flex-wrap: wrap; gap: 40px; align-items: center; background: rgba(255,255,255,0.9); box-shadow: 0 15px 40px rgba(0,0,0,0.05); border-left: 5px solid #16a34a; transition: transform 0.4s ease;">
            <div style="flex: 1; min-width: 300px;">
                <div class="service-icon-wrapper" style="width: 80px; height: 80px; font-size: 35px; margin-bottom: 20px; border-color: rgba(22,163,74,0.5); box-shadow: 0 0 20px rgba(22,163,74,0.1) inset;">
                    <i class="fa-solid fa-robot" style="color: #16a34a;"></i>
                </div>
                <h2 style="font-size: 2.2rem; margin-bottom: 15px; color: var(--text-main); font-weight: 900;">AI Agents &amp; <span class="cyan-text" style="color: #16a34a;">Automation</span></h2>
                <p style="color: var(--text-muted); font-size: 1.1rem; margin-bottom: 20px; font-weight: 600; line-height: 1.6;">Integrate intelligent chatbots, machine learning predictive models, and workflow automations to reduce human effort and scale business operations 10x faster.</p>
                <div class="hero-tags" style="margin-bottom: 0;">
                    <span class="tech-tag" style="padding: 5px 12px; font-size: 0.8rem; background: rgba(0,0,0,0.05); color: #000; border: 1px solid rgba(0,0,0,0.1);">Python</span>
                    <span class="tech-tag" style="padding: 5px 12px; font-size: 0.8rem; background: rgba(0,0,0,0.05); color: #000; border: 1px solid rgba(0,0,0,0.1);">TensorFlow</span>
                    <span class="tech-tag" style="padding: 5px 12px; font-size: 0.8rem; background: rgba(0,0,0,0.05); color: #000; border: 1px solid rgba(0,0,0,0.1);">OpenAI API</span>
                </div>
            </div>
            <div style="flex: 1; min-width: 300px; text-align: center;">
                <div style="width: 100%; height: 280px; border-radius: 12px; background: url('https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1000&auto=format&fit=crop') center/cover; box-shadow: 0 10px 30px rgba(0,0,0,0.15);"></div>
            </div>
        </div>

        <!-- Service 4 -->
        <div class="glass-panel" style="padding: 50px; display: flex; flex-wrap: wrap-reverse; gap: 40px; align-items: center; background: rgba(255,255,255,0.9); box-shadow: 0 15px 40px rgba(0,0,0,0.05); border-left: 5px solid #ea580c; transition: transform 0.4s ease;">
            <div style="flex: 1; min-width: 300px; text-align: center;">
                <div style="width: 100%; height: 280px; border-radius: 12px; background: url('https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop') center/cover; box-shadow: 0 10px 30px rgba(0,0,0,0.15);"></div>
            </div>
            <div style="flex: 1; min-width: 300px;">
                <div class="service-icon-wrapper" style="width: 80px; height: 80px; font-size: 35px; margin-bottom: 20px; border-color: rgba(234,88,12,0.5); box-shadow: 0 0 20px rgba(234,88,12,0.1) inset;">
                    <i class="fa-solid fa-chart-line" style="color: #ea580c;"></i>
                </div>
                <h2 style="font-size: 2.2rem; margin-bottom: 15px; color: var(--text-main); font-weight: 900;">Digital Marketing &amp; <span class="cyan-text" style="color: #ea580c;">SEO</span></h2>
                <p style="color: var(--text-muted); font-size: 1.1rem; margin-bottom: 20px; font-weight: 600; line-height: 1.6;">Dominate Google rankings. We deploy data-driven SEO techniques and high-converting paid ad campaigns (Google/Facebook Ads) to explode your digital presence.</p>
                <div class="hero-tags" style="margin-bottom: 0;">
                    <span class="tech-tag" style="padding: 5px 12px; font-size: 0.8rem; background: rgba(0,0,0,0.05); color: #000; border: 1px solid rgba(0,0,0,0.1);">Technical SEO</span>
                    <span class="tech-tag" style="padding: 5px 12px; font-size: 0.8rem; background: rgba(0,0,0,0.05); color: #000; border: 1px solid rgba(0,0,0,0.1);">Google Ads</span>
                    <span class="tech-tag" style="padding: 5px 12px; font-size: 0.8rem; background: rgba(0,0,0,0.05); color: #000; border: 1px solid rgba(0,0,0,0.1);">Social Media</span>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Tech Stack Grid Section -->
<section class="section-padding" style="background: linear-gradient(180deg, rgba(255,255,255,0.2) 0%, rgba(37,99,235,0.05) 100%); border-top: 1px solid rgba(0,0,0,0.05);">
    <div class="container text-center" style="text-align: center;">
        <h2 style="font-size: 2.8rem; margin-bottom: 10px; color: var(--text-main); font-weight: 900;">Our Premium <span class="cyan-text">Tech Stack</span></h2>
        <p style="color: var(--text-muted); margin-bottom: 50px; font-weight: 600; font-size: 1.1rem;">We leverage only the best and latest technologies to power your solutions.</p>
        
        <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 30px;">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" alt="Python" style="width: 70px; height: 70px; filter: drop-shadow(0 0 10px rgba(234,88,12,0.3)); transition: transform 0.3s; cursor: pointer;" onmouseover="this.style.transform='scale(1.2)'" onmouseout="this.style.transform='scale(1)'">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/csharp/csharp-original.svg" alt="C#" style="width: 70px; height: 70px; filter: drop-shadow(0 0 10px rgba(104,33,122,0.3)); transition: transform 0.3s; cursor: pointer;" onmouseover="this.style.transform='scale(1.2)'" onmouseout="this.style.transform='scale(1)'">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" alt="Java" style="width: 70px; height: 70px; filter: drop-shadow(0 0 10px rgba(225,29,72,0.3)); transition: transform 0.3s; cursor: pointer;" onmouseover="this.style.transform='scale(1.2)'" onmouseout="this.style.transform='scale(1)'">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg" alt="PHP" style="width: 70px; height: 70px; filter: drop-shadow(0 0 10px rgba(79,70,229,0.3)); transition: transform 0.3s; cursor: pointer;" onmouseover="this.style.transform='scale(1.2)'" onmouseout="this.style.transform='scale(1)'">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" alt="React" style="width: 70px; height: 70px; filter: drop-shadow(0 0 10px rgba(2,132,199,0.3)); transition: transform 0.3s; cursor: pointer;" onmouseover="this.style.transform='scale(1.2)'" onmouseout="this.style.transform='scale(1)'">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" alt="AWS" style="width: 70px; height: 70px; filter: drop-shadow(0 0 10px rgba(255,153,0,0.3)); transition: transform 0.3s; cursor: pointer; background: #fff; border-radius: 8px; padding: 5px;" onmouseover="this.style.transform='scale(1.2)'" onmouseout="this.style.transform='scale(1)'">
            <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original-wordmark.svg" alt="MySQL" style="width: 70px; height: 70px; filter: drop-shadow(0 0 10px rgba(0,117,143,0.3)); transition: transform 0.3s; cursor: pointer; background: #fff; border-radius: 8px; padding: 5px;" onmouseover="this.style.transform='scale(1.2)'" onmouseout="this.style.transform='scale(1)'">
        </div>
    </div>
</section>

<!-- How We Work Process Timeline -->
<section class="section-padding" style="background: linear-gradient(135deg, rgba(255,255,255,0.6) 0%, rgba(37,99,235,0.05) 100%); border-top: 1px solid rgba(0,0,0,0.05);">
    <div class="container text-center" style="text-align: center;">
        <h2 style="font-size: 2.8rem; margin-bottom: 50px; color: var(--text-main); font-weight: 900;">How We <span class="cyan-text">Operate</span></h2>
        
        <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 20px;">
            <!-- Step 1 -->
            <div class="glass-panel" style="flex: 1; min-width: 220px; padding: 30px; border-top: 4px solid var(--accent-cyan); background: rgba(255,255,255,0.9); box-shadow: 0 15px 40px rgba(0,0,0,0.05);">
                <div style="font-family: 'Orbitron'; font-size: 3.5rem; color: rgba(37, 99, 235, 0.15); font-weight: 900; margin-bottom: -20px; text-align: left;">01</div>
                <h3 style="font-size: 1.5rem; margin-bottom: 15px; text-align: left; color: var(--text-main); font-weight: 800;">Consultation</h3>
                <p style="color: var(--text-muted); font-size: 0.95rem; text-align: left; font-weight: 600;">Understanding your core business requirements and mapping the technical strategy.</p>
            </div>
            <!-- Step 2 -->
            <div class="glass-panel" style="flex: 1; min-width: 220px; padding: 30px; border-top: 4px solid var(--accent-purple); background: rgba(255,255,255,0.9); box-shadow: 0 15px 40px rgba(0,0,0,0.05);">
                <div style="font-family: 'Orbitron'; font-size: 3.5rem; color: rgba(192, 38, 211, 0.15); font-weight: 900; margin-bottom: -20px; text-align: left;">02</div>
                <h3 style="font-size: 1.5rem; margin-bottom: 15px; text-align: left; color: var(--text-main); font-weight: 800;">Prototyping</h3>
                <p style="color: var(--text-muted); font-size: 0.95rem; text-align: left; font-weight: 600;">Creating UX/UI designs and system architecture blueprints for your approval.</p>
            </div>
            <!-- Step 3 -->
            <div class="glass-panel" style="flex: 1; min-width: 220px; padding: 30px; border-top: 4px solid var(--accent-cyan); background: rgba(255,255,255,0.9); box-shadow: 0 15px 40px rgba(0,0,0,0.05);">
                <div style="font-family: 'Orbitron'; font-size: 3.5rem; color: rgba(37, 99, 235, 0.15); font-weight: 900; margin-bottom: -20px; text-align: left;">03</div>
                <h3 style="font-size: 1.5rem; margin-bottom: 15px; text-align: left; color: var(--text-main); font-weight: 800;">Development</h3>
                <p style="color: var(--text-muted); font-size: 0.95rem; text-align: left; font-weight: 600;">Executing clean, scalable, and secure code sprints utilizing agile methodologies.</p>
            </div>
            <!-- Step 4 -->
            <div class="glass-panel" style="flex: 1; min-width: 220px; padding: 30px; border-top: 4px solid #16a34a; background: rgba(255,255,255,0.9); box-shadow: 0 15px 40px rgba(0,0,0,0.05);">
                <div style="font-family: 'Orbitron'; font-size: 3.5rem; color: rgba(22, 163, 74, 0.15); font-weight: 900; margin-bottom: -20px; text-align: left;">04</div>
                <h3 style="font-size: 1.5rem; margin-bottom: 15px; text-align: left; color: var(--text-main); font-weight: 800;">Deployment</h3>
                <p style="color: var(--text-muted); font-size: 0.95rem; text-align: left; font-weight: 600;">Launching your product successfully onto live servers with post-launch support.</p>
            </div>
        </div>
    </div>
</section>

<!-- Stats & Trust -->
<section style="border-top: 1px solid rgba(0,0,0,0.05); padding: 50px 0; background: rgba(255,255,255,0.6);">
    <div class="container">
        <div class="stats-container" style="padding: 20px 0; border: none; background: transparent; box-shadow: none;">
            <div class="stat-box">
                <div class="stat-number" style="color: var(--accent-cyan);">50+</div>
                <div class="stat-label" style="color: var(--text-main); font-weight: 700; font-size: 1.1rem;">Enterprise Projects</div>
            </div>
            <div class="stat-box">
                <div class="stat-number" style="color: var(--accent-purple);">99%</div>
                <div class="stat-label" style="color: var(--text-main); font-weight: 700; font-size: 1.1rem;">Client Retention</div>
            </div>
            <div class="stat-box">
                <div class="stat-number" style="color: #16a34a;">24/7</div>
                <div class="stat-label" style="color: var(--text-main); font-weight: 700; font-size: 1.1rem;">Technical Support</div>
            </div>
        </div>
    </div>
</section>

<!-- Final CTA -->
<section class="cta-section" style="max-width: 800px; margin: 80px auto; text-align: center; padding: 0 20px;">
    <h2 style="font-size: 2.8rem; margin-bottom: 20px; color: var(--text-main); font-weight: 900;">Ready to dominate the digital landscape?</h2>
    <p style="color: var(--text-muted); font-size: 1.15rem; margin-bottom: 40px; font-weight: 600;">Stop waiting and start scaling. Let's discuss your next breakthrough project today.</p>
    <div style="display: flex; gap: 20px; justify-content: center; flex-wrap: wrap;">
        <a href="https://wa.me/919219022591" class="btn-cyan btn-solid text-decoration-none" style="display: inline-flex; align-items: center; gap: 10px; font-weight: 700;">
            <i class="fa-brands fa-whatsapp" style="font-size: 1.3rem;"></i> Chat with Experts
        </a>
        <a href="/Home/Contact" class="btn-cyan text-decoration-none" style="font-weight: 700;">Request Proposal</a>
    </div>
</section>
  `;

  return <div dangerouslySetInnerHTML={{ __html: htmlContent }} />;
}
