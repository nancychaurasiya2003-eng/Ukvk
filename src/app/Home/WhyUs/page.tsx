export const metadata = {
  title: 'Why Choose UKVK',
};

export default function WhyUs() {
  const htmlContent = `
<!-- Hero Section -->
<section class="hero-section" style="height: 50vh; min-height: 400px; display: flex; align-items: center; justify-content: center; text-align: center; position: relative;">
    <div class="hero-bg" style="background-image: url('https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2070&auto=format&fit=crop'); filter: contrast(120%) brightness(110%);"></div>
    <div class="hero-overlay"></div>
    <div id="canvas-container" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: 0; pointer-events: none;"></div>

    <div class="container hero-content fade-in-section is-visible" style="margin-top: 0; z-index: 2;">
        <h1 class="hero-title" style="font-size: 3.8rem;">Why Choose <span class="cyan-text cyan-glow">UKVK?</span></h1>
        <p class="hero-subtitle mb-4" style="color: rgba(0,0,0,0.7); max-width: 750px; margin: 0 auto 30px; line-height: 1.6; text-transform: none; letter-spacing: 1px; font-weight: 600; font-size: 1.2rem;">
            We empower forward-thinking brands with elite, custom-tailored digital solutions that dominate markets.
        </p>
    </div>
</section>

<!-- Mission & Vision -->
<section class="section-padding" style="background: linear-gradient(135deg, rgba(255,255,255,0.6) 0%, rgba(37,99,235,0.05) 100%); border-top: 1px solid rgba(0,0,0,0.05);">
    <div class="container">
        <div style="display: flex; flex-wrap: wrap; gap: 40px;">
            <!-- Mission Card -->
            <div class="glass-panel" style="flex: 1; min-width: 300px; padding: 60px 40px; text-align: center; border-bottom: 5px solid var(--accent-cyan); background: rgba(255,255,255,0.9); box-shadow: 0 15px 40px rgba(0,0,0,0.05); transition: transform 0.4s ease;">
                <div class="service-icon-wrapper" style="width: 100px; height: 100px; font-size: 45px; margin: 0 auto 25px; box-shadow: 0 0 25px rgba(0,245,255,0.2) inset; border-color: rgba(0,245,255,0.5);">
                    <i class="fa-solid fa-rocket" style="color: var(--accent-cyan);"></i>
                </div>
                <h3 style="font-size: 2.2rem; margin-bottom: 20px; color: var(--text-main); font-weight: 900; letter-spacing: 1px;">Our <span class="cyan-text">Mission</span></h3>
                <p style="color: var(--text-muted); line-height: 1.8; font-size: 1.15rem; font-weight: 600;">To consistently deliver exceptional digital products and unmatched IT services that fuel the aggressive growth of modern enterprises across the globe.</p>
            </div>
            
            <!-- Vision Card -->
            <div class="glass-panel" style="flex: 1; min-width: 300px; padding: 60px 40px; text-align: center; border-bottom: 5px solid var(--accent-purple); background: rgba(255,255,255,0.9); box-shadow: 0 15px 40px rgba(0,0,0,0.05); transition: transform 0.4s ease;">
                <div class="service-icon-wrapper" style="width: 100px; height: 100px; font-size: 45px; margin: 0 auto 25px; border-color: rgba(192,38,211,0.5); box-shadow: 0 0 25px rgba(192,38,211,0.2) inset;">
                    <i class="fa-solid fa-eye" style="color: var(--accent-purple);"></i>
                </div>
                <h3 style="font-size: 2.2rem; margin-bottom: 20px; color: var(--text-main); font-weight: 900; letter-spacing: 1px;">Our <span style="color: var(--accent-purple);">Vision</span></h3>
                <p style="color: var(--text-muted); line-height: 1.8; font-size: 1.15rem; font-weight: 600;">To be recognized worldwide as the undisputed technical partner for businesses ready to scale, innovate, and dominate within their respective industries.</p>
            </div>
        </div>
    </div>
</section>

<!-- The UKVK Advantage Grid -->
<section class="section-padding" style="background: linear-gradient(180deg, var(--primary-navy) 0%, rgba(5,7,12,1) 100%);">
    <div class="container text-center">
        <h2 style="font-size: 2.8rem; margin-bottom: 10px;">The UKVK <span class="cyan-text">Advantage</span></h2>
        <p style="color: rgba(255,255,255,0.6); margin-bottom: 60px; max-width: 600px; margin-left: auto; margin-right: auto; font-size: 1.1rem;">What truly separates us from conventional development agencies.</p>
        
        <div class="features-grid">
            <div class="feature-item glass-panel" style="padding: 30px;">
                <i class="icon fa-solid fa-laptop-code" style="font-size: 2.5rem; margin-bottom: 15px; display: block; text-align: left;"></i>
                <div style="text-align: left;">
                    <h4 style="font-size: 1.4rem; margin-bottom: 10px; color: #fff;">Top 1% Expert Talent</h4>
                    <p style="color: rgba(255,255,255,0.6); font-size: 1rem; line-height: 1.6;">Our in-house engineers comprise elite technical talent mastering rigorous frameworks.</p>
                </div>
            </div>
            <div class="feature-item glass-panel" style="padding: 30px;">
                <i class="icon fa-solid fa-bolt" style="font-size: 2.5rem; margin-bottom: 15px; display: block; text-align: left; color: #eab308;"></i>
                <div style="text-align: left;">
                    <h4 style="font-size: 1.4rem; margin-bottom: 10px; color: #fff;">Lightning Fast Delivery</h4>
                    <p style="color: rgba(255,255,255,0.6); font-size: 1rem; line-height: 1.6;">We utilize strict agile methodologies ensuring rapid deployment without sacrificing precision.</p>
                </div>
            </div>
            <div class="feature-item glass-panel" style="padding: 30px;">
                <i class="icon fa-solid fa-headset" style="font-size: 2.5rem; margin-bottom: 15px; display: block; text-align: left; color: #ec4899;"></i>
                <div style="text-align: left;">
                    <h4 style="font-size: 1.4rem; margin-bottom: 10px; color: #fff;">24/7 Premium Support</h4>
                    <p style="color: rgba(255,255,255,0.6); font-size: 1rem; line-height: 1.6;">System downtime costs money. That’s why our dedicated support team operates round-the-clock.</p>
                </div>
            </div>
            <div class="feature-item glass-panel" style="padding: 30px;">
                <i class="icon fa-solid fa-shield-halved" style="font-size: 2.5rem; margin-bottom: 15px; display: block; text-align: left; color: #10b981;"></i>
                <div style="text-align: left;">
                    <h4 style="font-size: 1.4rem; margin-bottom: 10px; color: #fff;">100% Data Security</h4>
                    <p style="color: rgba(255,255,255,0.6); font-size: 1rem; line-height: 1.6;">Enterprise-grade security paradigms, strict NDAs, and absolute operational transparency.</p>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- Final CTA -->
<section class="cta-section" style="max-width: 800px; margin: 80px auto; text-align: center; padding: 0 20px;">
    <h2 style="font-size: 2.5rem; margin-bottom: 20px;">Experience the UKVK Difference</h2>
    <p style="color: rgba(255,255,255,0.7); font-size: 1.1rem; margin-bottom: 40px;">Ready to elevate your tech stack? Get in touch and experience true digital dominance.</p>
    <a href="/Home/Contact" class="btn-cyan btn-solid text-decoration-none">Contact Us Now</a>
</section>
  `;

  return <div dangerouslySetInnerHTML={{ __html: htmlContent }} />;
}
