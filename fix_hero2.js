const fs = require('fs');

const filepath = 'e:/Galib Bhai/src/app/page.tsx';
let content = fs.readFileSync(filepath, 'utf8');

// Replace Hero Subtitle
content = content.replace(
  /<p\s+data-w-id="[^"]+"\s+className="hero-text"\s*>\s*From concept to completion, we specialize in blending creativity\s*with functionality.\s*<\/p>/s,
  `<p
                  className="hero-text"
                >
                  {settings.heroSubtitle || "From concept to completion, we specialize in blending creativity with functionality."}
                </p>`
);

// Replace About Text
content = content.replace(
  /<p\s+className="about-text"\s*>\s*We.re a forward-thinking architecture firm committed to creating\s*designs that are not only visually stunning but also environmentally\s*responsible and functional\s*<\/p>/s,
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
console.log('Fixed hero strings part 2.');
