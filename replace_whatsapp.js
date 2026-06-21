const fs = require('fs');

const filepath = 'e:/Galib Bhai/src/app/contact/page.tsx';
let content = fs.readFileSync(filepath, 'utf8');

const regex = /<div className="contanct-form w-form">([\s\S]*?)<\/div>\s*<\/div>\s*<\/div>\s*<\/section>/;

const replacement = `<div className="contanct-form w-form" style={{ marginTop: '2rem' }}>
  <div className="contanct-form-btn-wrap">
    <div className="message-btn-wrap">
      <a 
        href={\`https://wa.me/\${(texts.office1Phone || "+442079460958").replace(/[^\\d+]/g, '')}?text=Hello!%20I%20would%20like%20to%20book%20a%20consultation.\`}
        target="_blank" 
        rel="noopener noreferrer"
        className="message w-button"
        style={{ display: "inline-block", textDecoration: "none", textAlign: "center", width: "auto", padding: "15px 30px" }}
      >
        Book a consultation via WhatsApp →
      </a>
    </div>
  </div>
</div></div></div></div></section>`;

if (content.match(regex)) {
  content = content.replace(regex, replacement);
  fs.writeFileSync(filepath, content);
  console.log("Successfully replaced form with WhatsApp button.");
} else {
  console.log("Could not find the form block.");
}
