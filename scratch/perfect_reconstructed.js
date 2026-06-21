"const fs = require('fs');
let content = fs.readFileSync('src/app/page.tsx', 'utf8');

function extractTag(html, startPos) {
  let depth = 0;
  let pos = startPos;
  let inTag = false;
  let tagName = '';
  while (pos < html.length) {
    if (html.substr(pos, 4) === '<div') {
      depth++;
    } else if (html.substr(pos, 6) === '</div>') {
      depth--;
      if (depth === 0) {
        return html.substring(startPos, pos + 6);
      }
    }
    pos++;
  }
  return null;
}

function extractAllListItems(html, className) {
  let items = [];
  let regex = new RegExp('<div[^>]*class(?:Name)?=["\'][^"\']*' + className + '[^"\']*["\'][^>]*>', 'g');
  let match;
  while ((match = regex.exec(html)) !== null) {
    let item = extractTag(html, match.index);
    if (item) items.push(item);
  }
  return items;
}

// 1. Fix Services Slider
// Find desktop items
let serviceDesktopRegex = /(<section className="service">[\s\S]*?)<div\s+data-delay=\{4000\}\s+data-animation="slide"\s+className="slider-2 w-slider"/;
let serviceDesktopMatch = content.match(serviceDesktopRegex);
if (serviceDesktopMatch) {
  let serviceItems = extractAllListItems(serviceDesktopMatch[1], 'service-collection-item');
  // There are 4 items. We just need the first 4 (desktop). The mobile slider (if present) might have more if not corrupted, but we only want the unique ones.
  // Actually, our corrupted slider has portfolio items, so `serviceItems` will only find the 4 desktop ones!
  serviceItems = serviceItems.slice(0, 4);
  
  let newServiceSlider = '';
  for (let item of serviceItems) {
    newServiceSlider += `
                  <div className="slide-2 w-slide">
                    <div className="service-collection-list-wrapper w-dyn-list">
                      <div role="list" className="service-collection-list w-dyn-items">
                        ${item}
                      </div>
                    </div>
                  </div>`;
  }
  
  // Replace the bro
<truncated 2751 bytes>