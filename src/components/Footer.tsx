import dbConnect from "@/lib/mongodb";
import { SiteSettings } from "@/models/SiteSettings";

export default async function Footer() {
  await dbConnect();
  const settings = (await SiteSettings.findOne().lean() as any) || {};

  return (
    <section className="footer">
      <div className="w-layout-blockcontainer container w-container">
        <div className="footer-row">
          <div className="footer-left">
            <div data-w-id="f4acc15f-9631-5c41-3b82-5b815a7a1239" className="footer-link-wrap">
              <div className="footer-link-title">Visit</div>
              <p className="footer-link-p" style={{ whiteSpace: "pre-line" }}>
                {settings.footerAddress || "375 Greenfield Avenue,\nNew Yerok, YK 12134,\nUnited Kingdom"}
              </p>
            </div>
            <div data-w-id="f4acc15f-9631-5c41-3b82-5b815a7a123e" className="footer-link-wrap">
              <div className="footer-link-title">Quick Links</div>
              <div className="footer-link-item">
                <div className="footer-link-item-wrap">
                  <a href="/about" className="footer-link">About</a>
                  <a href="/portfolio" className="footer-link">Portfolio</a>
                  <a href="/service" className="footer-link">Services</a>
                </div>
              </div>
            </div>
            <div data-w-id="f4acc15f-9631-5c41-3b82-5b815a7a1249" className="footer-link-wrap">
              <div className="footer-link-title">Connect</div>
              <div className="footer-link-item">
                <div className="footer-link-item-wrap">
                  <a href={settings.footerFacebook || "https://www.facebook.com/"} className="footer-link">Facebook</a>
                  <a href={settings.footerLinkedin || "https://www.linkedin.com/"} className="footer-link">Linkedin</a>
                </div>
              </div>
            </div>
          </div>
          <div className="footer-right">
            <div data-w-id="f4acc15f-9631-5c41-3b82-5b815a7a1253" className="footer-link-item-2 _02">
              <a href="/" className="footer-logo-link w-inline-block">
                <img loading="lazy" src={settings.mainLogoUrl || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/6993e87e5c9fb7ab98b7c968_16fbc52c8b926ebab0f096f301c66ee9_logo.svg"} alt="logo" className="image-9" />
              </a>
              <div className="footer-link-item-wrap-2 _02">
                <a href={`tel:${settings.phoneNumber || "+442079460958"}`} className="footer-link-2 _02">{settings.phoneNumber || "+44 20 7946 0958"}</a>
                <a href={`mailto:${settings.email || "contact@optik.com"}`} className="footer-link-2 _02 email">{settings.email || "contact@optik.com"}</a>
              </div>
              <p className="coppy">{settings.footerCopyrightText || "© 2026 Optik , All Rights Reserved"}</p>
            </div>
          </div>
        </div>
        <div className="footer-img-wrap">
          <img data-w-id="f4acc15f-9631-5c41-3b82-5b815a7a125e" loading="lazy" alt="Footer Background" src={settings.footerImage || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/6996aab9363a895e16676c78_modern-residential-district-with-green-roof-balcony-generated-by-ai%202.avif"} className="footer-img" style={{ objectFit: 'cover' }} />
          <img data-w-id="f4acc15f-9631-5c41-3b82-5b815a7a125f" loading="lazy" alt="footer-logo" src={settings.footerLargeLogoUrl || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/6996abf3862d1ec14a7895de_16fbc52c8b926ebab0f096f301c66ee9_footer-logo.svg"} className="footer-logo" />
        </div>
      </div>
      <div data-w-id="f4acc15f-9631-5c41-3b82-5b815a7a1260" className="footer-shap" />
    </section>
  );
}
