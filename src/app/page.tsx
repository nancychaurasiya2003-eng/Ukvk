'use client';

import { useEffect } from 'react';

export default function Home() {
  useEffect(() => {
    // The vanilla JS script from Index.cshtml
    const waForm = document.getElementById('whatsappForm') as HTMLFormElement;
    
    if (waForm) {
        waForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            const name = (document.getElementById('waName') as HTMLInputElement).value;
            const email = (document.getElementById('waEmail') as HTMLInputElement).value;
            const phone = (document.getElementById('waPhone') as HTMLInputElement).value;
            const reason = (document.getElementById('waReason') as HTMLSelectElement).value;
            
            const message = `Hello UKVK Team!\n\nMy name is ${name}.\nEmail: ${email}\nPhone: ${phone}\n\nI need assistance with: ${reason}\n\nPlease guide me further!`;
            
            const encodedMsg = encodeURIComponent(message);
            const waUrl = `https://wa.me/917238829132?text=${encodedMsg}`;
            
            // LOOPHOLE FIX: Direct Redirect to bypass all strict Desktop/Mobile popup blockers
            window.location.href = waUrl;

            // 1. Create and Show Premium Success Toast Popup
            const toast = document.createElement('div');
            toast.innerHTML = '✅ <strong>Success!</strong> Redirecting to WhatsApp...';
            toast.style.position = 'fixed';
            toast.style.bottom = '40px';
            toast.style.right = '40px';
            toast.style.background = 'rgba(255, 255, 255, 0.95)';
            toast.style.backdropFilter = 'blur(10px)';
            toast.style.border = '1px solid rgba(22, 163, 74, 0.5)';
            toast.style.boxShadow = '0 10px 40px rgba(22, 163, 74, 0.2)';
            toast.style.color = '#000';
            toast.style.padding = '18px 25px';
            toast.style.borderRadius = '12px';
            toast.style.fontFamily = 'system-ui, sans-serif';
            toast.style.fontSize = '1.05rem';
            toast.style.zIndex = '9999';
            toast.style.opacity = '0';
            toast.style.transform = 'translateY(30px)';
            toast.style.transition = 'all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
            
            document.body.appendChild(toast);
            
            // Animate Toast In
            requestAnimationFrame(() => {
                toast.style.opacity = '1';
                toast.style.transform = 'translateY(0)';
            });
            
            // Animate Toast Out after 4 seconds
            setTimeout(() => {
                toast.style.opacity = '0';
                toast.style.transform = 'translateY(30px)';
                setTimeout(() => document.body.removeChild(toast), 500);
            }, 4000);
            
            // 2. Auto-reset the form fields
            waForm.reset();
            
            // 3. Auto-close the accordion smoothly
            const btn = document.getElementById('openContactBtn');
            const section = document.getElementById('contact');
            if (section && btn) {
                setTimeout(() => {
                    section.style.opacity = '0';
                    section.style.transform = 'translateY(-30px)';
                    setTimeout(() => {
                        section.style.display = 'none';
                    }, 600);
                    btn.innerText = 'Contact UKVK Today';
                }, 1500); // Keep open just long enough for them to see it resets, then slide away
            }
        });
    }

    const contactBtn = document.getElementById('openContactBtn');
    const contactSection = document.getElementById('contact');
    
    if (contactBtn && contactSection) {
        contactBtn.addEventListener('click', (e) => {
            e.preventDefault(); // Prevent jumpy anchor scroll behavior
            
            if (contactSection.style.display === 'none' || !contactSection.style.display) {
                // Open it smoothly
                contactSection.style.display = 'block';
                
                // Trigger reflow to ensure transition runs
                void contactSection.offsetWidth;
                
                contactSection.style.opacity = '1';
                contactSection.style.transform = 'translateY(0)';
                
                // Scroll to form after expanding
                setTimeout(() => {
                    contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 50);
                
                // Optionally alter button text
                contactBtn.innerText = 'Close Form';
            } else {
                // Close it back
                contactSection.style.opacity = '0';
                contactSection.style.transform = 'translateY(-30px)';
                
                setTimeout(() => {
                    contactSection.style.display = 'none';
                }, 600); // 600ms matches the CSS transition time
                
                contactBtn.innerText = 'Contact UKVK Today';
            }
        });
    }
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        /* FORCE TEXT COLOR OVERRIDE TO FIX VIEW CACHING */
        .service-card h3, .service-card p, .service-card a, .feature-item h4, .feature-item p {
            color: #000000 !important;
        }
        .cyan-text {
            color: #2563EB !important; /* Premium Royal Blue */
        }

        /* Responsive Heading Utility */
        .section-title-responsive {
            font-size: 3rem;
        }
        @media (max-width: 768px) {
            .section-title-responsive {
                font-size: 2.2rem;
            }
        }
        @media (max-width: 480px) {
            .section-title-responsive {
                font-size: 1.8rem;
            }
        }

        /* LOOPHOLE FIX: Highlight invalid fields actively being typed in */
        .contact-form-glass input:invalid:focus,
        .contact-form-glass input:invalid:not(:placeholder-shown),
        .contact-form-glass select:invalid {
            border-color: #ef4444 !important;
            box-shadow: 0 0 15px rgba(239, 68, 68, 0.5) !important;
            background: rgba(239, 68, 68, 0.05) !important;
        }
      `}} />

      {/* Hero Section */}
      <section id="home" className="hero-section" style={{ minHeight: '100vh', height: 'auto', display: 'flex', alignItems: 'center', padding: '100px 0 60px' }}>
          {/* 3D WebGL Background Container isolated to Header/Hero Section ONLY */}
          <div id="canvas-container" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, pointerEvents: 'none' }}></div>
          
          {/* Overlay */}
          <div className="hero-overlay" style={{ zIndex: 1 }}></div>

          {/* Floating Tech Logos */}
          <div className="floating-shape shape-1" style={{ backgroundImage: "url('https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg')", backgroundSize: 'contain', backgroundRepeat: 'no-repeat', border: "none", boxShadow: 'none', backgroundColor: 'transparent' }}></div>
          <div className="floating-shape shape-2" style={{ backgroundImage: "url('https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg')", backgroundSize: 'contain', backgroundRepeat: 'no-repeat', border: "none", boxShadow: 'none', backgroundColor: 'transparent' }}></div>
          <div className="floating-shape shape-3" style={{ backgroundImage: "url('https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg')", backgroundSize: 'contain', backgroundRepeat: 'no-repeat', border: "none", boxShadow: 'none', backgroundColor: 'transparent' }}></div>

          <div className="container">
              <div className="hero-content fade-in-section is-visible">
                  <h1 className="hero-title">Build. Scale. <br /><span className="cyan-text cyan-glow">Dominate.</span></h1>
                  <div className="hero-tags">
                      <span className="tech-tag">App Dev</span>
                      <span className="tech-tag">Web Dev</span>
                      <span className="tech-tag">AI Agent</span>
                      <span className="tech-tag">SEO</span>
                      <span className="tech-tag">Digital Mkt</span>
                  </div>
                  <div className="hero-buttons">
                      <a href="#services" className="btn-cyan btn-solid">Our Services</a>
                      <a href="#contact" className="btn-cyan">Contact Us</a>
                  </div>
              </div>
          </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section-padding">
          <div className="container">
              <h2 className="display-font cyan-glow section-title-responsive" style={{ textAlign: 'center', marginBottom: '20px' }}>Premium <span className="cyan-text">Services</span></h2>
              <p style={{ textAlign: 'center', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>We engineer scalable, high-performance digital solutions tailored for exponential growth.</p>
              
              <div className="services-grid">
                  {/* Service 1 */}
                  <div className="glass-panel service-card fade-in-section">
                      <div className="service-icon-wrapper">
                          <span style={{ fontFamily: 'monospace' }}>&lt;/&gt;</span>
                      </div>
                      <h3>Software Development</h3>
                      <p className="cyan-text" style={{ fontWeight: 600, fontSize: '0.9rem', letterSpacing: '1px', marginBottom: '15px' }}>Enterprise Solutions</p>
                      <p style={{ color: 'var(--text-muted)', flexGrow: 1 }}>Robust backend architectures, custom SaaS platforms, and scalable cloud solutions that power modern businesses.</p>
                      <a href="#contact" style={{ color: 'var(--accent-cyan)', textDecoration: 'none', marginTop: '20px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '5px' }}>Build Now &rarr;</a>
                  </div>
                  
                  {/* Service 2 */}
                  <div className="glass-panel service-card fade-in-section">
                      <div className="service-icon-wrapper">
                          <span style={{ fontFamily: 'sans-serif', fontWeight: 900 }}>W</span>
                      </div>
                      <h3>Web Development</h3>
                      <p className="cyan-text" style={{ fontWeight: 600, fontSize: '0.9rem', letterSpacing: '1px', marginBottom: '15px' }}>Stunning Interfaces</p>
                      <p style={{ color: 'var(--text-muted)', flexGrow: 1 }}>Ultra-premium web applications featuring glassmorphism, responsive designs, and cinematic aesthetic elements.</p>
                      <a href="#contact" style={{ color: 'var(--accent-cyan)', textDecoration: 'none', marginTop: '20px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '5px' }}>Design Now &rarr;</a>
                  </div>
                  
                  {/* Service 3 */}
                  <div className="glass-panel service-card fade-in-section">
                      <div className="service-icon-wrapper">
                          <span>&#128200;</span>
                      </div>
                      <h3>Digital Marketing</h3>
                      <p className="cyan-text" style={{ fontWeight: 600, fontSize: '0.9rem', letterSpacing: '1px', marginBottom: '15px' }}>Growth Strategies</p>
                      <p style={{ color: 'var(--text-muted)', flexGrow: 1 }}>Data-driven campaigns, SEO mastery, and conversion-focused strategies to dominate your market segment.</p>
                      <a href="#contact" style={{ color: 'var(--accent-cyan)', textDecoration: 'none', marginTop: '20px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '5px' }}>Scale Now &rarr;</a>
                  </div>

                  {/* Service 4 (NEW) */}
                  <div className="glass-panel service-card fade-in-section">
                      <div className="service-icon-wrapper">
                          <span>&#129302;</span>
                      </div>
                      <h3>AI Agent & Automation</h3>
                      <p className="cyan-text" style={{ fontWeight: 600, fontSize: '0.9rem', letterSpacing: '1px', marginBottom: '15px' }}>Intelligent Systems</p>
                      <p style={{ color: 'var(--text-muted)', flexGrow: 1 }}>Deploy custom AI agents to automate workflows, streamline operations, and maximize enterprise efficiency effortlessly.</p>
                      <a href="#contact" style={{ color: 'var(--accent-cyan)', textDecoration: 'none', marginTop: '20px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '5px' }}>Automate Now &rarr;</a>
                  </div>
                  
                  {/* Service 5 (NEW) */}
                  <div className="glass-panel service-card fade-in-section">
                      <div className="service-icon-wrapper">
                          <span>&#128222;</span>
                      </div>
                      <h3>IVR Services</h3>
                      <p className="cyan-text" style={{ fontWeight: 600, fontSize: '0.9rem', letterSpacing: '1px', marginBottom: '15px' }}>Voice Architecture</p>
                      <p style={{ color: 'var(--text-muted)', flexGrow: 1 }}>Advanced Interactive Voice Response routing systems for scalable, automated, and professional telecommunications.</p>
                      <a href="#contact" style={{ color: 'var(--accent-cyan)', textDecoration: 'none', marginTop: '20px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '5px' }}>Connect Now &rarr;</a>
                  </div>

                  {/* Service 6 (NEW) */}
                  <div className="glass-panel service-card fade-in-section">
                      <div className="service-icon-wrapper">
                          <span>&#128172;</span>
                      </div>
                      <h3>WhatsApp API & Chatbot</h3>
                      <p className="cyan-text" style={{ fontWeight: 600, fontSize: '0.9rem', letterSpacing: '1px', marginBottom: '15px' }}>Conversational Commerce</p>
                      <p style={{ color: 'var(--text-muted)', flexGrow: 1 }}>Integrate official WhatsApp Business APIs to build intelligent 24/7 chatbots that drive massive user engagement.</p>
                      <a href="#contact" style={{ color: 'var(--accent-cyan)', textDecoration: 'none', marginTop: '20px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '5px' }}>Engage Now &rarr;</a>
                  </div>
              </div>
          </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="why-us" className="section-padding" style={{ background: 'rgba(2, 132, 199, 0.02)', borderTop: '1px solid rgba(2, 132, 199, 0.05)', borderBottom: '1px solid rgba(2, 132, 199, 0.05)' }}>
          <div className="container">
              <h2 className="display-font cyan-glow" style={{ marginBottom: '50px' }}>Why Choose <span className="cyan-text">UKVK?</span></h2>
              
              <div className="features-grid fade-in-section">
                  <div className="glass-panel feature-item">
                      <div className="icon">&#9889;</div>
                      <div>
                          <h4 style={{ marginBottom: '5px', color: '#000' }}>Fast Delivery</h4>
                          <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>Agile methodologies ensuring rapid deployment without compromising quality.</p>
                      </div>
                  </div>
                  <div className="glass-panel feature-item alt-bg">
                      <div className="icon">&#128187;</div>
                      <div>
                          <h4 style={{ marginBottom: '5px', color: '#000' }}>Expert Team</h4>
                          <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>Elite developers and strategists constructing bleeding-edge solutions.</p>
                      </div>
                  </div>
                  <div className="glass-panel feature-item alt-bg">
                      <div className="icon">&#128368;</div>
                      <div>
                          <h4 style={{ marginBottom: '5px', color: '#000' }}>24/7 Support</h4>
                          <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>Round-the-clock technical monitoring and dedicated assistance.</p>
                      </div>
                  </div>
                  <div className="glass-panel feature-item">
                      <div className="icon">&#128273;</div>
                      <div>
                          <h4 style={{ marginBottom: '5px', color: '#000' }}>Custom Solutions</h4>
                          <p style={{ margin: 0, color: 'var(--text-muted)', fontSize: '0.9rem' }}>Tailor-made architectures designed specifically for your unique goals.</p>
                      </div>
                  </div>
              </div>
          </div>
      </section>

      {/* Stats Section */}
      <section className="section-padding">
          <div className="container">
              <div className="stats-container glass-panel fade-in-section" style={{ padding: '50px 20px', borderRadius: '20px', boxShadow: '0 0 50px rgba(2, 132, 199, 0.05) inset' }}>
                  <div className="stat-box">
                      <div className="stat-number" data-target="200">0</div>
                      <div className="stat-label cyan-text">Projects</div>
                  </div>
                  <div className="stat-box">
                      <div className="stat-number" data-target="50">0</div>
                      <div className="stat-label cyan-text">Clients</div>
                  </div>
                  <div className="stat-box">
                      <div className="stat-number" data-target="5">0</div>
                      <div className="stat-label cyan-text">Years Exp.</div>
                  </div>
                  <div className="stat-box">
                      <div className="stat-number" data-target="98">0</div>
                      <div className="stat-label cyan-text">Sat. %</div>
                  </div>
              </div>
          </div>
      </section>

      {/* CTA Section */}
      <section id="cta" className="section-padding">
          <div className="container">
              <div className="glass-panel cta-section fade-in-section" style={{ borderWidth: '2px' }}>
                  <h2 className="display-font">Ready to Build <br /><span className="cyan-text cyan-glow">Something Amazing?</span></h2>
                  <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', marginBottom: '40px', maxWidth: '600px', marginLeft: 'auto', marginRight: 'auto' }}>Join the future. Let UKVK propel your brand into the digital stratosphere with our ultra-premium tech solutions.</p>
                  <a href="#contact" id="openContactBtn" className="btn-cyan btn-solid" style={{ fontSize: '1.2rem', padding: '18px 40px', borderRadius: '50px', display: 'inline-block' }}>Contact UKVK Today</a>
              </div>
          </div>
      </section>

      {/* Contact Section Form */}
      <section id="contact" className="section-padding" style={{ paddingTop: 0, display: 'none', opacity: 0, transform: 'translateY(-30px)', transition: 'all 0.6s cubic-bezier(0.16, 1, 0.3, 1)' }}>
          <div className="container">
              <div className="glass-panel fade-in-section" style={{ padding: '50px', borderWidth: '2px', maxWidth: '800px', margin: '0 auto', marginBottom: '50px' }}>
                  <h2 className="display-font" style={{ textAlign: 'center', marginBottom: '30px' }}>Contact <span className="cyan-text cyan-glow">Us</span></h2>
                  
                  <form id="whatsappForm" action="#" method="POST" className="contact-form-glass">
                      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '20px' }}>
                          <div className="form-group-glass">
                              <label>Name</label>
                              <input type="text" id="waName" className="form-control-glass" placeholder="Enter your name" required />
                          </div>
                          <div className="form-group-glass">
                              <label>Email</label>
                              <input type="email" id="waEmail" className="form-control-glass" placeholder="your@email.com" pattern="[a-z0-9._%+\-]+@[a-z0-9.\-]+\.[a-z]{2,}$" title="Please enter a valid email address" required />
                          </div>
                      </div>
                      <div className="form-group-glass">
                          <label>Contact Number (India Only)</label>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                              <span style={{ fontWeight: 'bold', color: 'var(--text-muted)', background: 'rgba(37,99,235,0.05)', padding: '15px 12px', borderRadius: '8px', border: '1px solid rgba(37,99,235,0.2)' }}>+91</span>
                              <input type="tel" id="waPhone" className="form-control-glass" placeholder="10-digit Mobile Number" pattern="[6789][0-9]{9}" minLength={10} maxLength={10} title="Must be exactly 10 digits starting with 6, 7, 8, or 9" required />
                          </div>
                      </div>
                      <div className="form-group-glass">
                          <label>Reason</label>
                          <select id="waReason" className="form-control-glass" required defaultValue="">
                              <option value="" disabled>Select a reason...</option>
                              <option value="Web Development">Web Development</option>
                              <option value="App Development">App Development</option>
                              <option value="SEO & Marketing">SEO & Marketing</option>
                              <option value="AI Solutions">AI Solutions</option>
                              <option value="Other Inquiry">Other Inquiry</option>
                          </select>
                      </div>
                      <button type="submit" className="btn-cyan btn-solid" style={{ fontSize: '1.1rem', padding: '15px 30px', borderRadius: '8px', width: '100%', marginTop: '20px' }}>Submit via WhatsApp</button>
                  </form>
              </div>
          </div>
      </section>
    </>
  );
}
