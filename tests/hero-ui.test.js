import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createServer} from 'vite';
import {chromium,expect} from '@playwright/test';

test('hero: responsive layout, accessible heading and direct product navigation',async()=>{
 const vite=await createServer({logLevel:'silent',server:{host:'127.0.0.1',port:0}});let browser;
 try{
  await vite.listen();browser=await chromium.launch({channel:'msedge',headless:true});
  for(const [width,height] of [[390,844],[600,844],[601,844],[627,844],[760,900],[761,1024],[768,1024],[1280,720],[1440,900],[1728,900]]){
   const page=await browser.newPage({viewport:{width,height},reducedMotion:'reduce'}),errors=[];
   page.on('pageerror',e=>errors.push(e.message));
   await page.goto(`http://127.0.0.1:${vite.httpServer.address().port}`);
   await page.evaluate(()=>document.fonts.ready);
   await expect(page.getByRole('heading',{level:1,name:'Nandices Confeitaria'})).toHaveCount(1);
   await expect(page.locator('.brand-hero__image')).toBeVisible();
   const heroWidth=(await page.locator('.brand-hero__image').boundingBox()).width;
   assert.ok(Math.abs(heroWidth-width)<1);
   assert.ok(await page.locator('.brand-hero__image').evaluate(img=>img.complete&&img.naturalWidth>0));
   if(width<=760){
    const heading=await page.locator('.brand-hero h1').boundingBox();
    const image=await page.locator('.brand-hero__image').boundingBox();
    await expect(page.locator('.brand-hero h1')).toHaveCSS('color','rgb(23, 101, 143)');
    assert.ok(heading.height>50&&heading.y+heading.height<=image.y+1);
    assert.ok(image.width/(image.height*3)<0.49);
   }
   assert.ok(!await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth));
   const cta=page.getByRole('button',{name:'Ver nossos bolos'});
   await cta.click();await expect(page).toHaveURL(new RegExp(`:${vite.httpServer.address().port}/$`));
   const header=await page.locator('header').boundingBox(),cakes=await page.locator('.cakes').boundingBox();
   assert.ok(Math.abs(header.y)<1);assert.ok(cakes.y>=header.height-1&&cakes.y<height);
   await page.evaluate(()=>window.scrollTo(0,0));await cta.focus();await page.keyboard.press('Enter');
   assert.ok((await page.locator('.cakes').boundingBox()).y>=header.height-1);
   if(width<=760){await page.getByRole('button',{name:'Menu',exact:true}).click();await expect(page.locator('#navigation')).toBeVisible();await page.locator('#navigation').getByRole('link',{name:'Docinhos',exact:true}).click();await expect(page).toHaveURL(/\/docinhos$/);await expect(page.locator('#navigation')).toBeHidden()}
   if(width<=760){
    await expect(page.locator('.brand-hero h1')).toHaveCSS('color','rgb(23, 101, 143)');
    await expect(page.locator('.brand-hero h1')).toHaveCSS('clip-path','none');
   }
   assert.deepEqual(errors,[]);await page.close();
  }
 }finally{await browser?.close();await vite.close()}
});
