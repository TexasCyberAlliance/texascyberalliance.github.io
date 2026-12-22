const {chromium} = require('playwright-core');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const http = require('node:http');
const path = require('node:path');
const server = http.createServer((req,res)=>{
  let file = path.join(process.cwd(),decodeURIComponent(req.url.split('?')[0]));
  if(fs.existsSync(file) && fs.statSync(file).isDirectory()) file=path.join(file,'index.html');
  if(!fs.existsSync(file)){res.writeHead(404).end();return;}
  res.setHeader('Content-Type',file.endsWith('.css')?'text/css':file.endsWith('.html')?'text/html':'application/octet-stream');
  res.end(fs.readFileSync(file));
});
(async()=>{
  await new Promise(resolve=>server.listen(0,'127.0.0.1',resolve));
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'});
  try {
    const page=await browser.newPage();
    // Compare deterministic renders without contacting third parties or submitting forms.
    await page.route('**/*',route=>new URL(route.request().url()).hostname==='127.0.0.1'?route.continue():route.abort());
    const stylesheetRequests=[];
    page.on('request', request => {
      if(request.resourceType() !== 'document') assert.equal(request.headers().referer,undefined,'Unexpected Referer header');
    });
    page.on('request', request => {
      if(new URL(request.url()).pathname === '/site.css') stylesheetRequests.push(request.url());
    });
    const files=fs.readdirSync('_site',{recursive:true}).filter(p=>p.endsWith('.html'));
    for(const file of files) for(const width of [360,1280]) {
      await page.setViewportSize({width,height:900});
      const results=[];
      for(const prefix of ['', '/_site']) {
        stylesheetRequests.length=0;
        await page.goto(`http://127.0.0.1:${server.address().port}${prefix}/${file}`,{waitUntil:'networkidle'});
        if(prefix) {
          assert.equal(stylesheetRequests.length,0,`${file}: generated page requested site.css`);
          assert.equal(await page.locator('link[rel="stylesheet"][href="/site.css"]').count(),0);
          const source=fs.readFileSync(file,'utf8');
          if(source.includes('href="/site.css"')) {
            assert.equal((await page.locator('style[data-source="site.css"]').textContent()).trim(),fs.readFileSync('site.css','utf8').trim());
          }
        }
        // Wait for decoded images so fetch timing cannot change screenshot pixels.
        await page.evaluate(() => Promise.all([...document.images].map(image => image.decode())));
        results.push({text:await page.locator('body').innerText(), image:await page.screenshot({fullPage:true,animations:'disabled'})});
      }
      assert.equal(results[0].text,results[1].text,`${file}: visible text at ${width}`);
      assert(results[0].image.equals(results[1].image),`${file}: screenshot at ${width}`);
      console.log(`Identical text and pixels: ${file} at ${width}px`);
    }
  } finally {await browser.close();server.close();}
})().catch(error=>{console.error(error);server.close();process.exitCode=1;});
