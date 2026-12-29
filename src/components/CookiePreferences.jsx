import React,{useEffect,useRef,useState} from 'react';
import {disableAnalytics,enableAnalytics} from '../lib/analytics.js';
import {consentKey,readCookieChoice,saveCookieChoice} from '../lib/cookiePreferences.js';

const measurementId=import.meta.env.VITE_GA_MEASUREMENT_ID;

export default function CookiePreferences({settingsOpen,onClose,onManage}){
 const [ready,setReady]=useState(false);
 const [record,setRecord]=useState(null);
 const choice=record?.choice;
 const heading=useRef(null);

 function applyChoice(next){
  if(next?.choice==='accepted')enableAnalytics(measurementId);
  else disableAnalytics(measurementId);
  setRecord(next);
 }

 useEffect(()=>{
  const sync=()=>applyChoice(readCookieChoice());
  sync();
  setReady(true);
  const onStorage=event=>{
   if(event.key===consentKey||event.key===null)sync();
  };
  const onVisible=()=>{if(!document.hidden)sync();};
  document.addEventListener('visibilitychange',onVisible);
  window.addEventListener('storage',onStorage);
  const onPageShow=event=>{if(event.persisted)sync();};
  window.addEventListener('pageshow',onPageShow);
  return ()=>{
   document.removeEventListener('visibilitychange',onVisible);
   window.removeEventListener('storage',onStorage);
   window.removeEventListener('pageshow',onPageShow);
  };
 },[]);

 useEffect(()=>{
  if(!record)return;
  let timer;
  function checkExpiry(){
   const remaining=record.expiresAt-Date.now();
   if(remaining<=0){
    applyChoice(readCookieChoice());
    return;
   }
   // A browser timeout accepts at most a signed 32-bit delay.
   timer=window.setTimeout(checkExpiry,Math.min(remaining,2_147_483_647));
  }
  checkExpiry();
  return ()=>window.clearTimeout(timer);
 },[record]);

 useEffect(()=>{
  if(settingsOpen)heading.current?.focus();
 },[settingsOpen]);

 function choose(next){
  applyChoice(saveCookieChoice(next));
  onClose();
 }

 if(!ready||(!settingsOpen&&(!measurementId||choice)))return null;

 return <section className="cookie-panel" aria-labelledby="cookie-heading" onKeyDown={event=>{
  if(event.key==='Escape'&&settingsOpen)onClose();
 }}>
  <h2 id="cookie-heading" ref={heading} tabIndex={-1}>{settingsOpen?'Preferências de cookies':'Cookies do site'}</h2>
  {!measurementId ? <p>O Google Analytics está desativado nesta versão do site.</p> : <>
  <p>Guardamos sua escolha neste navegador. Com sua permissão, usamos o Google Analytics para medir visitas e interações com o site.</p>
  {settingsOpen&&<p><strong>Cookies de análise:</strong> {choice==='accepted'?'permitidos':'desativados'}. Você pode mudar essa escolha a qualquer momento.</p>}
  <p><a href="/privacidade#cookies">Como usamos cookies</a></p>
  </>}
  <div className="cookie-panel__actions">
   {measurementId&&<>
   <button type="button" onClick={()=>choose('rejected')}>Rejeitar cookies de análise</button>
   <button type="button" onClick={()=>choose('accepted')}>Aceitar cookies de análise</button>
   </>}
   {settingsOpen
    ? <button type="button" onClick={onClose}>Fechar preferências</button>
    : <button type="button" onClick={onManage}>Gerenciar cookies</button>}
  </div>
 </section>;
}
