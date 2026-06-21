const fs = require('fs');

const filepath = 'e:/Galib Bhai/src/app/page.tsx';
let content = fs.readFileSync(filepath, 'utf8');

// The partner text wrap ends with </p> </div> </div> </div>
// The ticket-wrap contains the marquees.
// Let's use a regex to replace the entire ticket-wrap.

const regex = /<div className="ticket-wrap">([\s\S]*?)<\/div>\s*<\/div>\s*<\/div>\s*<\/section>/;

const match = content.match(regex);
if (match) {
  const replacement = `<div className="ticket-wrap">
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
        </section>`;
        
  content = content.replace(regex, replacement);
  fs.writeFileSync(filepath, content);
  console.log('Successfully replaced ticket-wrap');
} else {
  console.log('Could not find ticket-wrap');
}
