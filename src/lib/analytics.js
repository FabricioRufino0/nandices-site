import {routeMetadata} from '../data/routes.js';
import {analyticsCookieSeconds} from './cookiePreferences.js';

const analyticsLayer='nandicesAnalytics';
let activeId='';
let analyticsEnabled=false;
let sendPageview;
const fields=['cta_location','product_name','product_category','quantity','event_type','guests','cake_kg','quantity_min','quantity_max','estimated_value','distance_km','trip_mode','failure_kind'];
export const analyticsEvents=new Set(['whatsapp_header','whatsapp_bolo','whatsapp_degustacao','whatsapp_personalizado','whatsapp_product','whatsapp_sweets_estimate','whatsapp_cake_estimate','sweets_estimate_completed','cake_estimate_completed','freight_calculated','freight_calculation_failed','whatsapp_delivery','instagram_click']);
function command(){window[analyticsLayer].push(arguments)}
export function forwardAnalytics(event,data={}){
 if(!analyticsEnabled||!analyticsEvents.has(event))return;
 const safe={};
 for(const key of fields)if(typeof data[key]==='string'||(typeof data[key]==='number'&&Number.isFinite(data[key])))safe[key]=data[key];
 command('event',event,safe);
}
export function disableAnalytics(id){
 analyticsEnabled=false;
 if(id)window['ga-disable-'+id]=true;

 const cookieNames=document.cookie.split(';').map(cookie=>cookie.trim().split('=')[0]);
 const hostnameParts=location.hostname.split('.');
 for(const name of cookieNames.filter(name=>name==='_ga'||name.startsWith('_ga_'))){
  const expired=name+'=; Max-Age=0; Path=/';
  document.cookie=expired;
  for(let index=0;index<hostnameParts.length-1;index++){
   document.cookie=expired+'; Domain='+hostnameParts.slice(index).join('.');
  }
 }
}

export function enableAnalytics(id){
 if(!/^G-[A-Z0-9]+$/.test(id||'')||analyticsEnabled)return;
 analyticsEnabled=true;
 window['ga-disable-'+id]=false;
 if(activeId){
  sendPageview(true);
  return;
 }
 activeId=id;
 // Keep application events recorded before consent out of the Google tag queue.
 window[analyticsLayer]=[];
 command('consent','default',{analytics_storage:'granted',ad_storage:'denied',ad_user_data:'denied',ad_personalization:'denied'});
 command('js',new Date());
 const initialPath=location.pathname.replace(/\/$/,'')||'/';
 command('config',id,{send_page_view:false,cookie_expires:analyticsCookieSeconds,cookie_update:false,allow_google_signals:false,allow_ad_personalization_signals:false,page_location:location.origin+(Object.hasOwn(routeMetadata,initialPath)?initialPath:'/'),page_referrer:''});
 let previous='';
 sendPageview=(force=false)=>{
  if(!analyticsEnabled)return;
  const path=location.pathname.replace(/\/$/,'')||'/';
  if(!Object.hasOwn(routeMetadata,path)||(!force&&path===previous))return;
  const page={page_title:routeMetadata[path].title,page_location:location.origin+path,page_referrer:previous?location.origin+previous:''};
  command('set',page);
  command('event','page_view',page);
  previous=path;
 };
 const pageview=()=>sendPageview();
 // Current links load documents; also cover future History API navigation.
 for(const method of ['pushState','replaceState']){
  const original=history[method];
  history[method]=function(...args){const result=original.apply(this,args);pageview();return result};
 }
 window.addEventListener('popstate',pageview);
 pageview();
 const script=document.createElement('script');script.async=true;
 script.src=`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}&l=${analyticsLayer}`;
 document.head.appendChild(script);
}
