'use client';

import { useEffect } from 'react';

export default function Home() {
  useEffect(() => {
    // The vanilla JS script from Index.cshtml
    const waForm = document.getElementById('whatsappForm') as HTMLFormElement;
    
    if (waForm) {
        waForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            
            const name = (document.getElementById('waName') as HTMLInputElement).value;
            const email = (document.getElementById('waEmail') as HTMLInputElement).value;
            const phone = (document.getElementById('waPhone') as HTMLInputElement).value;
            const reason = (document.getElementById('waReason') as HTMLSelectElement).value;

            // 1. Send data to Database (Render API) - FIRE AND FORGET (Background)
            fetch('https://ukvk.onrender.com/api/contact', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ name, email, phone, reason }),
                keepalive: true // ENSURE FETCH COMPLETES EVEN IF PAGE UNLOADS
            }).then(() => {
                console.log('✅ Lead saved to database successfully!');
            }).catch((err) => {
                console.error('❌ Database save failed, but proceeding with WhatsApp...', err);
            });
            
            // 2. Existing WhatsApp Logic
            const message = `Hello UKVK Team!\n\nMy name is ${name}.\nEmail: ${email}\nPhone: ${phone}\n\nI need assistance with: ${reason}\n\nPlease guide me further!`;
            
            const encodedMsg = encodeURIComponent(message);
            const waUrl = `https://wa.me/919219022591?text=${encodedMsg}`;
            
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
                    btn.innerText = 'Contact UKVK Today';
                    const isMobile = window.innerWidth <= 768;
                    if (isMobile) {
                        section.classList.remove('active');
                        const backdrop = document.querySelector('.sheet-backdrop');
                        if (backdrop) backdrop.classList.remove('active');
                        document.body.style.overflow = '';
                    } else {
                        section.style.opacity = '0';
                        section.style.transform = 'translateY(-30px)';
                        setTimeout(() => {
                            section.style.display = 'none';
                        }, 600);
                    }
                }, 1500); // Keep open just long enough for them to see it resets, then slide away
            }
        });
    }

    const contactBtn = document.getElementById('openContactBtn');
    const contactSection = document.getElementById('contact');
    
    // Create backdrop for mobile
    const backdrop = document.createElement('div');
    backdrop.className = 'sheet-backdrop';
    document.body.appendChild(backdrop);

    if (contactBtn && contactSection) {
        const toggleContact = (isOpen: boolean) => {
            const isMobile = window.innerWidth <= 768;
            const gsap = (window as any).gsap;
            
            if (isOpen) {
                if (isMobile) {
                    contactSection.style.visibility = 'visible';
                    if (gsap) {
                        gsap.to(contactSection, {
                            y: 0,
                            duration: 0.6,
                            ease: "expo.out",
                            clearProps: "transform",
                            onStart: () => contactSection.classList.add('active')
                        });
                        gsap.to(backdrop, {
                            autoAlpha: 1,
                            duration: 0.3
                        });
                    } else {
                        contactSection.classList.add('active');
                        backdrop.classList.add('active');
                        contactSection.style.transform = 'translateY(0)';
                    }
                    document.body.style.overflow = 'hidden';
                } else {
                    contactSection.style.display = 'block';
                    void contactSection.offsetWidth;
                    contactSection.style.opacity = '1';
                    contactSection.style.transform = 'translateY(0)';
                    setTimeout(() => {
                        contactSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }, 50);
                }
                contactBtn.innerText = 'Close Form';
            } else {
                if (isMobile) {
                    if (gsap) {
                        gsap.to(contactSection, {
                            y: '100%',
                            duration: 0.5,
                            ease: "power2.in",
                            onComplete: () => {
                                contactSection.classList.remove('active');
                                contactSection.style.visibility = 'hidden';
                            }
                        });
                        gsap.to(backdrop, {
                            autoAlpha: 0,
                            duration: 0.3,
                            onComplete: () => backdrop.classList.remove('active')
                        });
                    } else {
                        contactSection.classList.remove('active');
                        backdrop.classList.remove('active');
                        contactSection.style.transform = 'translateY(100%)';
                    }
                    document.body.style.overflow = '';
                } else {
                    contactSection.style.opacity = '0';
                    contactSection.style.transform = 'translateY(-30px)';
                    setTimeout(() => {
                        if (contactSection) contactSection.style.display = 'none';
                    }, 600);
                }
                contactBtn.innerText = 'Contact UKVK Today';
            }
        };

        // GESTURE SUPPORT: Interactive Swipe/Drag to Close
        let startY = 0;
        let currentDeltaY = 0;
        let isDragging = false;
        const container = contactSection.querySelector('.container');
        
        const handleTouchStart = (e: TouchEvent) => {
            if (window.innerWidth > 768) return;
            const scrollTop = container ? (container as HTMLElement).scrollTop : 0;
            // Only start dragging if at top or touching the handle
            const isHandle = (e.target as HTMLElement).closest('.bottom-sheet-handle');
            if (scrollTop <= 0 || isHandle) {
                startY = e.touches[0].clientY;
                isDragging = true;
                contactSection.style.transition = 'none';
                backdrop.style.transition = 'none';
            }
        };

        const handleTouchMove = (e: TouchEvent) => {
            if (!isDragging || window.innerWidth > 768 || !contactSection.classList.contains('active')) return;
            
            const currentY = e.touches[0].clientY;
            currentDeltaY = currentY - startY;

            // Only allow dragging DOWN
            if (currentDeltaY > 0) {
                e.preventDefault();
                const gsap = (window as any).gsap;
                if (gsap) {
                    gsap.set(contactSection, { y: currentDeltaY });
                    gsap.set(backdrop, { opacity: Math.max(0, 1 - (currentDeltaY / (window.innerHeight * 0.5))) });
                } else {
                    contactSection.style.transform = `translateY(${currentDeltaY}px)`;
                    backdrop.style.opacity = String(1 - (currentDeltaY / 500));
                }
            } else {
                currentDeltaY = 0;
            }
        };

        const handleTouchEnd = () => {
            if (!isDragging) return;
            isDragging = false;
            
            if (currentDeltaY > 150) {
                toggleContact(false);
            } else {
                const gsap = (window as any).gsap;
                if (gsap) {
                    gsap.to(contactSection, { y: 0, duration: 0.4, ease: "back.out(1.2)" });
                    gsap.to(backdrop, { opacity: 1, duration: 0.3 });
                } else {
                    contactSection.style.transform = 'translateY(0)';
                    backdrop.style.opacity = '1';
                }
            }
            currentDeltaY = 0;
        };

        const handle = contactSection.querySelector('.bottom-sheet-handle');
        if (handle) {
            handle.addEventListener('touchstart', handleTouchStart as any, { passive: false });
            handle.addEventListener('touchmove', handleTouchMove as any, { passive: false });
            handle.addEventListener('touchend', handleTouchEnd as any);
        }
        if (container) {
            container.addEventListener('touchstart', handleTouchStart as any, { passive: true });
            container.addEventListener('touchmove', handleTouchMove as any, { passive: false });
            container.addEventListener('touchend', handleTouchEnd as any);
        }

        contactBtn.addEventListener('click', (e) => {
            e.preventDefault();
            const isActive = window.innerWidth <= 768 
                ? contactSection.classList.contains('active')
                : contactSection.style.display === 'block';
            
            toggleContact(!isActive);
        });

        backdrop.addEventListener('click', () => toggleContact(false));

        // Attach to ALL links pointing to #contact
        const allContactLinks = document.querySelectorAll('a[href="#contact"]');
        allContactLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                e.preventDefault();
                const isActive = window.innerWidth <= 768 
                    ? contactSection.classList.contains('active')
                    : contactSection.style.display === 'block';
                
                toggleContact(!isActive);
            });
        });

        // Also handle the specific ID if it exists (for backward compatibility or explicit targeting)
        if (contactBtn) {
            contactBtn.addEventListener('click', (e) => {
                e.preventDefault();
                const isActive = window.innerWidth <= 768 
                    ? contactSection.classList.contains('active')
                    : contactSection.style.display === 'block';
                
                toggleContact(!isActive);
            });
        }
    }
  }, []);

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: `
        /* FORCE TEXT COLOR OVERRIDE TO FIX VIEW CACHING */
        .service-card h3, .service-card p, .service-card a, .feature-item h4, .feature-item p,
        .contact-form-glass input, .contact-form-glass select, .contact-form-glass textarea {
            color: #000000 !important;
        }

        .contact-form-glass input::placeholder {
            color: rgba(0, 0, 0, 0.5) !important;
        }

        .form-group-glass label {
            color: #000000 !important;
            font-weight: 700 !important;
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

        /* MOBILE BOTTOM SHEET STYLES */
        @media (max-width: 768px) {
            #contact {
                position: fixed !important;
                bottom: 0 !important;
                left: 0 !important;
                width: 100% !important;
                height: 85vh !important;
                z-index: 3000 !important;
                background: rgba(255, 255, 255, 0.98) !important;
                backdrop-filter: blur(30px) !important;
                -webkit-backdrop-filter: blur(30px) !important;
                border-top-left-radius: 30px !important;
                border-top-right-radius: 30px !important;
                box-shadow: 0 -15px 50px rgba(0, 0, 0, 0.2) !important;
                margin: 0 !important;
                padding: 10px 0 !important;
                display: block !important;
                transform: translateY(100%);
                opacity: 1 !important;
                visibility: hidden;
                will-change: transform, opacity;
                backface-visibility: hidden;
                perspective: 1000px;
                transition: transform 0.5s cubic-bezier(0.16, 1, 0.3, 1), visibility 0.5s !important;
            }
            #contact.active {
                visibility: visible !important;
            }
            .bottom-sheet-handle {
                width: 40px;
                height: 5px;
                background: rgba(0,0,0,0.15);
                border-radius: 10px;
                margin: 8px auto 15px;
                cursor: grab;
                touch-action: none;
            }
            #contact .container {
                max-height: calc(85vh - 60px);
                overflow-y: auto;
                padding-bottom: 40px;
                -webkit-overflow-scrolling: touch;
            }
            #contact .glass-panel {
                box-shadow: none !important;
                border: none !important;
                background: transparent !important;
                padding: 10px 20px !important;
            }
            /* Backdrop when sheet is open */
            .sheet-backdrop {
                position: fixed;
                top: 0; left: 0; width: 100%; height: 100%;
                background: rgba(0, 0, 0, 0.45);
                backdrop-filter: blur(3px);
                -webkit-backdrop-filter: blur(3px);
                z-index: 2999;
                opacity: 0;
                visibility: hidden;
                transition: opacity 0.4s ease, visibility 0.4s !important;
            }
            .sheet-backdrop.active {
                opacity: 1;
                visibility: visible;
            }
        }
      `}} />

      {/* Hero Section */}
      <section id="home" className="hero-section" style={{ minHeight: '90vh', height: 'auto', display: 'flex', alignItems: 'center', padding: '60px 0' }}>

          {/* 3D WebGL Background Container isolated to Header/Hero Section ONLY */}
          <div id="canvas-container" style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, pointerEvents: 'none' }}></div>
          
          {/* Overlay */}
          <div className="hero-overlay" style={{ zIndex: 1 }}></div>

          {/* Floating Tech Logos */}
          <div className="floating-shape shape-1" style={{ backgroundImage: "url('https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg')", backgroundSize: 'contain', backgroundRepeat: 'no-repeat', border: "none", boxShadow: 'none', backgroundColor: 'transparent' }}></div>
          <div className="floating-shape shape-2" style={{ backgroundImage: "url('https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg')", backgroundSize: 'contain', backgroundRepeat: 'no-repeat', border: "none", boxShadow: 'none', backgroundColor: 'transparent' }}></div>
          <div className="floating-shape shape-3" style={{ backgroundImage: "url('https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg')", backgroundSize: 'contain', backgroundRepeat: 'no-repeat', border: "none", boxShadow: 'none', backgroundColor: 'transparent' }}></div>

          <div className="container">
              <div className="hero-content shard-reveal is-visible">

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
              <h2 className="display-font cyan-glow section-title-responsive shard-reveal" style={{ textAlign: 'center', marginBottom: '20px' }}>Premium <span className="cyan-text">Services</span></h2>
              <p className="shard-reveal" style={{ textAlign: 'center', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto', fontSize: '1.1rem' }}>We engineer scalable, high-performance digital solutions tailored for exponential growth.</p>
              
              <div className="services-grid">
                  {/* Service 1 */}
                  <div className="glass-panel service-card shard-reveal">

                      <div className="service-icon-wrapper">
                          <span style={{ fontFamily: 'monospace' }}>&lt;/&gt;</span>
                      </div>
                      <h3>Software Development</h3>
                      <p className="cyan-text" style={{ fontWeight: 600, fontSize: '0.9rem', letterSpacing: '1px', marginBottom: '15px' }}>Enterprise Solutions</p>
                      <p style={{ color: 'var(--text-muted)', flexGrow: 1 }}>Robust backend architectures, custom SaaS platforms, and scalable cloud solutions that power modern businesses.</p>
                      <a href="#contact" style={{ color: 'var(--accent-cyan)', textDecoration: 'none', marginTop: '20px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '5px' }}>Build Now &rarr;</a>
                  </div>
                  
                  {/* Service 2 */}
                  <div className="glass-panel service-card shard-reveal">

                      <div className="service-icon-wrapper">
                          <span style={{ fontFamily: 'sans-serif', fontWeight: 900 }}>W</span>
                      </div>
                      <h3>Web Development</h3>
                      <p className="cyan-text" style={{ fontWeight: 600, fontSize: '0.9rem', letterSpacing: '1px', marginBottom: '15px' }}>Stunning Interfaces</p>
                      <p style={{ color: 'var(--text-muted)', flexGrow: 1 }}>Ultra-premium web applications featuring glassmorphism, responsive designs, and cinematic aesthetic elements.</p>
                      <a href="#contact" style={{ color: 'var(--accent-cyan)', textDecoration: 'none', marginTop: '20px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '5px' }}>Design Now &rarr;</a>
                  </div>
                  
                  {/* Service 3 */}
                  <div className="glass-panel service-card shard-reveal">

                      <div className="service-icon-wrapper">
                          <span>&#128200;</span>
                      </div>
                      <h3>Digital Marketing</h3>
                      <p className="cyan-text" style={{ fontWeight: 600, fontSize: '0.9rem', letterSpacing: '1px', marginBottom: '15px' }}>Growth Strategies</p>
                      <p style={{ color: 'var(--text-muted)', flexGrow: 1 }}>Data-driven campaigns, SEO mastery, and conversion-focused strategies to dominate your market segment.</p>
                      <a href="#contact" style={{ color: 'var(--accent-cyan)', textDecoration: 'none', marginTop: '20px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '5px' }}>Scale Now &rarr;</a>
                  </div>

                  {/* Service 4 (NEW) */}
                  <div className="glass-panel service-card shard-reveal">

                      <div className="service-icon-wrapper">
                          <span>&#129302;</span>
                      </div>
                      <h3>AI Agent & Automation</h3>
                      <p className="cyan-text" style={{ fontWeight: 600, fontSize: '0.9rem', letterSpacing: '1px', marginBottom: '15px' }}>Intelligent Systems</p>
                      <p style={{ color: 'var(--text-muted)', flexGrow: 1 }}>Deploy custom AI agents to automate workflows, streamline operations, and maximize enterprise efficiency effortlessly.</p>
                      <a href="#contact" style={{ color: 'var(--accent-cyan)', textDecoration: 'none', marginTop: '20px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '5px' }}>Automate Now &rarr;</a>
                  </div>
                  
                  {/* Service 5 (NEW) */}
                  <div className="glass-panel service-card shard-reveal">

                      <div className="service-icon-wrapper">
                          <span>&#128222;</span>
                      </div>
                      <h3>IVR Services</h3>
                      <p className="cyan-text" style={{ fontWeight: 600, fontSize: '0.9rem', letterSpacing: '1px', marginBottom: '15px' }}>Voice Architecture</p>
                      <p style={{ color: 'var(--text-muted)', flexGrow: 1 }}>Advanced Interactive Voice Response routing systems for scalable, automated, and professional telecommunications.</p>
                      <a href="#contact" style={{ color: 'var(--accent-cyan)', textDecoration: 'none', marginTop: '20px', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '5px' }}>Connect Now &rarr;</a>
                  </div>

                  {/* Service 6 (NEW) */}
                  <div className="glass-panel service-card shard-reveal">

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

      {/* Featured Portfolio Section */}
      <section id="portfolio" className="section-padding shard-reveal">
        <div className="container">
          <h2 className="display-font cyan-glow" style={{ textAlign: 'center', marginBottom: '40px' }}>Featured <span className="cyan-text">Work</span></h2>
          <div className="portfolio-grid">
            <div className="portfolio-item glass-panel shard-reveal">
              <img src="/images/human-ai-collaboration.png" alt="Humans and AI Agents Collaborating" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div className="portfolio-overlay">
                <h3>AI Human Collaboration</h3>
                <p>Advanced systems where humans and AI agents work in sync.</p>
              </div>
            </div>

            <div className="portfolio-item glass-panel shard-reveal">
              <img src="/images/saas-dashboard.png" alt="Fitness SaaS Dashboard" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div className="portfolio-overlay">
                <h3>Premium SaaS Analytics</h3>
                <p>Hyper-modern fitness and activity tracking dashboard.</p>
              </div>
            </div>

            <div className="portfolio-item glass-panel shard-reveal">
              <img src="/images/mobile-app-dev.png" alt="Mobile App Development Lifecycle" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              <div className="portfolio-overlay">
                <h3>App Development Lifecycle</h3>
                <p>Full-cycle mobile engineering with a focus on rich features.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* Tech Ecosystem Carousel */}
      <section className="tech-carousel-container shard-reveal">
        <h3 className="display-font" style={{ textAlign: 'center', fontSize: '1.2rem', opacity: 0.6, marginBottom: '20px' }}>POWERING OUR SOLUTIONS WITH</h3>
        <div className="tech-track">
          <div className="tech-item"><i className="fa-brands fa-react"></i></div>
          <div className="tech-item"><i className="fa-brands fa-node-js"></i></div>
          <div className="tech-item"><i className="fa-brands fa-python"></i></div>
          <div className="tech-item"><i className="fa-brands fa-aws"></i></div>
          <div className="tech-item"><i className="fa-brands fa-docker"></i></div>
          <div className="tech-item"><i className="fa-brands fa-vuejs"></i></div>
          {/* Duplicate for infinite effect */}
          <div className="tech-item"><i className="fa-brands fa-react"></i></div>
          <div className="tech-item"><i className="fa-brands fa-node-js"></i></div>
          <div className="tech-item"><i className="fa-brands fa-python"></i></div>
          <div className="tech-item"><i className="fa-brands fa-aws"></i></div>
          <div className="tech-item"><i className="fa-brands fa-docker"></i></div>
          <div className="tech-item"><i className="fa-brands fa-vuejs"></i></div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding shard-reveal">
        <div className="container" style={{ textAlign: 'center' }}>
          <h2 className="display-font cyan-glow">Client <span className="cyan-text">Love</span></h2>
          <div className="services-grid" style={{ marginTop: '40px' }}>
            <div className="glass-panel" style={{ padding: '30px' }}>
              <div style={{ color: '#fbbf24', fontSize: '1.2rem', marginBottom: '15px' }}>★★★★★</div>
              <p style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>"UKVK developed our complete EV ecosystem 'Bijaliwalaaya' from scratch. The seamless integration between the User app, Admin panel, and real-time Ride Mode is exceptional."</p>
              <h4 style={{ marginTop: '20px' }}>- Founder, Bijaliwalaaya</h4>
            </div>
            <div className="glass-panel" style={{ padding: '30px' }}>
              <div style={{ color: '#fbbf24', fontSize: '1.2rem', marginBottom: '15px' }}>★★★★★</div>
              <p style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>"UKVK completely transformed our agency's digital workflow. The AI integrations are unmatched."</p>
              <h4 style={{ marginTop: '20px' }}>- John D., CEO SoftNet</h4>
            </div>
            <div className="glass-panel" style={{ padding: '30px' }}>
              <div style={{ color: '#fbbf24', fontSize: '1.2rem', marginBottom: '15px' }}>★★★★★</div>
              <p style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>"Excellent service and support. Our website speed improved by 200% after migration."</p>
              <h4 style={{ marginTop: '20px' }}>- Sarah K., Founder Aura</h4>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="section-padding shard-reveal">
        <div className="container">
          <h2 className="display-font cyan-glow" style={{ textAlign: 'center' }}>Knowledge <span className="cyan-text">Hub</span></h2>
          <div className="faq-container">
            <div className="faq-item">
              <div className="faq-header">What technologies do you use? <i className="fa-solid fa-chevron-down"></i></div>
              <div className="faq-body">We specialize in Next.js, React, Node.js, Python, and cutting-edge AI Agent architectures to build robust, scalable solutions.</div>
            </div>
            <div className="faq-item">
              <div className="faq-header">Do you provide ongoing support? <i className="fa-solid fa-chevron-down"></i></div>
              <div className="faq-body">Yes! We provide 24/7 technical monitoring and lifecycle support for all enterprise-grade solutions we deploy.</div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section id="why-us" className="section-padding shard-reveal" style={{ background: 'rgba(2, 132, 199, 0.02)', borderTop: '1px solid rgba(2, 132, 199, 0.05)', borderBottom: '1px solid rgba(2, 132, 199, 0.05)' }}>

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
                      <div className="stat-number" data-target="200">200<span style={{ color: '#2563EB' }}>+</span></div>
                      <div className="stat-label cyan-text">Projects</div>
                  </div>
                  <div className="stat-box">
                      <div className="stat-number" data-target="50">50<span style={{ color: '#2563EB' }}>+</span></div>
                      <div className="stat-label cyan-text">Clients</div>
                  </div>
                  <div className="stat-box">
                      <div className="stat-number" data-target="5">5<span style={{ color: '#2563EB' }}>+</span></div>
                      <div className="stat-label cyan-text">Years Exp.</div>
                  </div>
                  <div className="stat-box">
                      <div className="stat-number" data-target="98">98<span style={{ color: '#2563EB' }}>%</span></div>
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
          <div className="bottom-sheet-handle"></div>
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
