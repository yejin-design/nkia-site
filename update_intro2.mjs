import { readFileSync, writeFileSync } from 'fs';

let c = readFileSync('D:/site2/intro_download.html', 'utf8');
const r = (a, b) => { c = c.split(a).join(b); };

// 페이지 헤더
r('기술로 제조의 미래를\u00a0', '인류를 이롭게 하는\u00a0');
r('<span>이끌어온 Nkia,</span>', '<span>기술을 만듭니다.</span>');
r('지속 가능한 길을 함께\u00a0', 'WE INVENT TECHNOLOGY\u00a0');
r('<span>미래를 엽니다.</span>', '<span>FOR HUMAN</span>');

// makeit 섹션 제목
r('복잡한 IT 환경을 하나로 통합하는 <br>\n\t\t\t\t\t\t\t\t\t\t\t\t\t\tTotal Engineering & Smart Manufacturing Group',
  '국내 최고의 IT 운영 관리 솔루션 개발 전문 기업 <br>\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t엔키아가 함께합니다.');

// makeit 본문
r('IT 모니터링, 서비스 관리, 자동화, AI 분석을 단일 플랫폼에서 통합 제공하는 NKIA Polestar.  <br>\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t분산된 IT 환경에서 발생하는 복잡성을 줄이고, 운영 효율을 극대화합니다. <br>\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t축적된 경험과 기술력으로 AI 기반 통합 IT 운영의 새로운 기준을 제시합니다. <br>\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\tFast. Smart. Simple. — 더 빠르고, 더 스마트하고, 더 간결한 IT 운영을 만들어갑니다.',
  '엔키아는 IT운영 관리 솔루션 분야의 대한민국 대표 소프트웨어를 만드는 IT운영 관리 솔루션 개발 전문 기업입니다. <br>\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\tIT서비스가 장애 없이 건강하게 운영될 수 있도록 도와주는 솔루션을 개발하고 있습니다. <br>\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\tIT인프라의 장애와 성능을 실시간으로 모니터링하고, IT서비스가 시작부터 끝까지 중단되는 일이 없도록 지원합니다. <br>\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t대한민국 SW 대상 및 Korea SW Top Vendor 50에 선정된 기술력으로 글로벌 IT시장을 선도합니다.');

// 남은 하이테코 문구 제거
r("하이테코그룹은 'Make it Simple!' 철학을 바탕으로 복잡한 제조 환경을 더 쉽고, 더 빠르고, 더 효율적으로 바꾸고 있습니다. <br>\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t", '');

// 슬로건
r('<span> Fast. Smart. Simple. </span>', '<span> Fast. Smart. Simple. </span>');

// 그리드 설명 텍스트
r('하이테코그룹의 슬로건 &quot;Make it Simple!&quot;은 복잡한 산업 속 핵심 문제를 명확하고 효율적으로 해결하겠다는 우리의 기술 철학을 담고 있습니다.',
  '엔키아의 "Fast. Smart. Simple."은 복잡한 IT 운영 환경을 빠르고 스마트하게 해결하겠다는 기술 철학입니다. 1999년 창사 이래 대한민국 IT운영 관리 솔루션의 새로운 기준을 만들어왔습니다.');
r("우리가 말하는 'Simple'은 단순함이 아니라, 불필요한 것을 지우고 가장 중요한 핵심에 집중하는 힘입니다.이는 고객의 경쟁력을 높이는 정교한 해답을 찾기 위한 우리의 태도입니다.",
  'IT인프라의 장애와 성능을 실시간으로 모니터링하고, IT서비스가 시작부터 끝까지 중단되는 일이 없도록 지원합니다. 고객의 경쟁력을 높이는 정교한 해답을 찾기 위한 우리의 태도입니다.');
r('Nkia는 IT 환경의 복잡함을 통합 플랫폼으로 단순화하여, 고객이 더 빠르고 정확하게 비즈니스 목표에 집중할 수 있도록 지원합니다.',
  '글로벌 IT시장에서 엔키아의 이름을 자랑스럽게 발견할 수 있도록, 기술 혁신과 서비스 고도화를 지속합니다. IT서비스 운영의 본질을 이해하는 전문 기업으로 고객과 함께 성장합니다.');

// journey 섹션 제목
r('Nkia의 여정은 기술 혁신의 <br class="only-mo">\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t길을 밝히며 <br>\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t더 스마트한 IT 운영의 <br class="only-mo">\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t넓혀갑니다',
  '인류를 이롭게 하는 기술로 <br class="only-mo">\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t엔키아의 여정은 계속됩니다. <br>\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t대한민국 IT운영 관리 솔루션의 <br class="only-mo">\n\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t새로운 기준을 만들어갑니다');

// Mission
r('대한민국 IT 운영 혁신을 선도하는 기업 <br>\n\t\t\t\t\t\t\t\t\t\t\t\t\t고객의 IT 환경에 안정과 신뢰를 제공하며, 임직원이 자부심을 느끼고, 사회와 함께 성장하는 기업문화를 지향합니다.',
  'WE INVENT TECHNOLOGY FOR HUMAN <br>\n\t\t\t\t\t\t\t\t\t\t\t\t\t인류를 이롭게 하는 기술을 만드는 기업. IT서비스가 장애 없이 건강하게 운영될 수 있도록 고객과 함께합니다.');

// Long-Term Vision
r('Our Journey Makes Smarter IT', 'Our Journey for Human Technology');
r('AI와 기술 혁신을 통해 IT 운영의 패러다임을 바꾸며, <br>\n\t\t\t\t\t\t\t\t\t\t\t\t\t더 효율적이고 지능적인 디지털 생태계를 만들어갑니다.',
  '1999년 3명으로 시작해 대한민국 대표 IT운영 관리 소프트웨어 기업으로 성장했습니다. <br>\n\t\t\t\t\t\t\t\t\t\t\t\t\t글로벌 IT시장에서 엔키아의 이름을 자랑스럽게 발견할 수 있는 미래를 만들어갑니다.');

// Vision
r('Vision 40th', 'Vision');
r('<strong>SMART ONE</strong>', '<strong>GLOBAL NKIA</strong>');
r('Nkia는 기술 혁신과 AI 플랫폼 고도화를 통해 <br>\n\t\t\t\t\t\t\t\t\t\t\t\t\tIT 운영 시장에서 새로운 도약점을 만들어갑니다.',
  '대한민국 SW 대상 및 Korea SW Top Vendor 50에 선정된 기술력으로 <br>\n\t\t\t\t\t\t\t\t\t\t\t\t\t글로벌 IT운영 관리 시장에서 새로운 도약점을 만들어갑니다.');
r("'One4.0'은 단순한 수치가 아닌, 그룹의 기술력·인재·서비스 역량을 하나로 통합하여 <br>\n\t\t\t\t\t\t\t\t\t\t\t\t\t고객에게 최고의 IT 운영 경험을 제공하겠다는 Nkia의 약속입니다.",
  'IT모니터링·서비스 관리·자동화·AI 분석을 하나로 통합하여, <br>\n\t\t\t\t\t\t\t\t\t\t\t\t\t고객에게 최고의 IT운영 경험을 제공하겠다는 엔키아의 약속입니다.');

// message 섹션
r('Nkia는 기술과 신뢰를 바탕으로 <br class="only-mo">\n\t\t\t\t\t\t\t\t\t\t\t대한민국 IT 운영의 새로운 기준을 만들어가며,',
  '엔키아는 IT서비스가 장애 없이 <br class="only-mo">\n\t\t\t\t\t\t\t\t\t\t\t건강하게 운영될 수 있도록,');
r('더 나은 디지털 미래를  <br class="only-mo">\n\t\t\t\t\t\t\t\t\t\t\t함께 열어갑니다.',
  '고객과 함께 성장하며  <br class="only-mo">\n\t\t\t\t\t\t\t\t\t\t\t인류를 이롭게 하는 기술을 만들어갑니다.');

// feature 섹션
r('서비스 중단 없는 <br>', 'IT서비스가 장애 없이 <br>');
r('안정적인 IT 운영 환경을 제공합니다.', '건강하게 운영되도록 지원합니다.');
r('분산된 IT 환경을 하나로 통합하여 <br>', 'IT인프라의 장애와 성능을 <br>');
r('운영 효율을 극대화합니다.', '실시간으로 모니터링합니다.');
r('AI 기반 기술로 운영 방식을 <br>', '대한민국 SW 대상 수상, <br>');
r('지속적으로 고도화합니다.', 'Korea SW Top Vendor 50 선정.');
r('고객과 함께 성장하며 <br>', '글로벌 IT시장에서 <br>');
r('신뢰할 수 있는 IT 파트너십을 구축합니다.', '엔키아의 이름을 빛냅니다.');
r('<span>안정적인 운영</span>', '<span>무중단 운영</span>');
r('<span>통합 관리</span>', '<span>실시간 모니터링</span>');
r('<span>지속적인 혁신</span>', '<span>수상 실적</span>');
r('<span>신뢰와 성장</span>', '<span>글로벌 도약</span>');

writeFileSync('D:/site2/intro_download.html', c, 'utf8');
console.log('Done');
