import { readFileSync, writeFileSync } from 'fs';

const locale = process.argv[2] || 'ko';
const t = JSON.parse(readFileSync(`D:/site2/locales/${locale}.json`, 'utf8'));
const ko = JSON.parse(readFileSync(`D:/site2/locales/ko.json`, 'utf8'));

let html = readFileSync('D:/site2/intro_download.html', 'utf8');

// ko 텍스트를 찾아 target locale 텍스트로 교체
const r = (koText, newText) => {
  if (koText === newText) return; // 한국어면 그대로
  html = html.split(koText).join(newText);
};

// header
r(ko.intro.header.line1,  t.intro.header.line1);
r(ko.intro.header.line2,  t.intro.header.line2);
// label은 여러 곳에 나오므로 생략 (nav/footer와 겹침)

// makeit
r(ko.intro.makeit.title,    t.intro.makeit.title);
r(ko.intro.makeit.subtitle, t.intro.makeit.subtitle);
r(ko.intro.makeit.desc1,    t.intro.makeit.desc1);
r(ko.intro.makeit.desc2,    t.intro.makeit.desc2);
r(ko.intro.makeit.desc3,    t.intro.makeit.desc3);
r(ko.intro.makeit.slogan,   t.intro.makeit.slogan);
r(ko.intro.makeit.badge,    t.intro.makeit.badge);
r(ko.intro.makeit.grid1,    t.intro.makeit.grid1);
r(ko.intro.makeit.grid2,    t.intro.makeit.grid2);
r(ko.intro.makeit.grid3,    t.intro.makeit.grid3);

// journey
r(ko.intro.journey.download,              t.intro.journey.download);
r(ko.intro.journey.mission.title,         t.intro.journey.mission.title);
r(ko.intro.journey.mission.desc,          t.intro.journey.mission.desc);
r(ko.intro.journey.vision_long.title,     t.intro.journey.vision_long.title);
r(ko.intro.journey.vision_long.desc,      t.intro.journey.vision_long.desc);
r(ko.intro.journey.vision.title,          t.intro.journey.vision.title);
r(ko.intro.journey.vision.desc1,          t.intro.journey.vision.desc1);
r(ko.intro.journey.vision.desc2,          t.intro.journey.vision.desc2);

// message
r(ko.intro.message.line1, t.intro.message.line1);
r(ko.intro.message.line2, t.intro.message.line2);
r(ko.intro.message.line3, t.intro.message.line3);
r(ko.intro.message.line4, t.intro.message.line4);

// feature
r(ko.intro.feature.item1.caption, t.intro.feature.item1.caption);
r(ko.intro.feature.item2.caption, t.intro.feature.item2.caption);
r(ko.intro.feature.item3.caption, t.intro.feature.item3.caption);
r(ko.intro.feature.item4.caption, t.intro.feature.item4.caption);

// feature titles (일부 중복 텍스트 있으므로 caption 먼저 처리)
r(ko.intro.feature.item2.title, t.intro.feature.item2.title);
r(ko.intro.feature.item3.title, t.intro.feature.item3.title);
r(ko.intro.feature.item4.title, t.intro.feature.item4.title);
r(ko.intro.feature.item1.title, t.intro.feature.item1.title);

// nav (inquiry 버튼)
r(ko.nav.inquiry, t.nav.inquiry);

// footer
r(ko.footer.links.recruit,   t.footer.links.recruit);
r(ko.footer.links.privacy,   t.footer.links.privacy);
r(ko.footer.links.catalogue, t.footer.links.catalogue);
r(ko.footer.tel,     t.footer.tel);
r(ko.footer.email,   t.footer.email);
r(ko.footer.address, t.footer.address);

const outFile = `D:/site2/intro_${locale}.html`;
writeFileSync(outFile, html, 'utf8');
console.log(`Generated: ${outFile}`);
