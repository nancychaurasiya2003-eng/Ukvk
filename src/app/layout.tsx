import type { Metadata } from "next";
import Script from "next/script";

export const metadata: Metadata = {
  title: "UKVK",
  description: "UKVK Softwork - Premium IT & Digital Solutions",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
        {/* Custom Pure CSS instead of Bootstrap */}
        <link rel="stylesheet" href="/css/site.css" />
        {/* FontAwesome Premium Icons */}
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css" />
      </head>
      <body>
        {/* Glass Navbar */}
        <nav className="navbar-glass" id="navbar">
          {/* TOP CONTACT BAR */}
          <div className="container top-contact-bar">
            <a href="mailto:ukvkbwa@gmail.com">
              <i className="fa-solid fa-envelope"></i>
              <span> ukvkbwa@gmail.com</span>
            </a>
            <a href="https://wa.me/919219022591" target="_blank" rel="noopener noreferrer">
              <i className="fa-brands fa-whatsapp"></i>
              <span> +91-9219022591</span>
            </a>
            <a href="tel:+917238829360">
              <i className="fa-solid fa-phone"></i>
              <span> +91-7238829360</span>
            </a>
          </div>

          <div className="container nav-container">
            <a href="/" className="navbar-brand" style={{ display: "inline-flex", flexDirection: "column", lineHeight: "0.9", marginTop: "5px", textDecoration: "none" }}>
              UKVK
              <span style={{ fontSize: "0.85rem", fontFamily: "'Exo 2', sans-serif", fontWeight: 800, letterSpacing: "4px", color: "var(--text-muted)", textTransform: "uppercase", marginTop: "2px" }}>Softwork</span>
            </a>
            <div className="hamburger" id="mobile-menu-btn">
              <i className="fa-solid fa-bars"></i>
            </div>
            <div className="nav-links" id="nav-links">
              <a href="/" style={{ textDecoration: "none" }}><i className="fa-solid fa-house" style={{ marginRight: "4px" }}></i> Home</a>
              <a href="/Home/Services" style={{ textDecoration: "none" }}><i className="fa-solid fa-laptop-code" style={{ marginRight: "4px" }}></i> Services</a>
              <a href="/Home/WhyUs" style={{ textDecoration: "none" }}><i className="fa-solid fa-bullseye" style={{ marginRight: "4px" }}></i> Why Us</a>
              <a href="/Home/AboutUs" style={{ textDecoration: "none" }}><i className="fa-solid fa-users" style={{ marginRight: "4px" }}></i> About Us</a>
              <a href="/Home/Contact" className="btn-cyan" style={{ padding: "8px 20px", textDecoration: "none", borderRadius: "4px" }}><i className="fa-solid fa-envelope-open-text" style={{ marginRight: "4px" }}></i> Contact</a>
            </div>
          </div>
        </nav>

        <main role="main">
          {children}
        </main>

        {/* Premium Footer */}
        <footer className="footer-glass">
            <div className="container">
                <div className="footer-grid">
                    {/* Branding & Socials */}
                    <div className="footer-col brand-col">
                        <a href="/" className="navbar-brand" style={{ fontSize: "1.8rem", textShadow: "none", color: "#fff", display: "inline-flex", flexDirection: "column", lineHeight: "0.9", textDecoration: "none" }}>
                            UKVK
                            <span style={{ fontSize: "0.85rem", fontFamily: "'Exo 2', sans-serif", fontWeight: 800, letterSpacing: "4px", color: "var(--accent-cyan)", textTransform: "uppercase", marginTop: "2px" }}>Softwork</span>
                        </a>
                        <p style={{ color: "rgba(255,255,255,0.7)", marginTop: "15px", fontSize: "0.95rem" }}>Build. Scale. Dominate.<br />Premium IT & Digital Solutions.</p>
                        <div className="social-icons-premium">
                            <a href="#" target="_blank" rel="noopener noreferrer" title="LinkedIn"><i className="fa-brands fa-linkedin-in"></i></a>
                            <a href="#" target="_blank" rel="noopener noreferrer" title="Twitter/X"><i className="fa-brands fa-x-twitter"></i></a>
                            <a href="#" target="_blank" rel="noopener noreferrer" title="Instagram"><i className="fa-brands fa-instagram"></i></a>
                            <a href="https://wa.me/919219022591" target="_blank" rel="noopener noreferrer" title="WhatsApp"><i className="fa-brands fa-whatsapp"></i></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="footer-col">
                        <h4 className="footer-heading">Quick Links</h4>
                        <ul className="footer-links">
                            <li><a href="/" style={{ textDecoration: "none" }}><i className="fa-solid fa-angle-right"></i> Home</a></li>
                            <li><a href="/Home/Services" style={{ textDecoration: "none" }}><i className="fa-solid fa-angle-right"></i> Our Services</a></li>
                            <li><a href="/Home/WhyUs" style={{ textDecoration: "none" }}><i className="fa-solid fa-angle-right"></i> Why UKVK</a></li>
                            <li><a href="/Home/AboutUs" style={{ textDecoration: "none" }}><i className="fa-solid fa-angle-right"></i> About Us</a></li>
                        </ul>
                    </div>

                    {/* Legal Info */}
                    <div className="footer-col">
                        <h4 className="footer-heading">Legal Info</h4>
                        <ul className="footer-links">
                            <li><a href="/Home/PrivacyPolicy" style={{ textDecoration: "none" }}><i className="fa-solid fa-shield-halved"></i> Privacy Policy</a></li>
                            <li><a href="/Home/TermsConditions" style={{ textDecoration: "none" }}><i className="fa-solid fa-file-contract"></i> Terms & Conditions</a></li>
                            <li><a href="#portfolio" style={{ textDecoration: "none" }}><i className="fa-solid fa-angle-right"></i> Portfolio</a></li>
                        </ul>
                    </div>

                    {/* Contact & Location */}
                    <div className="footer-col contact-col">
                        <h4 className="footer-heading">Head Office (Lucknow)</h4>
                        <ul className="footer-contact-list">
                            <li><i className="fa-solid fa-location-dot" style={{ marginTop: "4px" }}></i> <span>1st Floor, Incubation Center, Jaipuria Institute of Management,<br />Near Husadiya Chauraha, Vineet Khand, Gomtinagar, Lucknow – 226010</span></li>
                            <li><i className="fa-solid fa-phone"></i> <span><a href="tel:+917238829360" style={{ textDecoration: "none" }}>+91-7238829360</a> , <a href="tel:+919219022591" style={{ textDecoration: "none" }}>9219022591</a></span></li>
                            <li><i className="fa-solid fa-envelope"></i> <span><a href="mailto:ukvkbwa@gmail.com" style={{ textDecoration: "none" }}>ukvkbwa@gmail.com</a></span></li>
                        </ul>
                    </div>
                </div>
                
                <div className="footer-bottom">
                    <div className="copyright-text">
                        &copy; {new Date().getFullYear()} <span className="cyan-text" style={{ fontWeight: "bold" }}>UKVK</span>. All Rights Reserved.
                    </div>
                    <a href="#home" className="scroll-top-btn" title="Back to top"><i className="fa-solid fa-arrow-up"></i></a>
                </div>
            </div>
        </footer>

        {/* Scripts */}
        <Script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js" strategy="afterInteractive" />
        <Script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/ScrollTrigger.min.js" strategy="afterInteractive" />
        <Script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r134/three.min.js" strategy="afterInteractive" />
        <Script src="/js/site.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
