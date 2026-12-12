import http from 'http';
import fs from 'fs';
import path from 'path';
import { spawn } from 'child_process';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');
const distDir = path.join(projectRoot, 'dist');

const PORT = 5194;
const CDP_PORT = 9228;
const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

const MIME_TYPES = {
  '.html': 'text/html',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.woff2': 'font/woff2',
};

const VIEWPORTS = [
  { name: 'Desktop 1920', width: 1920, height: 1080, mobile: false },
  { name: 'Desktop 1600', width: 1600, height: 900, mobile: false },
  { name: 'Desktop 1440', width: 1440, height: 900, mobile: false },
  { name: 'Desktop 1366', width: 1366, height: 768, mobile: false },
  { name: 'Laptop 1280', width: 1280, height: 800, mobile: false },
  { name: 'Laptop 1024', width: 1024, height: 768, mobile: false },
  { name: 'Tablet 834', width: 834, height: 1112, mobile: true },
  { name: 'Tablet 768', width: 768, height: 1024, mobile: true },
  { name: 'Mobile 430', width: 430, height: 932, mobile: true },
  { name: 'Mobile 414', width: 414, height: 896, mobile: true },
  { name: 'Mobile 390', width: 390, height: 844, mobile: true },
  { name: 'Mobile 375', width: 375, height: 812, mobile: true },
  { name: 'Mobile 360', width: 360, height: 800, mobile: true },
  { name: 'Mobile 320', width: 320, height: 640, mobile: true },
];

function createServer() {
  return http.createServer((req, res) => {
    const cleanUrl = decodeURIComponent(req.url.split('?')[0]);
    let filePath = path.join(distDir, cleanUrl === '/' ? 'index.html' : cleanUrl);

    if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
      const ext = path.extname(filePath).toLowerCase();
      res.writeHead(200, {
        'Content-Type': MIME_TYPES[ext] || 'application/octet-stream',
      });
      fs.createReadStream(filePath).pipe(res);
    } else {
      filePath = path.join(distDir, 'index.html');
      res.writeHead(200, { 'Content-Type': 'text/html' });
      fs.createReadStream(filePath).pipe(res);
    }
  });
}

class CDPClient {
  constructor(wsUrl) {
    this.wsUrl = wsUrl;
    this.ws = null;
    this.id = 1;
    this.callbacks = new Map();
    this.errors = [];
  }

  connect() {
    return new Promise((resolve, reject) => {
      this.ws = new WebSocket(this.wsUrl);
      this.ws.onopen = () => resolve();
      this.ws.onerror = (err) => reject(err);
      this.ws.onmessage = (msg) => {
        const data = JSON.parse(msg.data);
        if (data.method === 'Runtime.exceptionThrown') {
          this.errors.push(data.params?.exceptionDetails?.text || 'Runtime exception');
        }
        if (data.id && this.callbacks.has(data.id)) {
          const cb = this.callbacks.get(data.id);
          this.callbacks.delete(data.id);
          if (data.error) cb.reject(new Error(data.error.message));
          else cb.resolve(data.result);
        }
      };
    });
  }

  send(method, params = {}) {
    return new Promise((resolve, reject) => {
      const id = this.id++;
      this.callbacks.set(id, { resolve, reject });
      this.ws.send(JSON.stringify({ id, method, params }));
    });
  }

  close() {
    if (this.ws) this.ws.close();
  }
}

async function getWsUrl(port) {
  for (let i = 0; i < 30; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      const list = await res.json();
      if (list && list.length > 0 && list[0].webSocketDebuggerUrl) {
        return list[0].webSocketDebuggerUrl;
      }
    } catch {
      await new Promise((r) => setTimeout(r, 200));
    }
  }
  throw new Error('Chrome CDP failed to initialize');
}

async function evalJS(cdp, expression) {
  const res = await cdp.send('Runtime.evaluate', {
    expression,
    returnByValue: true,
    awaitPromise: true,
  });
  return res.result.value;
}

async function scrollAndCheckImages(cdp) {
  return await evalJS(
    cdp,
    `(async () => {
      const imgs = Array.from(document.querySelectorAll('img'));
      for (const img of imgs) {
        img.scrollIntoView({ behavior: 'instant', block: 'center' });
        if (!img.complete) {
          await new Promise((resolve) => {
            const done = () => resolve();
            img.addEventListener('load', done, { once: true });
            img.addEventListener('error', done, { once: true });
            setTimeout(done, 2500);
          });
        }
      }
      window.scrollTo(0, 0);
      await new Promise(r => setTimeout(r, 150));
      const broken = imgs.filter(img => !img.complete || img.naturalWidth === 0).map(img => img.currentSrc || img.src || img.alt);
      const overflowX = document.documentElement.scrollWidth > window.innerWidth;
      return {
        totalImages: imgs.length,
        brokenImages: broken,
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
        overflowX
      };
    })()`
  );
}

async function main() {
  const server = createServer();
  await new Promise((r) => server.listen(PORT, '127.0.0.1', r));
  console.log(`Server listening at http://127.0.0.1:${PORT}`);

  const chromeUserData = path.join(projectRoot, '.chrome-verify-sv');
  const chromeProc = spawn(CHROME_PATH, [
    '--headless=new',
    '--no-sandbox',
    '--disable-setuid-sandbox',
    `--remote-debugging-port=${CDP_PORT}`,
    `--user-data-dir=${chromeUserData}`,
    '--no-first-run',
    '--no-default-browser-check',
    '--disable-gpu',
    '--mute-audio',
    `http://127.0.0.1:${PORT}`,
  ]);

  try {
    const wsUrl = await getWsUrl(CDP_PORT);
    const cdp = new CDPClient(wsUrl);
    await cdp.connect();
    await cdp.send('Page.enable');
    await cdp.send('Runtime.enable');

    // 1. Home Page Verification
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 1440,
      height: 900,
      deviceScaleFactor: 1,
      mobile: false,
    });
    await cdp.send('Page.navigate', { url: `http://127.0.0.1:${PORT}/` });
    await new Promise((r) => setTimeout(r, 1500));

    const homeCheck = await evalJS(
      cdp,
      `(() => {
        const gridStyle = getComputedStyle(document.querySelector('.core-tech-grid'));
        const cards = Array.from(document.querySelectorAll('.core-tech-card')).map(card => {
          const rect = card.getBoundingClientRect();
          const img = card.querySelector('.core-tech-card__image');
          const imgRect = img.getBoundingClientRect();
          const title = card.querySelector('.core-tech-card__title');
          const desc = card.querySelector('.core-tech-card__description');
          const btn = card.querySelector('.core-tech-card__cta-btn');
          const btnRect = btn.getBoundingClientRect();
          const beforeStyle = getComputedStyle(card, '::before');
          const iconSvg = card.querySelector('.core-tech-card__icon-box svg');
          const tStyle = getComputedStyle(title);
          const dStyle = getComputedStyle(desc);
          return {
            title: title?.textContent.trim(),
            desc: desc?.textContent.trim(),
            href: btn?.getAttribute('href'),
            btnText: btn?.textContent.trim(),
            hasHeadingIcon: !!iconSvg,
            cardSize: { w: Math.round(rect.width), h: Math.round(rect.height) },
            imgSize: { w: Math.round(imgRect.width), h: Math.round(imgRect.height) },
            btnSize: { w: Math.round(btnRect.width), h: Math.round(btnRect.height) },
            btnTop: Math.round(btnRect.top - rect.top),
            titleFont: { size: tStyle.fontSize, weight: tStyle.fontWeight },
            descFont: { size: dStyle.fontSize, lineHeight: dStyle.lineHeight },
            beforeOpacityDefault: beforeStyle.opacity,
          };
        });
        const hasOurProductsText = document.body.innerText.includes('Our Products') || document.body.innerText.includes('OUR PRODUCTS');
        const hasVisionPulse = document.body.innerText.toLowerCase().includes('visionpulse');
        return {
          cardCount: cards.length,
          gridColumns: gridStyle.gridTemplateColumns.split(' ').length,
          hasOurProductsText,
          hasVisionPulse,
          cards,
        };
      })()`
    );
    console.log('\n=== HOME PAGE VERIFICATION ===');
    console.log(JSON.stringify(homeCheck, null, 2));

    // 2. Click 2nd card (Soukhya Vision) -> /product#soukhya-vision
    await evalJS(cdp, `document.querySelectorAll('.core-tech-card__cta-btn')[1]?.click()`);
    await new Promise((r) => setTimeout(r, 1200));

    const productCheck = await evalJS(
      cdp,
      `(() => {
        const url = window.location.pathname + window.location.hash;
        const chapters = Array.from(document.querySelectorAll('.product-chapter')).map(sec => {
          const title = sec.querySelector('.product-chapter__title');
          const desc = sec.querySelector('.product-chapter__desc');
          const media = sec.querySelector('.product-chapter__media');
          const copy = sec.querySelector('.product-chapter__copy');
          const btn = sec.querySelector('.product-chapter__cta .btn--primary');
          const titleStyle = getComputedStyle(title);
          const descStyle = getComputedStyle(desc);
          const mediaRect = media.getBoundingClientRect();
          const copyRect = copy.getBoundingClientRect();
          const btnRect = btn.getBoundingClientRect();
          return {
            id: sec.id,
            titleText: title.textContent.trim(),
            titleFontSize: titleStyle.fontSize,
            titleFontWeight: titleStyle.fontWeight,
            descFontSize: descStyle.fontSize,
            descLineHeight: descStyle.lineHeight,
            mediaSize: { w: Math.round(mediaRect.width), h: Math.round(mediaRect.height) },
            btnHeight: Math.round(btnRect.height),
            imageBeforeCopyY: mediaRect.top < copyRect.top,
          };
        });
        const extraOverviewCardsCount = document.querySelectorAll('.product-overview-card').length;
        const hasOperationalLifecycleText = document.body.innerText.includes('I-ES Operational Lifecycle');
        const hasVisionPulse = document.body.innerText.toLowerCase().includes('visionpulse');
        const visibleNumberingCount = document.querySelectorAll('.product-hero__index-num, .product-chapter__feature-num, .product-chapter__diagram-step').length;
        const hasProductLabels0102 = /Product\s*0[12]/i.test(document.body.innerText);
        const heroDesc = document.querySelector('.product-hero__desc')?.textContent.trim();
        const iesCapabilitiesCount = document.querySelectorAll('#ies .product-chapter__feature-item').length;
        const iesBenefitsCount = document.querySelectorAll('#ies .product-chapter__check-item').length;
        const svCapabilitiesCount = document.querySelectorAll('#soukhya-vision .product-chapter__feature-item').length;
        const svEnvItems = Array.from(document.querySelectorAll('#soukhya-vision .product-chapter__env-item')).map(el => ({
          title: el.querySelector('.product-chapter__env-title')?.textContent.trim(),
          desc: el.querySelector('.product-chapter__env-desc')?.textContent.trim(),
          hasSvgIcon: !!el.querySelector('.product-chapter__env-icon svg'),
          hasBgImage: !!el.querySelector('img'),
        }));
        const svEnvsCount = svEnvItems.length;
        const svArchCount = document.querySelectorAll('#soukhya-vision .product-chapter__diagram-stage').length;
        const svBenefitsCount = document.querySelectorAll('#soukhya-vision .product-chapter__benefit-point').length;
        const svCtaBtnText = document.querySelector('#soukhya-vision .product-chapter__cta .btn--primary')?.textContent.trim();
        const headingAudit = Array.from(document.querySelectorAll('.product-chapter')).map(sec => ({
          id: sec.id,
          headings: Array.from(sec.querySelectorAll('h2, h3, h4')).map(h => {
            const st = getComputedStyle(h);
            return {
              tag: h.tagName,
              text: h.textContent.trim(),
              fontSize: st.fontSize,
              fontWeight: st.fontWeight,
              color: st.color,
            };
          }),
        }));
        return {
          url,
          heroDesc,
          chapterCount: chapters.length,
          chapters,
          headingAudit,
          extraOverviewCardsCount,
          hasOperationalLifecycleText,
          hasVisionPulse,
          visibleNumberingCount,
          hasProductLabels0102,
          iesCapabilitiesCount,
          iesBenefitsCount,
          svCapabilitiesCount,
          svEnvsCount,
          svEnvItems,
          svArchCount,
          svBenefitsCount,
          svCtaBtnText,
        };
      })()`
    );
    console.log('\n=== UNIFIED PRODUCT PAGE SIDE-BY-SIDE AUDIT ===');
    console.log(JSON.stringify(productCheck, null, 2));

    // Check Mobile Image-First Order at 390px
    await cdp.send('Emulation.setDeviceMetricsOverride', {
      width: 390,
      height: 844,
      deviceScaleFactor: 2,
      mobile: true,
    });
    await new Promise((r) => setTimeout(r, 400));
    const mobileOrderCheck = await evalJS(
      cdp,
      `Array.from(document.querySelectorAll('.product-chapter')).map(sec => {
        const mediaRect = sec.querySelector('.product-chapter__media').getBoundingClientRect();
        const copyRect = sec.querySelector('.product-chapter__copy').getBoundingClientRect();
        return {
          id: sec.id,
          mediaTop: Math.round(mediaRect.top),
          copyTop: Math.round(copyRect.top),
          imageFirstOnMobile: mediaRect.top < copyRect.top,
        };
      })`
    );
    console.log('\n=== MOBILE IMAGE-FIRST CHECK (390px) ===');
    console.log(JSON.stringify(mobileOrderCheck, null, 2));

    // 3. Test Enquiry CTA -> /contact
    await evalJS(cdp, `document.querySelector('#soukhya-vision .product-chapter__cta .btn--primary')?.click()`);
    await new Promise((r) => setTimeout(r, 800));
    const contactPath = await evalJS(cdp, `window.location.pathname`);
    console.log('\nEnquiry CTA navigated to:', contactPath);

    // 4. Responsive Viewport Matrix across ALL 14 viewports on Home & Product
    console.log('\n=== RESPONSIVE VIEWPORT VERIFICATION (1920px -> 320px) ===');
    for (const route of ['/', '/product']) {
      console.log(`\nRoute: ${route}`);
      for (const vp of VIEWPORTS) {
        await cdp.send('Emulation.setDeviceMetricsOverride', {
          width: vp.width,
          height: vp.height,
          deviceScaleFactor: vp.mobile ? 2 : 1,
          mobile: vp.mobile,
        });
        await cdp.send('Page.navigate', { url: `http://127.0.0.1:${PORT}${route}` });
        await evalJS(
          cdp,
          `new Promise((resolve) => {
            const checkReady = () => {
              if (document.querySelectorAll('img').length > 0) resolve();
              else setTimeout(checkReady, 100);
            };
            setTimeout(checkReady, 350);
          })`
        );
        const check = await scrollAndCheckImages(cdp);
        const status =
          !check.overflowX && check.brokenImages.length === 0 ? 'PASS' : 'FAIL';
        console.log(
          `  ${vp.name.padEnd(13)} (${vp.width}px) -> ${status} | scrollW=${check.scrollWidth}/${check.innerWidth} | imgs=${check.totalImages}, broken=${check.brokenImages.length}`
        );
        if (check.brokenImages.length > 0) {
          console.log('    Broken images:', check.brokenImages);
        }
      }
    }

    console.log('\nRuntime JS Errors:', cdp.errors.length === 0 ? 'None (0)' : cdp.errors);
    cdp.close();
  } finally {
    chromeProc.kill();
    server.close();
    try {
      fs.rmSync(chromeUserData, { recursive: true, force: true });
    } catch {}
  }
}

main().catch((err) => {
  console.error('Verification failed:', err);
  process.exit(1);
});
