export const metadata = {
  title: 'Privacy Policy - UKVK',
};

export default function PrivacyPolicy() {
  const htmlContent = `
<!-- Hero Section -->
<section class="hero-section" style="height: 40vh; min-height: 300px; display: flex; align-items: center; justify-content: center; text-align: center; position: relative;">
    <div class="hero-bg" style="background-image: url('https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=2070&auto=format&fit=crop'); filter: contrast(110%) brightness(80%);"></div>
    <div class="hero-overlay"></div>
    <div class="container hero-content fade-in-section is-visible" style="z-index: 2;">
        <h1 class="hero-title" style="font-size: 3.2rem;">Privacy <span class="cyan-text">Policy</span></h1>
        <p style="color: rgba(255,255,255,0.8); max-width: 600px; margin: 0 auto; line-height: 1.6; font-weight: 500;">
            How we protect and manage your data at UKVK Softwork.
        </p>
    </div>
</section>

<!-- Content Section -->
<section class="section-padding" style="background: #fff; padding-top: 60px;">
    <div class="container" style="max-width: 900px;">
        <div class="glass-panel" style="padding: 50px; background: rgba(255,255,255,0.9); border: 1px solid rgba(0,0,0,0.05); box-shadow: 0 10px 30px rgba(0,0,0,0.02);">
            <h2 style="font-size: 2rem; margin-bottom: 20px;">1. Information <span class="cyan-text">We Collect</span></h2>
            <p style="color: var(--text-muted); line-height: 1.8; margin-bottom: 30px; font-weight: 500;">
                We collect information that you provide directly to us through our contact forms and WhatsApp integration. This includes your name, email address, mobile number, and the specific service interests you share with us.
            </p>

            <h2 style="font-size: 2rem; margin-bottom: 20px;">2. How We Use <span class="cyan-text">Your Data</span></h2>
            <p style="color: var(--text-muted); line-height: 1.8; margin-bottom: 30px; font-weight: 500;">
                Your information is used solely to respond to your inquiries, provide technical support, and deliver our premium IT services. We do not sell or share your personal data with third-party marketing agencies.
            </p>

            <h2 style="font-size: 2rem; margin-bottom: 20px;">3. Data <span class="cyan-text">Security</span></h2>
            <p style="color: var(--text-muted); line-height: 1.8; margin-bottom: 30px; font-weight: 500;">
                At UKVK, we implement high-level security protocols. Our integration with WhatsApp uses end-to-end encryption to ensure your direct messages reach our team securely.
            </p>

            <h2 style="font-size: 2rem; margin-bottom: 20px;">4. Cookies <span class="cyan-text">& Analytics</span></h2>
            <p style="color: var(--text-muted); line-height: 1.8; margin-bottom: 30px; font-weight: 500;">
                We use basic session cookies and anonymous analytics to improve your browsing experience and understand how our visitors interact with our service offerings.
            </p>

            <h2 style="font-size: 2rem; margin-bottom: 20px;">5. Contact <span class="cyan-text">Us</span></h2>
            <p style="color: var(--text-muted); line-height: 1.8; font-weight: 500;">
                If you have any questions regarding this Privacy Policy, please reach out to us at <strong>ukvkbwa@gmail.com</strong>.
            </p>
        </div>
    </div>
</section>
  `;

  return <div dangerouslySetInnerHTML={{ __html: htmlContent }} />;
}
