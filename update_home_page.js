const fs = require('fs');

const filepath = 'e:/Galib Bhai/src/app/page.tsx';
let content = fs.readFileSync(filepath, 'utf8');

// Replace Subtitle
content = content.replace(
  '<div className="section-title">About us</div>',
  '<div className="section-title">{settings?.aboutSubtitle || "About us"}</div>'
);

// Replace Title
content = content.replace(
  '<h2\\s*data-w-id="161dffb8-d190-cecb-b5b1-c5ad188b7496"\\s*className="about-section-title"\\s*>\\s*We are expert in house and office cleaning!\\s*</h2>',
  `<h2
                  data-w-id="161dffb8-d190-cecb-b5b1-c5ad188b7496"
                  className="about-section-title"
                >
                  {settings?.aboutTitle || "We are expert in house and office cleaning!"}
                </h2>`
);

// Replace Text
content = content.replace(
  '<p\\s*data-w-id="15995c70-64c9-d55e-60d3-2792e8f23ff4"\\s*className="abou-left-text"\\s*>\\s*We’re a forward-thinking architecture firm committed to\\s*creating designs that are not only visually stunning but also\\s*environmentally responsible and functional\\s*</p>',
  `<p
                  data-w-id="15995c70-64c9-d55e-60d3-2792e8f23ff4"
                  className="abou-left-text"
                >
                  {settings?.aboutText || "We’re a forward-thinking architecture firm committed to creating designs that are not only visually stunning but also environmentally responsible and functional"}
                </p>`
);

// Replace Button Link & Text
content = content.replace(
  '<a\\s*data-w-id="e1a4c6e0-3100-87fd-a370-6fdc9638b190"\\s*href="/about"\\s*className="abou-left-btn-wrap w-inline-block"\\s*>\\s*<div className="abou-left-btn-text">More about us</div>',
  `<a
                  data-w-id="e1a4c6e0-3100-87fd-a370-6fdc9638b190"
                  href={settings?.aboutButtonLink || "/about"}
                  className="abou-left-btn-wrap w-inline-block"
                >
                  <div className="abou-left-btn-text">{settings?.aboutButtonText || "More about us"}</div>`
);

// Replace Image 1
content = content.replace(
  'src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/699455725d72d57dfa658881_about-1.avif"',
  'src={settings?.homeImages?.aboutImg1 || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/699455725d72d57dfa658881_about-1.avif"}'
);

// Replace Image 2
content = content.replace(
  'src="https://cdn.prod.website-files.com/6992f787e294936178f309fb/699455a81a33870b9d4fceb7_about-2.avif"',
  'src={settings?.homeImages?.aboutImg2 || "https://cdn.prod.website-files.com/6992f787e294936178f309fb/699455a81a33870b9d4fceb7_about-2.avif"}'
);

// Replace Stats
content = content.replace(
  '<div className="counter-item">\\s*<div className="counter-item-text">17</div>\\s*<p className="counter-text">Years of experience</p>\\s*</div>',
  `<div className="counter-item">
                    <div className="counter-item-text">{settings?.aboutStat1Num || "17"}</div>
                    <p className="counter-text">{settings?.aboutStat1Text || "Years of experience"}</p>
                  </div>`
);

content = content.replace(
  '<div className="counter-item">\\s*<div className="counter-item-text">67\\+</div>\\s*<p className="counter-text">Expert members</p>\\s*</div>',
  `<div className="counter-item">
                    <div className="counter-item-text">{settings?.aboutStat2Num || "67+"}</div>
                    <p className="counter-text">{settings?.aboutStat2Text || "Expert members"}</p>
                  </div>`
);

content = content.replace(
  '<div className="counter-item">\\s*<div className="counter-item-text">1M\\+</div>\\s*<p className="counter-text _02">Fully satisfied clients</p>\\s*</div>',
  `<div className="counter-item">
                    <div className="counter-item-text">{settings?.aboutStat3Num || "1M+"}</div>
                    <p className="counter-text _02">{settings?.aboutStat3Text || "Fully satisfied clients"}</p>
                  </div>`
);

fs.writeFileSync(filepath, content);
console.log('Successfully updated Frontend Homepage About Us Section.');
