const fs = require('fs');
const filepath = 'src/app/page.tsx';

const code = `import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WebflowInitializer from "@/components/WebflowInitializer";

import dbConnect from "@/lib/mongodb";
import { SiteSettings } from "@/models/SiteSettings";
import { Portfolio } from "@/models/Portfolio";

export const dynamic = "force-dynamic";

export default async function Page() {
  await dbConnect();
  let settings = (await SiteSettings.findOne().lean()) as any;
  let portfoliosRaw = await Portfolio.find({ isFeatured: true }).sort({ createdAt: -1 }).limit(4).lean();
  
  if (!settings) settings = {};
  
  const partnerLogos = settings.partnerLogos && settings.partnerLogos.length > 0 
    ? settings.partnerLogos 
    : [
        "https://cdn.prod.website-files.com/6992f787e294936178f309fb/6996d99db86df0b4528cdcf2_logo-4.svg",
        "https://cdn.prod.website-files.com/6992f787e294936178f309fb/6996d99e03d42b083c26dc81_logo-1.svg",
        "https://cdn.prod.website-files.com/6992f787e294936178f309fb/6996d99defc6c06b2512fce0_logo-5.svg",
        "https://cdn.prod.website-files.com/6992f787e294936178f309fb/6996d99df8992da94d34f0e0_logo-3.svg",
        "https://cdn.prod.website-files.com/6992f787e294936178f309fb/6996d99e90f2b3ecffbbde75_logo-2.svg"
      ];

  return (
    <>
      <WebflowInitializer pageId="6992f788e294936178f30a36" />
      <div className="page-wrapper">
        <Header activePath="/page.tsx" />
        <section className="hero">
          <div className="w-layout-blockcontainer container w-container">
            <div className="hero-row">
              <p
                  className="hero-text"
                >
                  {settings.heroSubtitle || "From concept to completion, we specialize in blending creativity with functionality."}
                </p>
              <div
                data-w-id="ca70bdd8-97d2-49f2-9048-11cc682e13a8"
                className="hero-btn-wrap"
              >
                <div
                  data-w-id="f14c5ce3-9136-863a-1f60-57b0c48f31c7"
                  className="theme-button-wrap"
                >
                  <a
                    href="/service"
                    className="btn-link-wrap color w-inline-block"
                  >
                    <div className="btn-text-wrap-02">
                      <div className="btn-text-box">
                        <div className="button-text">Explore Our Work</div>
                        <div className="button-text">Explore Our Work</div>
                      </div>
                      <div className="btn-text-box _02">
                        <img
                          loading="lazy"
                          src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6993e87e5c9fb7ab98b7c969_bd1755aabd74c7ab98fc97a5e4c63769_arrow.svg"
                          alt="arrow"
                          className="arrow"
                        />
                        <img
                          loading="lazy"
                          src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6993e87e5c9fb7ab98b7c969_bd1755aabd74c7ab98fc97a5e4c63769_arrow.svg"
                          alt="arrow"
                          className="arrow"
                        />
                      </div>
                    </div>
                  </a>
                </div>
              </div>
              <div className="hero-title-wrap">
                <h1
                  data-w-id="eeb3abab-ac3c-a643-620d-259d35591f23"
                  className="hero-title"
                >
                  {settings.heroTitle || "Dreem Studio"}
                </h1>
              </div>
            </div>
          </div>
          <img
            src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/69941ffee1bc23a8fe3ee04e_modern-residential-district-with-green-roof-balcony-generated-by-ai%201.avif"
            loading="lazy"
            data-w-id="44f0275c-de4c-ddfc-568f-89971d64cf40"
            alt="Modern two-story house with large glass windows, wood paneling, balcony with glass railing, and landscaped yard with shrubs."
            className="hero-img"
          />
          <div className="hero-ovelay" />
        </section>
        <section
          data-w-id="95265c18-65b6-3e3b-a174-54ad0e3140cc"
          className="patner-section"
        >
          <div className="patner-container">
            <div className="patner-wrap">
              <div className="text-wrapper left-contant-wrap">
                <div className="letter-animation text-wrapper">
                  <div className="patner-exar-wrap">
                    <p
                      data-w-id="95265c18-65b6-3e3b-a174-54ad0e3140da"
                      className="patner-exar-two"
                    >
                      Where architecture meets innovation and craftsmanship
                    </p>
                  </div>
                </div>
              </div>
              <div className="ticket-wrap">
                <div
                  data-w-id="95265c18-65b6-3e3b-a174-54ad0e3140dd"
                  className="client-wrap"
                >
                  {partnerLogos && partnerLogos.map((logo: string, idx: number) => (
                    <img
                      key={\`marquee1-\${idx}\`}
                      loading="lazy"
                      src={logo}
                      alt="client-logo"
                      className="client-img"
                    />
                  ))}
                </div>
                <div className="client-wrap">
                  {partnerLogos && partnerLogos.map((logo: string, idx: number) => (
                    <img
                      key={\`marquee2-\${idx}\`}
                      loading="lazy"
                      src={logo}
                      alt="client-logo"
                      className="client-img"
                    />
                  ))}
                </div>
                <div className="client-wrap">
                  {partnerLogos && partnerLogos.map((logo: string, idx: number) => (
                    <img
                      key={\`marquee3-\${idx}\`}
                      loading="lazy"
                      src={logo}
                      alt="client-logo"
                      className="client-img"
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="about">
          <div className="w-layout-blockcontainer container w-container">
            <div className="about-row">
              <div className="abou-left">
                <div
                  data-w-id="217c8e3b-d352-a416-5c2c-1d5862d16213"
                  className="section-title-wrap"
                >
                  <div className="section-title-cirle" />
                  <div className="section-title">{settings?.aboutSubtitle || "About us"}</div>
                </div>
                <h2
                  data-w-id="161dffb8-d190-cecb-b5b1-c5ad188b7496"
                  className="about-section-title"
                >
                  {settings?.aboutTitle || "We are expert in house and office cleaning!"}
                </h2>
                <p
                  data-w-id="15995c70-64c9-d55e-60d3-2792e8f23ff4"
                  className="abou-left-text"
                >
                  {settings?.aboutText || "We’re a forward-thinking architecture firm committed to creating designs that are not only visually stunning but also environmentally responsible and functional"}
                </p>
                <a
                  data-w-id="e1a4c6e0-3100-87fd-a370-6fdc9638b190"
                  href={settings?.aboutButtonLink || "/about"}
                  className="abou-left-btn-wrap w-inline-block"
                >
                  <div className="abou-left-btn-text">{settings?.aboutButtonText || "More about us"}</div>
                  <img
                    src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/69944edb75b9e00fcbef6899_arrow-3.svg"
                    loading="lazy"
                    alt="arrow-3"
                  />
                </a>
              </div>
              <div className="abou-right">
                <div className="abou-img-wrap">
                  <img
                    src={settings?.homeImages?.aboutImg1 || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/699455725d72d57dfa658881_about-1.avif"}
                    loading="lazy"
                    data-w-id="9dd7e497-48ef-0438-3547-97076a303ed9"
                    alt="Smiling woman with short dark hair wearing wireless earbuds and a dark oversized sweatshirt, looking at her phone with her shadow cast on a gray wall behind her."
                    className="image"
                  />
                  <img
                    src={settings?.homeImages?.aboutImg2 || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/699455a81a33870b9d4fceb7_about-2.avif"}
                    loading="lazy"
                    data-w-id="5154fd43-84be-82e7-5370-10c499ed5a75"
                    alt="Modern two-story house with an illuminated balcony, outdoor seating area, fireplace, and palm trees at dusk."
                    className="about-img-two"
                  />
                </div>
                <div
                  data-w-id="2caa9f77-1594-ed4e-e08c-3a14452aa976"
                  className="counter-wrap"
                >
                  <div className="counter-item">
                    <div className="counter-item-text">{settings?.aboutStat1Num || "17"}</div>
                    <p className="counter-text">{settings?.aboutStat1Text || "Years of experience"}</p>
                  </div>
                  <div className="counter-item">
                    <div className="counter-item-text">{settings?.aboutStat2Num || "67+"}</div>
                    <p className="counter-text">{settings?.aboutStat2Text || "Expert members"}</p>
                  </div>
                  <div className="counter-item">
                    <div className="counter-item-text">{settings?.aboutStat3Num || "1M+"}</div>
                    <p className="counter-text _02">{settings?.aboutStat3Text || "Fully satisfied clients"}</p>
                  </div>
                </div>
                <img
                  src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/69953651ddb97bfe1f42f0f4_about-c.svg"
                  loading="lazy"
                  data-w-id="12174b4c-5c1d-c071-7135-9d01f95007d1"
                  alt="about-c"
                  className="about-c"
                />
              </div>
            </div>
          </div>
        </section>
        <section className="portfolio">
          <div className="w-layout-blockcontainer container w-container">
            <div className="portfolio-row">
              <div className="portfolio-title">
                <div className="portfolio-title-top">
                  <h3
                    data-w-id="279e2c1b-2eaf-ff18-f0cd-ee559f36c077"
                    className="portfolio-section-title"
                  >
                    Explore
                  </h3>
                </div>
                <div
                  data-w-id="e7fb195d-5395-b3ce-12ff-0292c176c5a6"
                  className="portfolio-title-box"
                >
                  <div className="section-title-wrap">
                    <div className="section-title-cirle" />
                    <div className="section-title">Portfolio</div>
                  </div>
                  <h3 className="portfolio-section-title">Our newest </h3>
                </div>
                <div className="portfolio-title-box _02">
                  <h3
                    data-w-id="9ecaf25c-45f0-184d-e346-9f4f97458658"
                    className="portfolio-section-title _02"
                  >
                    Projects Gallery
                  </h3>
                </div>
              </div>
              <div className="portfolio-item-wrap">
                {portfoliosRaw.map((portfolio: any, index: number) => {
                  const classNames = [
                    "portfolio-collection-list-wrapper max-weight-01 w-dyn-list",
                    "portfolio-collection-list-wrapper _02 max-weight w-dyn-list",
                    "portfolio-collection-list-wrapper w-dyn-list",
                    "portfolio-collection-list-wrapper _02 max-weight-02 w-dyn-list"
                  ];
                  return (
                    <div key={portfolio._id} className={classNames[index % 4]}>
                      <div role="list" className="portfolio-collection-list w-dyn-items">
                        <div role="listitem" className="portfolio-collection w-dyn-item">
                          <div className="portfolio-collection-wrap">
                            <div className="portfolio-collection-img-wrap">
                              <img
                                src={portfolio.imageUrl}
                                loading="lazy"
                                alt={portfolio.title}
                                className="portfolio-collection-img"
                              />
                              <div className="location-wrap">
                                <img
                                  src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/69955392cf579f46357e268e_location.svg"
                                  loading="lazy"
                                  alt="location"
                                />
                                <div className="location">{portfolio.location}</div>
                              </div>
                            </div>
                            <div className={index === 1 ? "portfolio-collection-text-wrap _02" : "portfolio-collection-text-wrap"}>
                              <div className="portfolio-collection-text">{portfolio.title}</div>
                              <a
                                href={portfolio.buttonLink || \`/portfolio/\${portfolio.slug}\`}
                                className="abou-left-btn-wrap w-inline-block"
                              >
                                <div className="abou-left-btn-text">{portfolio.buttonText || "See Full Project"}</div>
                                <img
                                  src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/69944edb75b9e00fcbef6899_arrow-3.svg"
                                  loading="lazy"
                                  alt="arrow-3"
                                />
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', marginTop: '60px', marginBottom: '20px' }}>
                <div className="theme-button-wrap">
                  <a href="/portfolio" className="btn-link-wrap color w-inline-block">
                    <div className="btn-text-wrap-02">
                      <div className="btn-text-box">
                        <div className="button-text">View All Projects</div>
                        <div className="button-text">View All Projects</div>
                      </div>
                      <div className="btn-text-box _02">
                        <img loading="lazy" src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6993e87e5c9fb7ab98b7c969_bd1755aabd74c7ab98fc97a5e4c63769_arrow.svg" alt="arrow" className="arrow" />
                        <img loading="lazy" src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6993e87e5c9fb7ab98b7c969_bd1755aabd74c7ab98fc97a5e4c63769_arrow.svg" alt="arrow" className="arrow" />
                      </div>
                    </div>
                  </a>
                </div>
              </div>
              <div
                data-delay={4000}
                data-animation="slide"
                className="slider-2 w-slider"
                data-autoplay="true"
                data-easing="ease"
                data-hide-arrows="false"
                data-disable-swipe="false"
                data-autoplay-limit={0}
                data-nav-spacing={3}
                data-duration={500}
                data-infinite="true"
              >
                <div className="mask-2 w-slider-mask">
                  {portfoliosRaw.map((portfolio: any, index: number) => {
                    const classNames = [
                      "portfolio-collection-list-wrapper max-weight-01 w-dyn-list",
                      "portfolio-collection-list-wrapper _02 max-weight w-dyn-list",
                      "portfolio-collection-list-wrapper w-dyn-list",
                      "portfolio-collection-list-wrapper _02 max-weight-02 w-dyn-list"
                    ];
                    return (
                      <div key={portfolio._id} className="slide-2 w-slide">
                        <div className={classNames[index % 4]}>
                          <div role="list" className="portfolio-collection-list w-dyn-items">
                            <div role="listitem" className="portfolio-collection w-dyn-item">
                              <div className="portfolio-collection-wrap">
                                <div className="portfolio-collection-img-wrap">
                                  <img
                                    src={portfolio.imageUrl}
                                    loading="lazy"
                                    alt={portfolio.title}
                                    className="portfolio-collection-img"
                                  />
                                  <div className="location-wrap">
                                    <img
                                      src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/69955392cf579f46357e268e_location.svg"
                                      loading="lazy"
                                      alt="location"
                                    />
                                    <div className="location">{portfolio.location}</div>
                                  </div>
                                </div>
                                <div className={index === 1 ? "portfolio-collection-text-wrap _02" : "portfolio-collection-text-wrap"}>
                                  <div className="portfolio-collection-text">{portfolio.title}</div>
                                  <a
                                    href={portfolio.buttonLink || \`/portfolio/\${portfolio.slug}\`}
                                    className="abou-left-btn-wrap w-inline-block"
                                  >
                                    <div className="abou-left-btn-text">{portfolio.buttonText || "See Full Project"}</div>
                                    <img
                                      src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/69944edb75b9e00fcbef6899_arrow-3.svg"
                                      loading="lazy"
                                      alt="arrow-3"
                                    />
                                  </a>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="left-arrow-2 w-slider-arrow-left">
                  <img
                    src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6992fa22f7a8c20d7afd8f53_91308dd43895af1d1bf6619ca98ee561_arrow-02.svg"
                    loading="lazy"
                    alt="arrow-02"
                  />
                </div>
                <div className="right-arrow-2 w-slider-arrow-right">
                  <img
                    src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/699687507bb45128560b96fc_testi-arrow-02.svg"
                    loading="lazy"
                    alt="testi-arrow-02"
                  />
                </div>
                <div className="slide-nav-2 w-slider-nav w-round w-num" />
              </div>
            </div>
          </div>
        </section>
        <section className="service">
          <div className="w-layout-blockcontainer container w-container">
            <div className="service-row">
              <div className="service-top">
                <div className="service-top-left">
                  <div
                    data-w-id="f92041ed-40a2-c4b5-1fe2-13a4666afeb0"
                    className="section-title-wrap"
                  >
                    <div className="section-title-cirle" />
                    <div className="section-title">Services</div>
                  </div>
                  <h2
                    data-w-id="b7bf8bf9-14ad-7e99-0b4d-c5956d773725"
                    className="service-section-title"
                  >
                    Architectural Services Tailored to Your Need.
                  </h2>
                </div>
                <img
                  src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/69955c8fb036a9c2d0bcd309_Architectural%20Services%20Tailored%20to%20Your%20Need.avif"
                  loading="lazy"
                  data-w-id="c478ad85-9810-bf28-9ea9-7eb128b8ef23"
                  alt="Modern white curvilinear building with large glass windows and a smooth wave-like roof design under a clear sky."
                  className="service-top-img"
                />
                <div
                  data-w-id="c5abb566-5a9b-6bf9-2b18-ab2b8955c2fe"
                  className="service-top-right"
                >
                  <img
                    src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/69943e488ae6f351bcc7fe88_Patner-img-3.avif"
                    loading="lazy"
                    alt="Patner-img-3"
                    className="service-top-right-img"
                  />
                  <p className="service-top-right-text">
                    We believe in creating meaningful, lasting connections
                    through digital innovation whether it’s
                  </p>
                </div>
              </div>
              <div className="service-item-wrap">
                <div className="service-collection w-dyn-list">
                  <div
                    role="list"
                    className="service-collection-list w-dyn-items"
                  >
                    <div
                      data-w-id="bcfc16d0-14ee-4243-9980-11d6bc18b47a"
                      role="listitem"
                      className="service-collection-item w-dyn-item"
                    >
                      <div
                        data-w-id="91a6e770-1e88-af9a-83a1-02cac152131c"
                        className="service-collection-item-left"
                      >
                        <div className="service-collection-item-left-wrap">
                          <div className="service-collection-item-left-number-wrap">
                            <div className="service-collection-item-left-number">
                              01
                            </div>
                          </div>
                          <div className="service-collection-item-left-text-wrap">
                            <a
                              href="/service/conceptual-design"
                              className="service-collection-item-left-title"
                            >
                              Conceptual Design
                            </a>
                            <p className="service-collection-item-left-text">
                              We turn ideas into reality with innovative
                              design{" "}
                            </p>
                          </div>
                        </div>
                        <div className="service-collection-item-left-tag-wrap">
                          <div className="service-collection-item-left-tag">
                            architecture
                          </div>
                          <div className="service-collection-item-left-tag">
                            Design
                          </div>
                        </div>
                      </div>
                      <div className="service-collection-item-img-wrap">
                        <img
                          src="https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69a69e85fb30eadde6cf43c9_About-Page-Title-img.jpg"
                          loading="lazy"
                          alt=""
                          sizes="(max-width: 767px) 100vw, (max-width: 991px) 727px, 939px"
                          srcSet="https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69a69e85fb30eadde6cf43c9_About-Page-Title-img-p-500.jpg 500w, https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69a69e85fb30eadde6cf43c9_About-Page-Title-img-p-800.jpg 800w, https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69a69e85fb30eadde6cf43c9_About-Page-Title-img-p-1080.jpg 1080w, https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69a69e85fb30eadde6cf43c9_About-Page-Title-img.jpg 1272w"
                          className="service-collection-item-img"
                        />
                      </div>
                    </div>
                    <div
                      data-w-id="bcfc16d0-14ee-4243-9980-11d6bc18b47a"
                      role="listitem"
                      className="service-collection-item w-dyn-item"
                    >
                      <div
                        data-w-id="91a6e770-1e88-af9a-83a1-02cac152131c"
                        className="service-collection-item-left"
                      >
                        <div className="service-collection-item-left-wrap">
                          <div className="service-collection-item-left-number-wrap">
                            <div className="service-collection-item-left-number">
                              02
                            </div>
                          </div>
                          <div className="service-collection-item-left-text-wrap">
                            <a
                              href="/service/interior-architecture"
                              className="service-collection-item-left-title"
                            >
                              Interior Architecture
                            </a>
                            <p className="service-collection-item-left-text">
                              We turn ideas into reality with innovative design
                            </p>
                          </div>
                        </div>
                        <div className="service-collection-item-left-tag-wrap">
                          <div className="service-collection-item-left-tag">
                            interiordesign
                          </div>
                          <div className="service-collection-item-left-tag">
                            archilovers
                          </div>
                        </div>
                      </div>
                      <div className="service-collection-item-img-wrap">
                        <img
                          src="https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69a69eedbff1798c0fa0d405_About-Two-Center.jpg"
                          loading="lazy"
                          alt=""
                          sizes="(max-width: 767px) 100vw, (max-width: 991px) 727px, 939px"
                          srcSet="https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69a69eedbff1798c0fa0d405_About-Two-Center-p-500.jpg 500w, \${settings?.homeImages?.aboutImg2 || 'https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69a69eedbff1798c0fa0d405_About-Two-Center-p-800.jpg'} 800w, https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69a69eedbff1798c0fa0d405_About-Two-Center.jpg 832w"
                          className="service-collection-item-img"
                        />
                      </div>
                    </div>
                    <div
                      data-w-id="bcfc16d0-14ee-4243-9980-11d6bc18b47a"
                      role="listitem"
                      className="service-collection-item w-dyn-item"
                    >
                      <div
                        data-w-id="91a6e770-1e88-af9a-83a1-02cac152131c"
                        className="service-collection-item-left"
                      >
                        <div className="service-collection-item-left-wrap">
                          <div className="service-collection-item-left-number-wrap">
                            <div className="service-collection-item-left-number">
                              03
                            </div>
                          </div>
                          <div className="service-collection-item-left-text-wrap">
                            <a
                              href="/service/urban-planning"
                              className="service-collection-item-left-title"
                            >
                              Urban Planning
                            </a>
                            <p className="service-collection-item-left-text">
                              We turn ideas into reality with innovative
                              design{" "}
                            </p>
                          </div>
                        </div>
                        <div className="service-collection-item-left-tag-wrap">
                          <div className="service-collection-item-left-tag">
                            architecture
                          </div>
                          <div className="service-collection-item-left-tag">
                            Design
                          </div>
                        </div>
                      </div>
                      <div className="service-collection-item-img-wrap">
                        <img
                          src="https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69956596cd480933112bd1cb_Design.avif"
                          loading="lazy"
                          alt="Design"
                          className="service-collection-item-img"
                        />
                      </div>
                    </div>
                    <div
                      data-w-id="bcfc16d0-14ee-4243-9980-11d6bc18b47a"
                      role="listitem"
                      className="service-collection-item w-dyn-item"
                    >
                      <div
                        data-w-id="91a6e770-1e88-af9a-83a1-02cac152131c"
                        className="service-collection-item-left"
                      >
                        <div className="service-collection-item-left-wrap">
                          <div className="service-collection-item-left-number-wrap">
                            <div className="service-collection-item-left-number">
                              04
                            </div>
                          </div>
                          <div className="service-collection-item-left-text-wrap">
                            <a
                              href="/service/renovations-restorations"
                              className="service-collection-item-left-title"
                            >
                              Renovations &amp; Restorations
                            </a>
                            <p className="service-collection-item-left-text">
                              We turn ideas into reality with innovative design
                            </p>
                          </div>
                        </div>
                        <div className="service-collection-item-left-tag-wrap">
                          <div className="service-collection-item-left-tag">
                            architecture
                          </div>
                          <div className="service-collection-item-left-tag">
                            Design
                          </div>
                        </div>
                      </div>
                      <div className="service-collection-item-img-wrap">
                        <img
                          src="https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69a69f112afb6f947d5cfd19_About-Two-Right-img.jpg"
                          loading="lazy"
                          alt=""
                          className="service-collection-item-img"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                data-delay={4000}
                data-animation="slide"
                className="slider-2 w-slider"
                data-autoplay="true"
                data-easing="ease"
                data-hide-arrows="false"
                data-disable-swipe="false"
                data-autoplay-limit={0}
                data-nav-spacing={3}
                data-duration={500}
                data-infinite="true"
              >
                <div className="mask-2 w-slider-mask">
                  <div className="slide-2 w-slide">
                    <div className="service-collection w-dyn-list">
                      <div role="list" className="service-collection-list w-dyn-items">
                        <div
                          data-w-id="913a560d-eb2f-013b-029e-7623b7a19ebb"
                          role="listitem"
                          className="service-collection-item w-dyn-item"
                        >
                          <div
                            data-w-id="913a560d-eb2f-013b-029e-7623b7a19ebc"
                            className="service-collection-item-left"
                          >
                            <div className="service-collection-item-left-wrap">
                              <div className="service-collection-item-left-number-wrap">
                                <div className="service-collection-item-left-number">
                                  01
                                </div>
                              </div>
                              <div className="service-collection-item-left-text-wrap">
                                <a
                                  href="/service/conceptual-design"
                                  className="service-collection-item-left-title"
                                >
                                  Conceptual Design
                                </a>
                                <p className="service-collection-item-left-text">
                                  We turn ideas into reality with innovative design{" "}
                                </p>
                              </div>
                            </div>
                            <div className="service-collection-item-left-tag-wrap">
                              <div className="service-collection-item-left-tag">
                                architecture
                              </div>
                              <div className="service-collection-item-left-tag">
                                Design
                              </div>
                            </div>
                          </div>
                          <div className="service-collection-item-img-wrap">
                            <img
                              src="https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69a69e85fb30eadde6cf43c9_About-Page-Title-img.jpg"
                              loading="lazy"
                              alt=""
                              sizes="(max-width: 767px) 100vw, (max-width: 991px) 727px, 939px"
                              srcSet="https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69a69e85fb30eadde6cf43c9_About-Page-Title-img-p-500.jpg 500w, https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69a69e85fb30eadde6cf43c9_About-Page-Title-img-p-800.jpg 800w, https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69a69e85fb30eadde6cf43c9_About-Page-Title-img-p-1080.jpg 1080w, https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69a69e85fb30eadde6cf43c9_About-Page-Title-img.jpg 1272w"
                              className="service-collection-item-img"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="slide-2 w-slide">
                    <div className="service-collection w-dyn-list">
                      <div role="list" className="service-collection-list w-dyn-items">
                        <div
                          data-w-id="034cf0f6-2dc8-929f-a1d0-e2ea19618b80"
                          role="listitem"
                          className="service-collection-item w-dyn-item"
                        >
                          <div
                            data-w-id="034cf0f6-2dc8-929f-a1d0-e2ea19618b81"
                            className="service-collection-item-left"
                          >
                            <div className="service-collection-item-left-wrap">
                              <div className="service-collection-item-left-number-wrap">
                                <div className="service-collection-item-left-number">
                                  02
                                </div>
                              </div>
                              <div className="service-collection-item-left-text-wrap">
                                <a
                                  href="/service/interior-architecture"
                                  className="service-collection-item-left-title"
                                >
                                  Interior Architecture
                                </a>
                                <p className="service-collection-item-left-text">
                                  We turn ideas into reality with innovative design
                                </p>
                              </div>
                            </div>
                            <div className="service-collection-item-left-tag-wrap">
                              <div className="service-collection-item-left-tag">
                                interiordesign
                              </div>
                              <div className="service-collection-item-left-tag">
                                archilovers
                              </div>
                            </div>
                          </div>
                          <div className="service-collection-item-img-wrap">
                            <img
                              src="https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69a69eedbff1798c0fa0d405_About-Two-Center.jpg"
                              loading="lazy"
                              alt=""
                              sizes="(max-width: 767px) 100vw, (max-width: 991px) 727px, 939px"
                              srcSet="https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69a69eedbff1798c0fa0d405_About-Two-Center-p-500.jpg 500w, https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69a69eedbff1798c0fa0d405_About-Two-Center-p-800.jpg 800w, https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69a69eedbff1798c0fa0d405_About-Two-Center.jpg 832w"
                              className="service-collection-item-img"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="slide-2 w-slide">
                    <div className="service-collection w-dyn-list">
                      <div role="list" className="service-collection-list w-dyn-items">
                        <div
                          data-w-id="0c96a526-923a-b42a-f10e-69963212f3b8"
                          role="listitem"
                          className="service-collection-item w-dyn-item"
                        >
                          <div
                            data-w-id="0c96a526-923a-b42a-f10e-69963212f3b9"
                            className="service-collection-item-left"
                          >
                            <div className="service-collection-item-left-wrap">
                              <div className="service-collection-item-left-number-wrap">
                                <div className="service-collection-item-left-number">
                                  03
                                </div>
                              </div>
                              <div className="service-collection-item-left-text-wrap">
                                <a
                                  href="/service/urban-planning"
                                  className="service-collection-item-left-title"
                                >
                                  Urban Planning
                                </a>
                                <p className="service-collection-item-left-text">
                                  We turn ideas into reality with innovative design{" "}
                                </p>
                              </div>
                            </div>
                            <div className="service-collection-item-left-tag-wrap">
                              <div className="service-collection-item-left-tag">
                                architecture
                              </div>
                              <div className="service-collection-item-left-tag">
                                Design
                              </div>
                            </div>
                          </div>
                          <div className="service-collection-item-img-wrap">
                            <img
                              src="https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69956596cd480933112bd1cb_Design.avif"
                              loading="lazy"
                              alt="Design"
                              className="service-collection-item-img"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="slide-2 w-slide">
                    <div className="service-collection w-dyn-list">
                      <div role="list" className="service-collection-list w-dyn-items">
                        <div
                          data-w-id="a60c8b6f-4c21-2c14-3861-8cc0f55fa946"
                          role="listitem"
                          className="service-collection-item w-dyn-item"
                        >
                          <div
                            data-w-id="a60c8b6f-4c21-2c14-3861-8cc0f55fa947"
                            className="service-collection-item-left"
                          >
                            <div className="service-collection-item-left-wrap">
                              <div className="service-collection-item-left-number-wrap">
                                <div className="service-collection-item-left-number">
                                  04
                                </div>
                              </div>
                              <div className="service-collection-item-left-text-wrap">
                                <a
                                  href="/service/renovations-restorations"
                                  className="service-collection-item-left-title"
                                >
                                  Renovations &amp; Restorations
                                </a>
                                <p className="service-collection-item-left-text">
                                  We turn ideas into reality with innovative design
                                </p>
                              </div>
                            </div>
                            <div className="service-collection-item-left-tag-wrap">
                              <div className="service-collection-item-left-tag">
                                architecture
                              </div>
                              <div className="service-collection-item-left-tag">
                                Design
                              </div>
                            </div>
                          </div>
                          <div className="service-collection-item-img-wrap">
                            <img
                              src="https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69a69f112afb6f947d5cfd19_About-Two-Right-img.jpg"
                              loading="lazy"
                              alt=""
                              className="service-collection-item-img"
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="left-arrow w-slider-arrow-left">
                  <img
                    src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6992fa22f7a8c20d7afd8f53_91308dd43895af1d1bf6619ca98ee561_arrow-02.svg"
                    loading="lazy"
                    alt="arrow-02"
                  />
                </div>
                <div className="right-arrow w-slider-arrow-right">
                  <img
                    src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/699687507bb45128560b96fc_testi-arrow-02.svg"
                    loading="lazy"
                    alt="testi-arrow-02"
                  />
                </div>
                <div className="slide-nav-2 w-slider-nav w-round w-num" />
              </div>
            </div>
          </div>
        </section>
        <section className="awards">
          <div className="w-layout-blockcontainer container w-container">
            <div className="awards-row">
              <div className="awards-title">
                <div className="awards-title-top">
                  <h3
                    data-w-id="c10ed960-c4b5-13aa-ca47-261db085f931"
                    className="awards-section-title"
                  >
                    Award Winning
                  </h3>
                </div>
                <div
                  data-w-id="c10ed960-c4b5-13aa-ca47-261db085f933"
                  className="portfolio-title-box"
                >
                  <div className="section-title-wrap">
                    <div className="section-title-cirle" />
                    <div className="section-title">Awards</div>
                  </div>
                  <h3 className="awards-section-title">Designs Backed</h3>
                </div>
                <div className="portfolio-title-box _02">
                  <h3
                    data-w-id="c10ed960-c4b5-13aa-ca47-261db085f93b"
                    className="awards-section-title _02"
                  >
                    Projects Gallery
                  </h3>
                </div>
              </div>
              <div className="awards-item-wrap">
                <div className="awards-item-left">
                  <img
                    className="awards-img"
                    src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/69958c8e36c45fc42ac0ec91_Awards-Img-1.avif"
                    alt="Modern concrete house with curved architecture and large glass windows overlooking a sandy beach and rocky shore at foggy sunrise."
                    sizes="100vw"
                    data-w-id="5175107d-ed3c-be5a-76e0-59b4d0d8c8a6"
                    loading="lazy"
                    srcSet="https://cdn.prod.website-files.com/6992f787e294936178f309fb/69958c8e36c45fc42ac0ec91_Awards-Img-1-p-500.avif 500w, https://cdn.prod.website-files.com/6992f787e294936178f309fb/69958c8e36c45fc42ac0ec91_Awards-Img-1.avif 608w"
                  />
                  <img
                    src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/69958d2823887fcfead13cc1_Awards-Img-2.avif"
                    loading="lazy"
                    data-w-id="8b7cc731-4388-7393-fe6f-d4a76826b619"
                    alt="Modern multi-level house exterior at dusk with illuminated windows and outdoor lighting."
                    className="awards-img _02"
                  />
                </div>
                <div className="awards-item-right">
                  <div
                    data-w-id="51fd7147-0ad5-53c7-2647-0594023d6bee"
                    className="awards-item-box"
                  >
                    <div className="awards-item">
                      <div className="awards-item-title-wrap">
                        <div
                          id="w-node-_823bcb6b-275b-224c-6383-bfd7c71312f1-78f30a36"
                          className="awards-item-title"
                        >
                          AIA National Design Award
                        </div>
                      </div>
                      <div className="awards-item-text-wrap">
                        <div className="awards-item-title year">2024</div>
                        <div className="awards-item-text-box">
                          <p className="awards-item-text">Architecture</p>
                        </div>
                      </div>
                    </div>
                    <div className="awards-item">
                      <div className="awards-item-title-wrap">
                        <div
                          id="w-node-_7f5bd032-bb68-1f22-424f-c9fdee886555-78f30a36"
                          className="awards-item-title"
                        >
                          LEED Platinum Certification
                        </div>
                      </div>
                      <div className="awards-item-text-wrap">
                        <div className="awards-item-title year">2023</div>
                        <div className="awards-item-text-box">
                          <p className="awards-item-text">EcoVerde</p>
                        </div>
                      </div>
                    </div>
                    <div className="awards-item">
                      <div className="awards-item-title-wrap">
                        <div
                          id="w-node-b3d02408-3c4a-0bfd-6b30-8ce7e3c26eff-78f30a36"
                          className="awards-item-title"
                        >
                          World Architecture Festival – Best Concept Design
                        </div>
                      </div>
                      <div className="awards-item-text-wrap">
                        <div className="awards-item-title year">2022</div>
                        <div className="awards-item-text-box">
                          <p className="awards-item-text">Architecture</p>
                        </div>
                      </div>
                    </div>
                    <div className="awards-item">
                      <div className="awards-item-title-wrap">
                        <div
                          id="w-node-_254d70b6-3c80-a455-3411-a27df6a3242f-78f30a36"
                          className="awards-item-title"
                        >
                          Dezeen Awards – Best Civic Project
                        </div>
                      </div>
                      <div className="awards-item-text-wrap">
                        <div className="awards-item-title year">2022</div>
                        <div className="awards-item-text-box">
                          <p className="awards-item-text">Interior</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="awards-item-bottom">
                    <div
                      data-w-id="8a51417b-4ee6-7a56-a34c-80c6bd028cdc"
                      className="awards-item-buttom"
                    >
                      <div className="awards-item-buttom-17">
                        <div className="awards-item-buttom-17-text">17</div>
                      </div>
                      <div className="awards-item-buttom-text">
                        years of experience
                      </div>
                    </div>
                    <div
                      data-w-id="a66cbfa2-0cca-bcd6-4ae1-7d4e4dee506c"
                      className="awards-item-bottom-text-wrap"
                    >
                      <img
                        src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/69959ec05cae166f3b7aff3a_S%20M%20Asib%20Uddin.svg"
                        loading="lazy"
                        alt="S M Asib Uddin"
                      />
                      <p className="awards-item-bottom-text">
                        Building gorgeous spaces that combine excellence,
                        purpose, and inspiration.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="testimonial">
          <div className="w-layout-blockcontainer container w-container">
            <div className="testimonial-row">
              <div className="testimonial-left">
                <img
                  src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6995a676fac8b4b87bd2b2c7_modern-house-isolated-side-view-3d-very-realistic-image-ai-generated-art%201.avif"
                  loading="lazy"
                  data-w-id="106c7251-6bd9-9860-1c0a-03f3ae96ad20"
                  alt="Modern two-story house with large glass windows, a balcony with wooden ceiling, and surrounding greenery."
                  className="testimonial-left-img"
                />
              </div>
              <div className="testimonial-right">
                <div
                  data-delay={4000}
                  data-animation="slide"
                  className="slider w-slider"
                  data-autoplay="false"
                  data-easing="ease"
                  data-hide-arrows="false"
                  data-disable-swipe="false"
                  data-w-id="f1378eb0-3f36-815a-23d1-21b0b7685d8a"
                  data-autoplay-limit={0}
                  data-nav-spacing={3}
                  data-duration={500}
                  data-infinite="true"
                >
                  <div className="mask w-slider-mask">
                    <div className="slide w-slide">
                      <div className="testimonials-right-item">
                        <div className="testimonials-name-wrap">
                          <img
                            loading="lazy"
                            src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6995a8942da23dab75a99585_testi-1.avif"
                            alt="Portrait of a young man with dark curly hair, beard, and mustache, wearing a light-colored top against a neutral background."
                            className="testimonials-img-wrap"
                          />
                          <div className="testimonials-name-box">
                            <div className="testimonials-name">David Lane</div>
                            <p className="testimonials-name-text">
                              CEO at FintechX
                            </p>
                          </div>
                        </div>
                        <p className="testimonials-text">
                          Working with Witter Agency was a game-changer for our
                          business. Their web redesign and digital marketing
                          strategies helped us double our online sales in just 6
                          months. We couldn’t be happier with the results!
                        </p>
                        <div className="star-wrap">
                          <img
                            src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6995ac64c6e29ec4f651cdd4_star.svg"
                            loading="lazy"
                            alt="star"
                          />
                          <img
                            src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6995ac64c6e29ec4f651cdd4_star.svg"
                            loading="lazy"
                            alt="star"
                          />
                          <img
                            src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6995ac64c6e29ec4f651cdd4_star.svg"
                            loading="lazy"
                            alt="star"
                          />
                          <img
                            src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6995ac64c6e29ec4f651cdd4_star.svg"
                            loading="lazy"
                            alt="star"
                          />
                          <img
                            src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6995ac64c6e29ec4f651cdd4_star.svg"
                            loading="lazy"
                            alt="star"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="slide w-slide">
                      <div className="testimonials-right-item">
                        <div className="testimonials-name-wrap">
                          <img
                            loading="lazy"
                            src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6995a8942da23dab75a99585_testi-1.avif"
                            alt="Portrait of a young man with dark curly hair, beard, and mustache, wearing a light-colored top against a neutral background."
                            className="testimonials-img-wrap"
                          />
                          <div className="testimonials-name-box">
                            <div className="testimonials-name">David Lane</div>
                            <p className="testimonials-name-text">
                              CEO at FintechX
                            </p>
                          </div>
                        </div>
                        <p className="testimonials-text">
                          Working with Witter Agency was a game-changer for our
                          business. Their web redesign and digital marketing
                          strategies helped us double our online sales in just 6
                          months. We couldn’t be happier with the results!
                        </p>
                        <div className="star-wrap">
                          <img
                            src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6995ac64c6e29ec4f651cdd4_star.svg"
                            loading="lazy"
                            alt="star"
                          />
                          <img
                            src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6995ac64c6e29ec4f651cdd4_star.svg"
                            loading="lazy"
                            alt="star"
                          />
                          <img
                            src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6995ac64c6e29ec4f651cdd4_star.svg"
                            loading="lazy"
                            alt="star"
                          />
                          <img
                            src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6995ac64c6e29ec4f651cdd4_star.svg"
                            loading="lazy"
                            alt="star"
                          />
                          <img
                            src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6995ac64c6e29ec4f651cdd4_star.svg"
                            loading="lazy"
                            alt="star"
                          />
                        </div>
                      </div>
                    </div>
                    <div className="slide w-slide">
                      <div className="testimonials-right-item">
                        <div className="testimonials-name-wrap">
                          <img
                            loading="lazy"
                            src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6995a8942da23dab75a99585_testi-1.avif"
                            alt="Portrait of a young man with dark curly hair, beard, and mustache, wearing a light-colored top against a neutral background."
                            className="testimonials-img-wrap"
                          />
                          <div className="testimonials-name-box">
                            <div className="testimonials-name">David Lane</div>
                            <p className="testimonials-name-text">
                              CEO at FintechX
                            </p>
                          </div>
                        </div>
                        <p className="testimonials-text">
                          Working with Witter Agency was a game-changer for our
                          business. Their web redesign and digital marketing
                          strategies helped us double our online sales in just 6
                          months. We couldn’t be happier with the results!
                        </p>
                        <div className="star-wrap">
                          <img
                            src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6995ac64c6e29ec4f651cdd4_star.svg"
                            loading="lazy"
                            alt="star"
                          />
                          <img
                            src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6995ac64c6e29ec4f651cdd4_star.svg"
                            loading="lazy"
                            alt="star"
                          />
                          <img
                            src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6995ac64c6e29ec4f651cdd4_star.svg"
                            loading="lazy"
                            alt="star"
                          />
                          <img
                            src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6995ac64c6e29ec4f651cdd4_star.svg"
                            loading="lazy"
                            alt="star"
                          />
                          <img
                            src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6995ac64c6e29ec4f651cdd4_star.svg"
                            loading="lazy"
                            alt="star"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="left-arrow w-slider-arrow-left">
                    <img
                      src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6992fa22f7a8c20d7afd8f53_91308dd43895af1d1bf6619ca98ee561_arrow-02.svg"
                      loading="lazy"
                      alt="arrow-02"
                    />
                  </div>
                  <div className="right-arrow w-slider-arrow-right">
                    <img
                      src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/699687507bb45128560b96fc_testi-arrow-02.svg"
                      loading="lazy"
                      alt="testi-arrow-02"
                    />
                  </div>
                  <div className="slide-nav w-slider-nav w-round w-num" />
                </div>
                <img
                  src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/69953651ddb97bfe1f42f0f4_about-c.svg"
                  loading="lazy"
                  alt="about-c"
                  className="about-c _02"
                />
              </div>
            </div>
          </div>
        </section>
        <section className="big-text">
          <div className="w-layout-blockcontainer container w-container">
            <div className="big-text-row">
              <div
                data-w-id="23b4418c-2285-f980-5468-ef82876664ab"
                className="big-title-wrap"
              >
                <h2 data-w-id="ad704f62-21ef-12a0-babf-e8cb2f64db50" className="big-title">
                  Architecture &amp; interior
                </h2>
                <h2 data-w-id="f994591a-9666-ce56-c182-d2a94c2f729d" className="big-title">
                  Architecture &amp; interior
                </h2>
                <h2 className="big-title">
                  Architecture &amp; interior
                </h2>
                <h2 className="big-title">
                  Architecture &amp; interior
                </h2>
                <h2 className="big-title">
                  Architecture &amp; interior
                </h2>
                <h2 className="big-title">
                  Architecture &amp; interior
                </h2>
                <h2 className="big-title">
                  Architecture &amp; interior
                </h2>
                <h2 className="big-title">
                  Architecture &amp; interior
                </h2>
              </div>
              <div
                data-w-id="6dcb9b93-17df-9c46-c57e-5e14075c2e04"
                className="big-img-wrap"
              >
                <img
                  src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6996920c007ddcbd07ba296d_big-img.avif"
                  loading="lazy"
                  alt="Modern building with curved white roof and large glass windows glowing warmly against a dark cloudy sky."
                  className="big-img"
                />
                <img
                  src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6996927d726ee430097976ec_big-img-2.avif"
                  loading="lazy"
                  alt="Modern glass house perched on a cliff overlooking the ocean at sunset."
                  className="big-img _02"
                />
              </div>
            </div>
          </div>
        </section>
        <section className="blog">
          <div className="w-layout-blockcontainer container w-container">
            <div className="blog-row _02">
              <div className="blog-title">
                <div
                  data-w-id="9ca5eb34-adb1-b565-95ee-6c2177c39c8f"
                  className="blog-title-box"
                >
                  <div className="section-title-wrap">
                    <div className="section-title-cirle" />
                    <div className="section-title">Insights</div>
                  </div>
                  <h3 className="awards-section-title">Latest</h3>
                </div>
                <div className="portfolio-title-box _02">
                  <h3
                    data-w-id="9ca5eb34-adb1-b565-95ee-6c2177c39c97"
                    className="awards-section-title _02"
                  >
                    Thought from
                  </h3>
                </div>
                <div className="portfolio-title-box _02">
                  <h3
                    data-w-id="9bb5cb6e-3a0a-f6c7-f65a-02af76afc849"
                    className="awards-section-title _02"
                  >
                    The Studio
                  </h3>
                </div>
              </div>
              <div className="blog-item-wrap">
                <div className="blog-collection-list-wrapper w-dyn-list">
                  <div role="list" className="blog-collection-list w-dyn-items">
                    <div role="listitem" className="blog-collection w-dyn-item">
                      <div
                        data-w-id="5a6d8539-6748-863f-abeb-676885a73c16"
                        className="blog-collection-wrap"
                      >
                        <div className="blog-collection-img-wrap">
                          <img
                            src="https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69969b0d9f614702ad1e4f4c_blog-1.avif"
                            loading="lazy"
                            alt=""
                            sizes="(max-width: 767px) 100vw, (max-width: 991px) 727px, 939px"
                            srcSet="https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69969b0d9f614702ad1e4f4c_blog-1-p-500.avif 500w, https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69969b0d9f614702ad1e4f4c_blog-1.avif 832w"
                            className="blog-collection-img"
                          />
                        </div>
                        <div className="blog-collection-text-wrap">
                          <div className="blog-collection-date-wrap">
                            <div className="blog-collection-date">
                              October 5, 2026
                            </div>
                            <div className="blog-collection-tag">
                              Architecture
                            </div>
                          </div>
                          <a
                            href="/blog/top-5-modern-architecture-trends-in-2025"
                            className="blog-collection-title"
                          >
                            Top 5 Modern Architecture Trends in 2025
                          </a>
                        </div>
                      </div>
                    </div>
                    <div role="listitem" className="blog-collection w-dyn-item">
                      <div
                        data-w-id="5a6d8539-6748-863f-abeb-676885a73c16"
                        className="blog-collection-wrap"
                      >
                        <div className="blog-collection-img-wrap">
                          <img
                            src="https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69969b810a7a2f2946486c27_blog-2.avif"
                            loading="lazy"
                            alt=""
                            sizes="(max-width: 767px) 100vw, (max-width: 991px) 727px, 939px"
                            srcSet="https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69969b810a7a2f2946486c27_blog-2-p-500.avif 500w, https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69969b810a7a2f2946486c27_blog-2.avif 832w"
                            className="blog-collection-img"
                          />
                        </div>
                        <div className="blog-collection-text-wrap">
                          <div className="blog-collection-date-wrap">
                            <div className="blog-collection-date">
                              October 4, 2026
                            </div>
                            <div className="blog-collection-tag">Wellbeing</div>
                          </div>
                          <a
                            href="/blog/how-architecture-impacts-mental-wellbeing"
                            className="blog-collection-title"
                          >
                            How Architecture Impacts Mental Wellbeing
                          </a>
                        </div>
                      </div>
                    </div>
                    <div role="listitem" className="blog-collection w-dyn-item">
                      <div
                        data-w-id="5a6d8539-6748-863f-abeb-676885a73c16"
                        className="blog-collection-wrap"
                      >
                        <div className="blog-collection-img-wrap">
                          <img
                            src="https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69969ba41f5a252f22846bc1_blog-3.avif"
                            loading="lazy"
                            alt=""
                            sizes="(max-width: 767px) 100vw, (max-width: 991px) 727px, 939px"
                            srcSet="https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69969ba41f5a252f22846bc1_blog-3-p-500.avif 500w, https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69969ba41f5a252f22846bc1_blog-3.avif 832w"
                            className="blog-collection-img"
                          />
                        </div>
                        <div className="blog-collection-text-wrap">
                          <div className="blog-collection-date-wrap">
                            <div className="blog-collection-date">
                              October 3, 2026
                            </div>
                            <div className="blog-collection-tag">Award</div>
                          </div>
                          <a
                            href="/blog/the-story-of-our-award-winning-project"
                            className="blog-collection-title"
                          >
                            The Story of Our Award Winning Project
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <div
                data-delay={4000}
                data-animation="slide"
                className="slider-2 w-slider"
                data-autoplay="true"
                data-easing="ease"
                data-hide-arrows="false"
                data-disable-swipe="false"
                data-autoplay-limit={0}
                data-nav-spacing={3}
                data-duration={500}
                data-infinite="true"
              >
                <div className="mask-2 w-slider-mask">
                  <div className="slide-2 w-slide">
                    <div className="blog-collection-list-wrapper w-dyn-list">
                      <div role="list" className="blog-collection-list w-dyn-items">
                        <div role="listitem" className="blog-collection w-dyn-item">
                          <div
                            data-w-id="e457c7d5-263b-1f18-98ce-1c3fd5232aac"
                            className="blog-collection-wrap"
                          >
                            <div className="blog-collection-img-wrap">
                              <img
                                src="https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69969b0d9f614702ad1e4f4c_blog-1.avif"
                                loading="lazy"
                                alt=""
                                sizes="(max-width: 767px) 100vw, (max-width: 991px) 727px, 939px"
                                srcSet="https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69969b0d9f614702ad1e4f4c_blog-1-p-500.avif 500w, https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69969b0d9f614702ad1e4f4c_blog-1.avif 832w"
                                className="blog-collection-img"
                              />
                            </div>
                            <div className="blog-collection-text-wrap">
                              <div className="blog-collection-date-wrap">
                                <div className="blog-collection-date">
                                  October 5, 2026
                                </div>
                                <div className="blog-collection-tag">
                                  Architecture
                                </div>
                              </div>
                              <a
                                href="/blog/top-5-modern-architecture-trends-in-2025"
                                className="blog-collection-title"
                              >
                                Top 5 Modern Architecture Trends in 2025
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="slide-2 w-slide">
                    <div className="blog-collection-list-wrapper w-dyn-list">
                      <div role="list" className="blog-collection-list w-dyn-items">
                        <div role="listitem" className="blog-collection w-dyn-item">
                          <div
                            data-w-id="b3e9d56e-bed2-19ec-a619-b5daf0c9018e"
                            className="blog-collection-wrap"
                          >
                            <div className="blog-collection-img-wrap">
                              <img
                                src="https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69969b810a7a2f2946486c27_blog-2.avif"
                                loading="lazy"
                                alt=""
                                sizes="(max-width: 767px) 100vw, (max-width: 991px) 727px, 939px"
                                srcSet="https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69969b810a7a2f2946486c27_blog-2-p-500.avif 500w, https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69969b810a7a2f2946486c27_blog-2.avif 832w"
                                className="blog-collection-img"
                              />
                            </div>
                            <div className="blog-collection-text-wrap">
                              <div className="blog-collection-date-wrap">
                                <div className="blog-collection-date">
                                  October 4, 2026
                                </div>
                                <div className="blog-collection-tag">Wellbeing</div>
                              </div>
                              <a
                                href="/blog/how-architecture-impacts-mental-wellbeing"
                                className="blog-collection-title"
                              >
                                How Architecture Impacts Mental Wellbeing
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="slide-2 w-slide">
                    <div className="blog-collection-list-wrapper w-dyn-list">
                      <div role="list" className="blog-collection-list w-dyn-items">
                        <div role="listitem" className="blog-collection w-dyn-item">
                          <div
                            data-w-id="86328807-168a-3e35-7a42-0f7427b2cf03"
                            className="blog-collection-wrap"
                          >
                            <div className="blog-collection-img-wrap">
                              <img
                                src="https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69969ba41f5a252f22846bc1_blog-3.avif"
                                loading="lazy"
                                alt=""
                                sizes="(max-width: 767px) 100vw, (max-width: 991px) 727px, 939px"
                                srcSet="https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69969ba41f5a252f22846bc1_blog-3-p-500.avif 500w, https://cdn.prod.website-files.com/6995413c8b84463cfd35fc18/69969ba41f5a252f22846bc1_blog-3.avif 832w"
                                className="blog-collection-img"
                              />
                            </div>
                            <div className="blog-collection-text-wrap">
                              <div className="blog-collection-date-wrap">
                                <div className="blog-collection-date">
                                  October 3, 2026
                                </div>
                                <div className="blog-collection-tag">Award</div>
                              </div>
                              <a
                                href="/blog/the-story-of-our-award-winning-project"
                                className="blog-collection-title"
                              >
                                The Story of Our Award Winning Project
                              </a>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="left-arrow w-slider-arrow-left">
                  <img
                    src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/6992fa22f7a8c20d7afd8f53_91308dd43895af1d1bf6619ca98ee561_arrow-02.svg"
                    loading="lazy"
                    alt="arrow-02"
                  />
                </div>
                <div className="right-arrow w-slider-arrow-right">
                  <img
                    src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/699687507bb45128560b96fc_testi-arrow-02.svg"
                    loading="lazy"
                    alt="testi-arrow-02"
                  />
                </div>
                <div className="slide-nav-2 w-slider-nav w-round w-num" />
              </div>
            </div>
          </div>
        </section>
        <Footer />
      </div>
    </>
  );
}
`;

fs.writeFileSync(filepath, code, 'utf8');
console.log('Fully reconstructed page.tsx written successfully.');
