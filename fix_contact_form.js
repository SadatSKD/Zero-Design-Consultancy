const fs = require('fs');

const filepath = 'e:/Galib Bhai/src/app/contact/page.tsx';
let content = fs.readFileSync(filepath, 'utf8');

const regex = /<div className="contanct-form w-form">([\s\S]*?)<\/div>\s*<\/div>\s*<\/div>\s*<\/section>/;

const match = content.match(regex);
if (match) {
  const replacement = `<ContactForm companyPhone={texts.office1Phone || "+442079460958"} /></div></div></div></section>`;
  content = content.replace(regex, replacement);
  fs.writeFileSync(filepath, content);
  console.log('Successfully replaced form with ContactForm component.');
} else {
  console.log('Could not find form block.');
}
