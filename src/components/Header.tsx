import dbConnect from "@/lib/mongodb";
import { SiteSettings } from "@/models/SiteSettings";

export default async function Header({ activePath = "/" }: { activePath?: string }) {
  await dbConnect();
  const settings = (await SiteSettings.findOne().lean() as any) || {};

  return (
    <section className="header-section">
      <div className="w-layout-blockcontainer header-container w-container">
        <div className="header-wrap">
          <div
            data-animation="default"
            data-collapse="medium"
            data-duration={400}
            data-easing="ease"
            data-easing2="ease"
            role="banner"
            className="navbar w-nav"
          >
            <div className="header-item-left">
              <a
                href="/"
                className={`header-logo-wrap w-nav-brand ${activePath === "/" ? "w--current" : ""}`}
              >
                <img
                  loading="lazy"
                  src={settings.mainLogoUrl || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/6993e87e5c9fb7ab98b7c968_16fbc52c8b926ebab0f096f301c66ee9_logo.svg"}
                  alt="logo"
                  className="header-logo"
                />
              </a>
            </div>
            <nav role="navigation" className="nav-menu w-nav-menu">
              <a
                href="/"
                className={`navigation w-nav-link ${activePath === "/" ? "w--current" : ""}`}
              >
                Home
              </a>
              <a href="/about" className={`navigation w-nav-link ${activePath === "/about" ? "w--current" : ""}`}>
                About
              </a>
              <a href="/service" className={`navigation w-nav-link ${activePath === "/service" ? "w--current" : ""}`}>
                Services
              </a>
              <a href="/contact" className={`navigation w-nav-link ${activePath === "/contact" ? "w--current" : ""}`}>
                Contact
              </a>
              <a href={`tel:${settings?.phoneNumber || "++87(123)09876"}`} className="navigation w-nav-link mobile-phone-link">
                Phone: {settings?.phoneNumber || "++87(123)09876"}
              </a>
            </nav>
            <div className="mobile-menu-btn w-nav-button">
              <div className="mobile-menu-icon w-icon-nav-menu" />
            </div>
            <div className="header-item-right">
              <a href={`tel:${settings?.phoneNumber || "++87(123)09876"}`} className="call-link w-inline-block">
                <div className="header-item-right-wrap">
                  <div className="call-icon-wrap">
                    <img
                      loading="lazy"
                      src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6994132684f01f1608f544a4_9d291c9eb9df73e3bba59a7fda43bbc1_phn-icon.svg"
                      alt="phn-icon"
                    />
                  </div>
                  <div className="call-icon-wrap _02">
                    <img
                      loading="lazy"
                      src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6994166b1ddf3a5191791b70_arrow-02.svg"
                      alt="arrow-02"
                    />
                  </div>
                  <div className="header-item-right-text-wrap">
                    <div className="call-text">Phone Us</div>
                    <div className="call-link">{settings?.phoneNumber || "++87(123)09876"}</div>
                  </div>
                </div>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
