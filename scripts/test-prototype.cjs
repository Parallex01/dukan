/* eslint-disable @typescript-eslint/no-require-imports -- Node CommonJS utility. */
const { chromium } = require('playwright');
const fs = require('node:fs');
const assert = require('node:assert/strict');
(async () => {
  fs.mkdirSync('artifacts', {recursive:true});
  const browser = await chromium.launch({channel:'msedge',headless:true});
  const results = [];
  try {
    for (const [name,width,height] of [['desktop',1440,900],['tablet',820,1180],['mobile',390,844],['small-mobile',320,740]]) {
      const page = await browser.newPage({viewport:{width,height}});
      const errors=[];page.on('pageerror',e=>errors.push(e.message));
      await page.goto('http://127.0.0.1:4173/engineering/cricket-ball/');
      await page.waitForFunction(()=>document.querySelector('.fw-bottom').textContent.includes('SCROLL TO EXPLORE'));
      await page.waitForTimeout(700);
      assert.equal(await page.locator('.pin-spacer').count(),1);
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      const ballBounds=await page.locator('.fw-complete').boundingBox(); const visualBounds=await page.locator('.fw-visual').boundingBox(); assert(Math.abs((ballBounds.y+ballBounds.height/2)-(visualBounds.y+visualBounds.height*.48))<2, name+' assembled ball is centred');
      await page.screenshot({path:`artifacts/${name}-assembled.png`});
      for (const index of [1,2,3,4,5,4,3,2,1,0]) {
        await page.locator('.fw-chapters button').nth(index).click();
        await page.waitForTimeout(650);
        const opacity=await page.locator('.fw-copy').nth(index).evaluate(e=>Number(getComputedStyle(e).opacity));
        assert(opacity>.9, `${name} chapter ${index} visible: ${opacity}`);
        if(index===5) await page.screenshot({path:`artifacts/${name}-exploded.png`});
      }
      await page.mouse.wheel(0,1300);await page.waitForTimeout(800);
      await page.mouse.wheel(0,-10000);await page.waitForTimeout(800);
      assert(Number(await page.locator('.fw-complete').evaluate(e=>getComputedStyle(e).opacity))>.99);
      await page.getByRole('button',{name:'Reduce motion',exact:true}).click();
      assert.equal(await page.locator('.pin-spacer').count(),0);
      await page.getByRole('button',{name:'Enable animation',exact:true}).click();
      assert.equal(await page.locator('.pin-spacer').count(),1);
      assert.deepEqual(errors,[]);results.push({name,status:'pass'});await page.close();
    }
    const page=await browser.newPage({viewport:{width:390,height:844},reducedMotion:'reduce'});
    await page.goto('http://127.0.0.1:4173/engineering/cricket-ball/');
    await page.waitForTimeout(700);assert.equal(await page.locator('.pin-spacer').count(),0);
    assert.equal(await page.locator('.fw-material-list article').count(),5);
    results.push({name:'reduced-motion',status:'pass'});
    fs.writeFileSync('artifacts/test-results.json',JSON.stringify(results,null,2));console.log(results);
  } finally {await browser.close();}
})().catch(e=>{console.error(e);process.exitCode=1;});
