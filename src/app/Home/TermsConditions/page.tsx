export const metadata = {
  title: 'Terms & Conditions - UKVK',
};

export default function TermsConditions() {
  const htmlContent = `
<!-- Hero Section -->
<section class="hero-section" style="height: 40vh; min-height: 300px; display: flex; align-items: center; justify-content: center; text-align: center; position: relative;">
    <div class="hero-bg" style="background-image: url('https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2070&auto=format&fit=crop'); filter: contrast(110%) brightness(85%);"></div>
    <div class="hero-overlay"></div>
    <div class="container hero-content fade-in-section is-visible" style="z-index: 2;">
        <h1 class="hero-title" style="font-size: 3.2rem;">Terms & <span class="cyan-text">Conditions</span></h1>
        <p style="color: rgba(255,255,255,0.8); max-width: 600px; margin: 0 auto; line-height: 1.6; font-weight: 500;">
            The legal agreements between you and UKVK Softwork.
        </p>
    </div>
</section>

<!-- Content Section -->
<section class="section-padding" style="background: #fff; padding-top: 60px;">
    <div class="container" style="max-width: 900px;">
        <div class="glass-panel" style="padding: 50px; background: rgba(255,255,255,0.9); border: 1px solid rgba(0,0,0,0.05); box-shadow: 0 10px 30px rgba(0,0,0,0.02);">
            
            <h2 style="font-size: 2rem; margin-bottom: 20px;">1. Acceptance of <span class="cyan-text">Terms</span></h2>
            <p style="color: var(--text-muted); line-height: 1.8; margin-bottom: 30px; font-weight: 500;">
                By using the UKVK website or any of our software services, you agree to these Terms. If you do not agree to these terms, please refrain from using our services.
            </p>

            <h2 style="font-size: 2rem; margin-bottom: 20px;">2. Intellectual <span class="cyan-text">Property</span></h2>
            <p style="color: var(--text-muted); line-height: 1.8; margin-bottom: 30px; font-weight: 500;">
                All technology, designs, custom software products, and brand assets created by UKVK are the exclusive property of UKVK Softwork unless otherwise specified in an enterprise service agreement.
            </p>

            <h2 style="font-size: 2rem; margin-bottom: 20px;">3. Service <span class="cyan-text">Delivery</span></h2>
            <p style="color: var(--text-muted); line-height: 1.8; margin-bottom: 30px; font-weight: 500;">
                UKVK specializes in custom high-performance solutions. The timelines, costs, and deliverables for each project will be outlined in a specific Statement of Work (SOW).
            </p>

            <h2 style="font-size: 2rem; margin-bottom: 20px;">4. Limitation of <span class="cyan-text">Liability</span></h2>
            <p style="color: var(--text-muted); line-height: 1.8; margin-bottom: 30px; font-weight: 500;">
                While we deliver world-class products, UKVK is not liable for any indirect or consequential losses resulting from the use of our software or services.
            </p>

            <h2 style="font-size: 2rem; margin-bottom: 20px;">5. Governing <span class="cyan-text">Law</span></h2>
            <p style="color: var(--text-muted); line-height: 1.8; font-weight: 500;">
                These terms are governed by the laws of Lucknow, Uttar Pradesh, India. Any disputes will be subject to the exclusive jurisdiction of the state courts in Lucknow.
            </p>

        </div>
    </div>
</section>
  `;

  return <div dangerouslySetInnerHTML={{ __html: htmlContent }} />;
}
