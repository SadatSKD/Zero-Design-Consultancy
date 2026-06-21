const fs = require('fs');

const filepath = 'e:/Galib Bhai/src/app/page.tsx';
let content = fs.readFileSync(filepath, 'utf8');

// 1. Add Imports
if (!content.includes('import dbConnect')) {
  content = content.replace(
    'export default function Page() {',
    `import dbConnect from "@/lib/mongodb";
import { SiteSettings } from "@/models/SiteSettings";
import { Portfolio } from "@/models/Portfolio";

export const dynamic = "force-dynamic";

export default async function Page() {
  await dbConnect();
  let settings = (await SiteSettings.findOne().lean()) as any;
  let portfoliosRaw = await Portfolio.find({}).sort({ createdAt: -1 }).limit(4).lean();
  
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
`
  );
}

// 2. Replace Client Wrap
const clientWrapRegex = /(<div className="client-wrap">).*?(<\/div>)/gs;
content = content.replace(clientWrapRegex, (match, p1, p2) => {
  return `${p1}
                  {partnerLogos.map((logo: string, idx: number) => (
                    <img
                      key={idx}
                      loading="lazy"
                      src={logo}
                      alt="client-logo"
                      className="client-img"
                    />
                  ))}
                ${p2}`;
});

// 3. Replace Portfolio Collection
const portfolioRegex = /<div className="portfolio-row">.*?<div className="counter">/s;

// We need to replace everything inside portfolio-row EXCEPT the title.
// Actually, let's just replace the entire portfolio-item-wrap.
const portfolioItemWrapRegex = /<div className="portfolio-item-wrap">.*?<\/div>\s*<\/div>\s*<\/div>\s*<div className="portfolio-title-box">/s;

// Let's use a simpler replacement for Portfolio:
content = content.replace(/<div className="portfolio-item-wrap">.*?<div className="portfolio-title-box">/s, `<div className="portfolio-item-wrap">
                {portfoliosRaw.map((p: any, idx: number) => (
                  <div key={p._id.toString()} className={"portfolio-collection-list-wrapper w-dyn-list" + (idx % 2 !== 0 ? " _02 max-weight" : " max-weight-01")}>
                    <div role="list" className="portfolio-collection-list w-dyn-items">
                      <div role="listitem" className="portfolio-collection w-dyn-item">
                        <div className="portfolio-collection-wrap">
                          <div className="portfolio-collection-img-wrap">
                            <img
                              loading="lazy"
                              alt={p.title}
                              src={p.coverImage}
                              className="portfolio-collection-img"
                            />
                          </div>
                          <div className={"portfolio-collection-text-wrap" + (idx % 2 !== 0 ? " _02" : "")}>
                            <div className="portfolio-collection-text">
                              <a href={\`/portfolio/\${p.slug}\`} className="portfolio-collection-link w-inline-block">
                                <img
                                  loading="lazy"
                                  src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/69941a89c3bc8917e1797c64_arrow-up-right.svg"
                                  alt="arrow-up-right"
                                  className="portfolio-collection-arrow"
                                />
                              </a>
                              <div className="portfolio-collection-title-wrap">
                                <a href={\`/portfolio/\${p.slug}\`} className="portfolio-collection-title">
                                  {p.title}
                                </a>
                                <div className="portfolio-collection-sub-title">
                                  {p.category}
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="portfolio-title-box">`);

fs.writeFileSync(filepath, content, 'utf8');
console.log('Reapplied CMS modifications.');
