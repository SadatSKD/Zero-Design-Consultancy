const fs = require('fs');
const filepath = 'src/app/page.tsx';
let content = fs.readFileSync(filepath, 'utf8');

// 1. Fix portfoliosRaw query limit to 4
content = content.replace(
  'let portfoliosRaw = await Portfolio.find({ isFeatured: true }).sort({ createdAt: -1 }).limit(6).lean();',
  'let portfoliosRaw = await Portfolio.find({ isFeatured: true }).sort({ createdAt: -1 }).limit(4).lean();'
);

// 2. Fix Portfolio Desktop Grid
const portfolioDesktopOld = `                                          <div className="portfolio-item-wrap" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '24px', width: '100%' }}>
                {portfoliosRaw.map((portfolio: any, index: number) => {
                  return (
                    <div key={portfolio._id} className="portfolio-collection-list-wrapper w-dyn-list" style={{ width: '100%', maxWidth: 'none' }}>
                      <div role="list" className="portfolio-collection-list w-dyn-items">
                        <div role="listitem" className="portfolio-collection w-dyn-item">
                          <div className="portfolio-collection-wrap">
                            <div className="portfolio-collection-img-wrap" style={{ aspectRatio: '4/3', width: '100%', position: 'relative', overflow: 'hidden' }}>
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
                            <div className="portfolio-collection-text-wrap">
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
              </div>`;

const portfolioDesktopNew = `              <div className="portfolio-item-wrap">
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
              </div>`;

if (content.includes(portfolioDesktopOld)) {
  content = content.replace(portfolioDesktopOld, portfolioDesktopNew);
  console.log('Portfolio desktop grid successfully updated.');
} else {
  // Let's do a looser regex replace if exact text doesn't match due to indentation/newlines
  console.log('Exact portfolio desktop grid not found. Trying regex matching...');
  const looseRegex = /<div className="portfolio-item-wrap" style=\{\{\s*display: 'grid'[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<\/div>\s*\);\s*\}\)\}\s*<\/div>/;
  if (looseRegex.test(content)) {
    content = content.replace(looseRegex, portfolioDesktopNew);
    console.log('Portfolio desktop grid successfully updated via regex.');
  } else {
    console.error('ERROR: Could not replace portfolio desktop grid!');
  }
}

// 3. Fix Portfolio Mobile Slider
const portfolioMobileOldRegex = /<div\s+data-delay=\{4000\}\s+data-animation=\"slide\"\s+className=\"slider-2 w-slider\"\s+data-autoplay=\"true\"[\s\S]*?\{portfoliosRaw\.map\([\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<\/div>\s*\);\s*\}\)\}\s*<\/div>\s*<\/div>\s*<div className=\"left-arrow w-slider-arrow-left\">[\s\S]*?<\/div>\s*<div className=\"right-arrow w-slider-arrow-right\">[\s\S]*?<\/div>\s*<div className=\"slide-nav-2 w-slider-nav w-round w-num\" \/>\s*<\/div>/;
// Wait! Let's look at what is actually there. In the current page.tsx (around line 326-402):
const portfolioSliderSearch = `<div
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
                    return (
                      <div key={portfolio._id} className="slide-2 w-slide">
                        <div className="portfolio-collection-list-wrapper w-dyn-list" style={{ width: '100%', maxWidth: 'none' }}>
                          <div role="list" className="portfolio-collection-list w-dyn-items">
                            <div role="listitem" className="portfolio-collection w-dyn-item">
                              <div className="portfolio-collection-wrap">
                                <div className="portfolio-collection-img-wrap" style={{ aspectRatio: '4/3', width: '100%', position: 'relative', overflow: 'hidden' }}>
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
                                <div className="portfolio-collection-text-wrap">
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
              </div>`;

const portfolioSliderReplacement = `              <div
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
              </div>`;

// Clean up windows line endings and normalize spaces to make matching solid
const normalize = (str) => str.replace(/\r\n/g, '\n').replace(/\s+/g, ' ').trim();

if (normalize(content).includes(normalize(portfolioSliderSearch))) {
  console.log('Found portfolio mobile slider exactly. Replacing...');
  // We can locate the index of portfolioSliderSearch in content by normalized matching
  const normContent = normalize(content);
  const normSearch = normalize(portfolioSliderSearch);
  const startIdx = normContent.indexOf(normSearch);
  
  // Since we want to replace it safely, we can write a simple regex or substring-based search.
  // Actually, a regex that ignores whitespace makes it very easy:
  const escapeRegex = (s) => s.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
  const wsRegex = portfolioSliderSearch.split(/\s+/).map(escapeRegex).join('\\s+');
  content = content.replace(new RegExp(wsRegex), portfolioSliderReplacement);
  console.log('Portfolio mobile slider successfully updated.');
} else {
  console.error('ERROR: Could not find portfolio mobile slider exactly. Trying fallback...');
  // Let's use a regex matching that slider-2 between <section className="portfolio"> and <section className="service">
  const sectionSplit = content.split('<section className="service">');
  if (sectionSplit.length === 2) {
    const portfolioSection = sectionSplit[0];
    const updatedPortfolioSection = portfolioSection.replace(/<div\s+data-delay=\{4000\}[\s\S]*?<\/div>\s*<\/div>\s*<\/section>/, portfolioSliderReplacement + '\n            </div>\n          </div>\n        </section>');
    content = updatedPortfolioSection + '<section className="service">' + sectionSplit[1];
    console.log('Portfolio mobile slider successfully updated via section fallback.');
  } else {
    console.error('ERROR: Section fallback failed!');
  }
}

// 4. Fix Services Mobile Slider
// We need to replace the slider-2 w-slider inside the service section (between className="service" and className="awards")
const serviceSliderReplacement = `              <div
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
              </div>`;

const serviceSectionSplit = content.split('<section className="awards">');
if (serviceSectionSplit.length === 2) {
  const serviceSection = serviceSectionSplit[0];
  const serviceSectionRest = serviceSectionSplit[1];
  
  // Replace the slider inside the service section
  const updatedServiceSection = serviceSection.replace(/<div\s+data-delay=\{4000\}[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<\/section>/, serviceSliderReplacement + '\n            </div>\n          </div>\n        </section>');
  content = updatedServiceSection + '<section className="awards">' + serviceSectionRest;
  console.log('Services mobile slider successfully updated.');
} else {
  console.error('ERROR: Service section split failed!');
}

// 5. Fix Blog Mobile Slider
// We need to replace the slider-2 w-slider inside the blog section (between className="blog" and <Footer />)
const blogSliderReplacement = `              <div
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
              </div>`;

const blogSectionSplit = content.split('<Footer />');
if (blogSectionSplit.length === 2) {
  const blogSection = blogSectionSplit[0];
  const footerSection = blogSectionSplit[1];
  
  // Replace the slider inside the blog section
  const updatedBlogSection = blogSection.replace(/<div\s+data-delay=\{4000\}[\s\S]*?<\/div>\s*<\/div>\s*<\/div>\s*<\/section>/, blogSliderReplacement + '\n            </div>\n          </div>\n        </section>');
  content = updatedBlogSection + '<Footer />' + footerSection;
  console.log('Blog mobile slider successfully updated.');
} else {
  console.error('ERROR: Blog section split failed!');
}

fs.writeFileSync(filepath, content, 'utf8');
console.log('File page.tsx rewritten successfully.');
