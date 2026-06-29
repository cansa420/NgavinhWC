const fs = require('fs');
let html = fs.readFileSync('index.html', 'utf8');

const brokenHtml = `  <div id="bracket-con">
    <div class="spinner-wrap"><div class="spinner"></div><span>Đang tải...</span></div>
  </div>
  <div id="bk-groups-con" class="bk-groups-con"></div>
    <div class="spinner-wrap"><div class="spinner"></div><span>Đang tải...</span></div>
  </div>
</div>`;

const fixedHtml = `  <div id="bracket-con">
    <div class="spinner-wrap"><div class="spinner"></div><span>Đang tải...</span></div>
  </div>
  <div id="bk-groups-con" class="bk-groups-con"></div>
</div>`;

html = html.replace(brokenHtml, fixedHtml);

// Just in case it has different encoding or spacing, let's use a regex
html = html.replace(
  /<div id="bk-groups-con" class="bk-groups-con"><\/div>\s*<div class="spinner-wrap"><div class="spinner"><\/div><span>Đang tải\.\.\.<\/span><\/div>\s*<\/div>\s*<\/div>/g,
  '<div id="bk-groups-con" class="bk-groups-con"></div>\n</div>'
);

fs.writeFileSync('index.html', html);
console.log('Fixed hanging spinner!');
