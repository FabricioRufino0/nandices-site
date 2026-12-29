import {test} from 'node:test';
import assert from 'node:assert/strict';
import {chromium,expect} from '@playwright/test';
import {build,createServer} from 'vite';
import {consentKey} from '../src/lib/cookiePreferences.js';

test('navegador: páginas legais e consentimento opt-in, persistência e revogação do GA4',async()=>{
 const id='G-TEST123';
 process.env.VITE_GA_MEASUREMENT_ID=id;
 const config={logLevel:'silent',build:{outDir:'dist-privacy-test',write:false}};
 const bundle=await build(config);
 for(const [path,title] of [['privacidade','Política de Privacidade'],['termos','Termos de Uso e Encomendas']]){
  const html=bundle.output.find(asset=>asset.fileName===path+'/index.html')?.source;
  assert.ok(html?.includes('<h1>'+title+'</h1>'));
 }
 const vite=await createServer({logLevel:'silent',server:{host:'127.0.0.1',port:0}});
 let browser;
 try{
  await vite.listen();
  browser=await chromium.launch({channel:process.env.NANDICES_TEST_BROWSER||'msedge',headless:true});
  const origin='http://127.0.0.1:'+vite.httpServer.address().port;
  const context=await browser.newContext({viewport:{width:390,height:740}});
  const requests=[];
  await context.route('https://www.googletagmanager.com/**',route=>{
   requests.push(route.request().url());
   return route.fulfill({contentType:'application/javascript',body:
    "document.cookie='_ga=mock; Path=/'; document.cookie='_ga_TEST123=mock; Path=/';"});
  });
  const page=await context.newPage();
  const panel=page.getByRole('region',{name:/Cookies do site|Preferências de cookies/});
  const manage=page.getByRole('button',{name:'Preferências de cookies',exact:true}).last();
  const reject=()=>panel.getByRole('button',{name:'Rejeitar cookies de análise'}).click();
  const accept=()=>panel.getByRole('button',{name:'Aceitar cookies de análise'}).click();
  const noOverflow=()=>page.evaluate(()=>document.documentElement.scrollWidth===innerWidth);
  const centeredAtBottom=()=>panel.evaluate(element=>{
   const {left,right,bottom}=element.getBoundingClientRect();
   return Math.abs(left-(document.documentElement.clientWidth-right))<1&&innerHeight-bottom===16;
  });
  await page.goto(origin+'/?origem=teste');
  await expect(panel).toBeVisible();
  assert.equal(await noOverflow(),true);
  assert.equal(await centeredAtBottom(),true);
  assert.deepEqual(await context.cookies(),[]);
  assert.equal(requests.length,0);
  await page.evaluate(()=>{window.dataLayer=[{event:'freight_calculated',cep:'70000000'}];});
  await reject();
  await page.reload();
  await expect(panel).toHaveCount(0);
  assert.equal(requests.length,0);

  await page.getByRole('contentinfo').getByRole('link',{name:'Política de Privacidade'}).click();
  await expect(page.getByRole('heading',{name:'Política de Privacidade',exact:true})).toBeVisible();
  await page.getByRole('contentinfo').getByRole('link',{name:'Termos de Uso'}).click();
  await expect(page.getByRole('heading',{name:'Termos de Uso e Encomendas'})).toBeVisible();
  assert.equal(requests.length,0);
  assert.equal(await noOverflow(),true);

  await page.goto(origin+'/frete?origem=teste');
  await page.evaluate(()=>{window.dataLayer=[{event:'freight_calculated',cep:'70000000'}];});
  await manage.click();
  await expect(panel.getByRole('heading')).toBeFocused();
  await accept();
  await expect.poll(()=>requests.length).toBe(1);
  assert.equal(new URL(requests[0]).searchParams.get('l'),'nandicesAnalytics');
  await expect.poll(async()=>(await context.cookies()).map(cookie=>cookie.name).sort()).toEqual(['_ga','_ga_TEST123']);
  const analytics=await page.evaluate(()=>JSON.stringify(window.nandicesAnalytics));
  assert.match(analytics,/page_view/);
  assert.doesNotMatch(analytics,/freight_calculated|70000000|origem=teste/);

  const otherTab=await context.newPage();
  await otherTab.goto(origin+'/termos');
  await expect.poll(()=>requests.length).toBe(2);
  await page.setViewportSize({width:1440,height:900});
  await manage.click();
  assert.equal(await noOverflow(),true);
  assert.equal(await centeredAtBottom(),true);
  await reject();
  await expect.poll(()=>otherTab.evaluate(key=>window[key],'ga-disable-'+id)).toBe(true);
  assert.deepEqual(await context.cookies(),[]);
  assert.equal(await page.evaluate(key=>JSON.parse(localStorage.getItem(key)).choice,consentKey),'rejected');
  const queueSize=await page.evaluate(()=>window.nandicesAnalytics.length);
  await page.evaluate(()=>history.pushState({},'','/termos'));
  assert.equal(await page.evaluate(()=>window.nandicesAnalytics.length),queueSize);
  await page.reload();
  await expect(panel).toHaveCount(0);
  assert.equal(requests.length,2);

  await otherTab.close();
  await page.clock.install();
  await manage.click();
  await accept();
  await expect.poll(async()=>(await context.cookies()).length).toBe(2);
  const beforeExpiry=await page.evaluate(()=>window.nandicesAnalytics.length);
  for(let step=0;step<9;step++)await page.clock.fastForward(20*24*60*60*1000);
  await expect(panel).toBeVisible();
  assert.equal(await page.evaluate(key=>window[key],'ga-disable-'+id),true);
  assert.deepEqual(await context.cookies(),[]);
  await page.evaluate(()=>history.pushState({},'','/frete'));
  assert.equal(await page.evaluate(()=>window.nandicesAnalytics.length),beforeExpiry);
 }finally{
  await browser?.close();
  await vite.close();
 }
});
