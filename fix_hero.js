const fs = require('fs');

const filepath = 'e:/Galib Bhai/src/app/page.tsx';
let content = fs.readFileSync(filepath, 'utf8');

// Replace Hero Title
content = content.replace(
  /<h1\s+data-w-id="eeb3abab-ac3c-a643-620d-259d35591f23"\s+className="hero-title"\s*>\s*Dreem Studio\s*<\/h1>/s,
  `<h1
                  data-w-id="eeb3abab-ac3c-a643-620d-259d35591f23"
                  className="hero-title"
                >
                  {settings.heroTitle || "Dreem Studio"}
                </h1>`
);

// Replace Hero Subtitle
content = content.replace(
  /<p\s+data-w-id="624dcba8-bc1c-99d6-e263-df33038ceaa1"\s+className="hero-text"\s*>\s*From concept to completion, we specialize in blending creativity\s*with functionality.\s*<\/p>/s,
  `<p
                  data-w-id="624dcba8-bc1c-99d6-e263-df33038ceaa1"
                  className="hero-text"
                >
                  {settings.heroSubtitle || "From concept to completion, we specialize in blending creativity with functionality."}
                </p>`
);

// Replace Hero Image
content = content.replace(
  /<img\s*src="https:\/\/cdn\.prod\.website-files\.com\/6992f787e294936178f309fb\/69941ffee1bc23a8fe3ee04e_modern-residential-district-with-green-roof-balcony-generated-by-ai%201\.avif"\s*loading="lazy"\s*sizes="\(max-width: 479px\) 92vw, \(max-width: 767px\) 95vw, 96vw"\s*srcSet="https:\/\/cdn\.prod\.website-files\.com\/6992f787e294936178f309fb\/69941ffee1bc23a8fe3ee04e_modern-residential-district-with-green-roof-balcony-generated-by-ai%201-p-500\.avif 500w, https:\/\/cdn\.prod\.website-files\.com\/6992f787e294936178f309fb\/69941ffee1bc23a8fe3ee04e_modern-residential-district-with-green-roof-balcony-generated-by-ai%201-p-800\.avif 800w, https:\/\/cdn\.prod\.website-files\.com\/6992f787e294936178f309fb\/69941ffee1bc23a8fe3ee04e_modern-residential-district-with-green-roof-balcony-generated-by-ai%201-p-1080\.avif 1080w, https:\/\/cdn\.prod\.website-files\.com\/6992f787e294936178f309fb\/69941ffee1bc23a8fe3ee04e_modern-residential-district-with-green-roof-balcony-generated-by-ai%201-p-1600\.avif 1600w, https:\/\/cdn\.prod\.website-files\.com\/6992f787e294936178f309fb\/69941ffee1bc23a8fe3ee04e_modern-residential-district-with-green-roof-balcony-generated-by-ai%201-p-2000\.avif 2000w, https:\/\/cdn\.prod\.website-files\.com\/6992f787e294936178f309fb\/69941ffee1bc23a8fe3ee04e_modern-residential-district-with-green-roof-balcony-generated-by-ai%201\.avif 2500w"\s*alt="hero"\s*className="hero-img"\s*\/>/s,
  `<img
            src={settings.heroImageUrl || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/69941ffee1bc23a8fe3ee04e_modern-residential-district-with-green-roof-balcony-generated-by-ai%201.avif"}
            loading="lazy"
            alt="hero"
            className="hero-img"
          />`
);

// Replace About Text
content = content.replace(
  /<p\s+className="about-text"\s*>\s*We’re a forward-thinking architecture firm committed to creating\s*designs that are not only visually stunning but also environmentally\s*responsible and functional\s*<\/p>/s,
  `<p className="about-text">
                    {settings.aboutText || "We’re a forward-thinking architecture firm committed to creating designs that are not only visually stunning but also environmentally responsible and functional"}
                  </p>`
);

// Replace Partner Text
content = content.replace(
  /<p\s+className="client-title-text"\s*>\s*Where architecture meets innovation and craftsmanship\s*<\/p>/s,
  `<p className="client-title-text">
                        {settings.partnerText || "Where architecture meets innovation and craftsmanship"}
                      </p>`
);


fs.writeFileSync(filepath, content, 'utf8');
console.log('Fixed hero strings.');
