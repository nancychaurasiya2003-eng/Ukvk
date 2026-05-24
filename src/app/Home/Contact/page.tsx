'use client';

import { useEffect, useState } from 'react';

export default function Contact() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const form = document.getElementById('contactFormWhatsApp');
    
    if (form) {
      form.addEventListener('submit', async function(e) {
          e.preventDefault();
          const name = (document.getElementById('wa-name') as HTMLInputElement).value;
          const email = (document.getElementById('wa-email') as HTMLInputElement).value;
          const phone = (document.getElementById('wa-phone') as HTMLInputElement).value;
          const service = (document.getElementById('wa-service') as HTMLSelectElement).value;
          const message = (document.getElementById('wa-msg') as HTMLTextAreaElement).value;

          // 1. Send data to Database (Render API) - FIRE AND FORGET (Background)
          fetch('https://ukvk.onrender.com/api/contact', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ name, email, phone, reason: service }),
              keepalive: true // ENSURE FETCH COMPLETES EVEN IF PAGE UNLOADS
          }).then(() => {
              console.log('✅ Lead saved via Contact Page!');
          }).catch((err) => {
              console.error('❌ Database save failed on Contact Page:', err);
          });


          // 2. WhatsApp Logic
          const textToSend = `*New Lead from UKVK Contact Page*%0A%0A*Name:* ${name}%0A*Email:* ${email}%0A*Phone:* ${phone}%0A*Interested In:* ${service}%0A*Message:* ${message}`;
          
          const waNumber = "919219022591";
          const waLink = `https://wa.me/${waNumber}?text=${textToSend}`;
          
          window.open(waLink, '_blank');
      });
    }
  }, []);

  const htmlContent = `
<!-- Hero Section -->
<section class="hero-section" style="height: 50vh; min-height: 400px; display: flex; align-items: center; justify-content: center; text-align: center; position: relative;">
    <!-- Brand new techy background matching the main site vibe -->
    <div class="hero-bg" style="background-image: url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=2072&auto=format&fit=crop'); filter: contrast(120%) brightness(110%);"></div>
    
    <!-- Light overlay to ensure the Navbar is fully visible and Text is readable -->
    <div class="hero-overlay"></div>
    
    <!-- Restored the 3D Holographic AI Stack so it matches Services & Why Us exactly! -->
    <div id="canvas-container" style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; z-index: 0; pointer-events: none;"></div>

    <div class="container hero-content fade-in-section is-visible" style="margin-top: 0; z-index: 2;">
        <h1 class="hero-title" style="font-size: 3.8rem;">Get in <span class="cyan-text cyan-glow">Touch</span></h1>
        <p class="hero-subtitle mb-4" style="color: rgba(0,0,0,0.7); max-width: 600px; margin: 0 auto; line-height: 1.6; text-transform: none; letter-spacing: 1px; font-weight: 600;">
            We're ready to engineer your success. Reach out to our technical experts today and let's dominate the digital space.
        </p>
    </div>
</section>

<!-- 3 Futuristic Contact Cards -->
<section class="section-padding" style="background: var(--primary-navy); padding-top: 60px;">
    <div class="container">
        <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 30px;">
            <!-- Call Us -->
            <div class="glass-panel" style="flex: 1; min-width: 280px; padding: 40px 20px; text-align: center; border-bottom: 4px solid var(--accent-cyan); transition: transform 0.4s;">
                <div class="service-icon-wrapper" style="width: 70px; height: 70px; font-size: 30px; margin: 0 auto 20px;">
                    <i class="fa-solid fa-phone-volume"></i>
                </div>
                <h3 style="font-size: 1.6rem; margin-bottom: 15px;">Direct Call</h3>
                <p style="color: var(--text-muted); margin-bottom: 5px;"><a href="tel:+917238829360" style="color: inherit; text-decoration: none; font-size: 1.1rem; font-weight: 700;">+91-7238829360</a></p>
                <p style="color: var(--text-muted); margin-bottom: 0;"><a href="tel:+919219022591" style="color: inherit; text-decoration: none; font-size: 1.1rem; font-weight: 700;">+91-9219022591</a></p>
            </div>
            <!-- Email Us -->
            <div class="glass-panel" style="flex: 1; min-width: 280px; padding: 40px 20px; text-align: center; border-bottom: 4px solid var(--accent-purple); transition: transform 0.4s;">
                <div class="service-icon-wrapper" style="width: 70px; height: 70px; font-size: 30px; margin: 0 auto 20px; border-color: var(--accent-purple); color: var(--accent-purple);">
                    <i class="fa-solid fa-envelope-open-text"></i>
                </div>
                <h3 style="font-size: 1.6rem; margin-bottom: 15px;">Email Support</h3>
                <p style="color: var(--text-muted); margin-bottom: 5px;"><a href="mailto:ukvkbwa@gmail.com" style="color: inherit; text-decoration: none; font-size: 1.1rem; font-weight: 700;">ukvkbwa@gmail.com</a></p>
                <p style="color: var(--text-muted); margin-bottom: 0; font-size: 0.9rem; font-weight: 600;">Average response: 2 Hours</p>
            </div>
            <!-- Visit Us -->
            <div class="glass-panel" style="flex: 1; min-width: 280px; padding: 40px 20px; text-align: center; border-bottom: 4px solid #16a34a; transition: transform 0.4s;">
                <div class="service-icon-wrapper" style="width: 70px; height: 70px; font-size: 30px; margin: 0 auto 20px; border-color: #16a34a; color: #16a34a;">
                    <i class="fa-solid fa-map-location-dot"></i>
                </div>
                <h3 style="font-size: 1.6rem; margin-bottom: 15px;">Head Office</h3>
                <p style="color: var(--text-muted); font-size: 1rem; line-height: 1.6; font-weight: 600;">1st Floor, Incubation Center,<br>Near Husadiya Chauraha,<br>Gomtinagar, Lucknow - 226010</p>
            </div>
        </div>
    </div>
</section>

<!-- Form & Epic Bright Map Section -->
<section class="section-padding" style="background: linear-gradient(135deg, rgba(255,255,255,0.6) 0%, rgba(37,99,235,0.05) 100%); border-top: 1px solid rgba(0,0,0,0.05);">
    <div class="container">
        <div style="display: flex; flex-wrap: wrap; gap: 60px;">
            
            <!-- Sleek Tech Form (Bright Glassmorphism) -->
            <div style="flex: 1; min-width: 320px;">
                <div class="glass-panel" style="padding: 40px; background: rgba(255,255,255,0.8); box-shadow: 0 15px 40px rgba(0,0,0,0.05);">
                    <h2 style="font-size: 2.2rem; margin-bottom: 10px;">Send a <span class="cyan-text">Direct Message</span></h2>
                    <p style="color: var(--text-muted); margin-bottom: 30px; font-weight: 600; line-height: 1.6;">Skip the queue. Your message will be securely forwarded directly to our priority WhatsApp line for immediate attention.</p>
                    
                    <form id="contactFormWhatsApp">
                        <div style="margin-bottom: 20px;">
                            <label for="wa-name" style="display: block; font-weight: 700; color: var(--text-main); margin-bottom: 8px;">Your Full Name *</label>
                            <input type="text" id="wa-name" class="form-control-glass" style="background: rgba(255,255,255,0.9); border-color: rgba(0,0,0,0.1); color: var(--text-main);" placeholder="e.g. Rahul Sharma" required />
                        </div>
                        <div style="margin-bottom: 20px;">
                            <label for="wa-email" style="display: block; font-weight: 700; color: var(--text-main); margin-bottom: 8px;">Email Address *</label>
                            <input type="email" id="wa-email" class="form-control-glass" style="background: rgba(255,255,255,0.9); border-color: rgba(0,0,0,0.1); color: var(--text-main);" placeholder="your@email.com" required />
                        </div>
                        <div style="margin-bottom: 20px;">
                            <label for="wa-phone" style="display: block; font-weight: 700; color: var(--text-main); margin-bottom: 8px;">Phone Number (+91) *</label>
                            <input type="tel" id="wa-phone" class="form-control-glass" style="background: rgba(255,255,255,0.9); border-color: rgba(0,0,0,0.1); color: var(--text-main);" placeholder="10-digit Mobile Number" pattern="[6789][0-9]{9}" minLength="10" maxLength="10" required />
                        </div>
                        <div style="margin-bottom: 20px;">
                            <label for="wa-service" style="display: block; font-weight: 700; color: var(--text-main); margin-bottom: 8px;">Service Interested In *</label>
                            <select id="wa-service" class="form-control-glass" style="background: rgba(255,255,255,0.9); border-color: rgba(0,0,0,0.1); color: var(--text-main);" required>
                                <option value="" style="color: #000;">Select a service...</option>
                                <option value="Custom Software Development" style="color: #000;">Custom Software Development</option>
                                <option value="Website Design & Dev" style="color: #000;">Website Design & Dev</option>
                                <option value="Mobile App Development" style="color: #000;">Mobile App Development</option>
                                <option value="AI / Automation Bots" style="color: #000;">AI / Automation Bots</option>
                                <option value="Digital Marketing / SEO" style="color: #000;">Digital Marketing / SEO</option>
                                <option value="General Inquiry" style="color: #000;">General Inquiry</option>
                            </select>
                        </div>
                        <div style="margin-bottom: 20px;">
                            <label for="wa-msg" style="display: block; font-weight: 700; color: var(--text-main); margin-bottom: 8px;">Your Message *</label>
                            <textarea id="wa-msg" rows="5" class="form-control-glass" style="background: rgba(255,255,255,0.9); border-color: rgba(0,0,0,0.1); color: var(--text-main);" placeholder="Tell us briefly about your project requirements..." required></textarea>
                        </div>
                        <button type="submit" class="btn-cyan btn-solid" style="width: 100%; font-size: 1.1rem; padding: 15px; margin-top: 10px; cursor: pointer; box-shadow: 0 10px 20px rgba(37,99,235,0.3);">
                            <i class="fa-brands fa-whatsapp" style="margin-right: 8px; font-size: 1.3rem;"></i> Start Conversation
                        </button>
                    </form>
                </div>
            </div>

            <!-- Premium Bright Map -->
            <div style="flex: 1; min-width: 320px;">
                <div class="glass-panel" style="padding: 10px; height: 100%; min-height: 500px; display: flex; flex-direction: column; background: rgba(255,255,255,0.9); box-shadow: 0 15px 40px rgba(0,0,0,0.05);">
                    <h3 style="font-size: 1.8rem; margin: 15px 0 20px; text-align: center;">Locate <span class="cyan-text">UKVK H.Q.</span></h3>
                    <!-- Bright modern Google Map -->
                    <iframe 
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14238.118941018614!2d80.98595604118029!3d26.85489814467772!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399be2c0245087d1%3A0xf51ce502b6ec2f44!2sVineet%20Khand%2C%20Gomti%20Nagar%2C%20Lucknow%2C%20Uttar%20Pradesh!5e0!3m2!1sen!2sin!4v1716382918512!5m2!1sen!2sin" 
                        width="100%" 
                        height="100%" 
                        style="border:0; border-radius: 8px; flex-grow: 1; box-shadow: 0 5px 15px rgba(0,0,0,0.1) inset; filter: contrast(105%) hue-rotate(5deg);" 
                        allowfullscreen="" 
                        loading="lazy" 
                        referrerpolicy="no-referrer-when-downgrade">
                    </iframe>
                </div>
            </div>

        </div>
    </div>
</section>
  `;

  if (!mounted) {
    return null;
  }

  return (
    <>
      <title>Contact UKVK</title>
      <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
    </>
  );
}
