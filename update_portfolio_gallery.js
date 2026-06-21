const fs = require('fs');

let content = fs.readFileSync('src/app/page.tsx', 'utf8');

// The React mapping code for the desktop view
const desktopGalleryReplacement = `              <div className="portfolio-item-wrap">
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

// Extract everything from <div className="portfolio-item-wrap"> up to the slider-2 div
const desktopRegex = /<div className="portfolio-item-wrap">[\s\S]*?(?=<div\s+data-delay=\{4000\})/g;
content = content.replace(desktopRegex, desktopGalleryReplacement + '\n              ');

// For mobile slider
const mobileSliderContent = `                <div className="mask-2 w-slider-mask">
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
                </div>`;

const mobileRegex = /<div className="mask-2 w-slider-mask">[\s\S]*?(?=<\/div>\s*<div className="left-arrow-2 w-slider-arrow-left">)/g;
content = content.replace(mobileRegex, mobileSliderContent + '\n              ');

// Also update the fetch line to filter by isFeatured: true
content = content.replace(
  'let portfoliosRaw = await Portfolio.find({}).sort({ createdAt: -1 }).limit(4).lean();',
  'let portfoliosRaw = await Portfolio.find({ isFeatured: true }).sort({ createdAt: -1 }).limit(4).lean();'
);

fs.writeFileSync('src/app/page.tsx', content);
console.log('Homepage portfolio gallery successfully updated!');
