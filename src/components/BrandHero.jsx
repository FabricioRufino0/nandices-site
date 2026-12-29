import React from 'react';
import BrandName from './BrandName.jsx';

export default function BrandHero({docinhos=false}){
 const scrollTo = selector => {
  const options={behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'};
  const target=document.querySelector(selector);
  target?.scrollIntoView(options);
  // Re-align after lazy imagery below the fold has claimed its final layout space.
  window.setTimeout(()=>document.querySelector(selector)?.scrollIntoView(options),450);
 };
 const image=<img className="brand-hero__image" src={docinhos?'/images/docinhos/docinhos-hero.webp':'/images/brand/hero-nandices.png'} width="2172" height="724" loading="eager" fetchPriority="high" decoding="async" alt={docinhos?'Caixinha de brigadeiros variados da Nandices Confeitaria':'Bolo da Nandices Confeitaria'}/>;
 return <section className={docinhos?"hero brand-hero":"hero brand-hero brand-hero--home"} aria-label={docinhos?'Docinhos da Nandices Confeitaria':'Nandices Confeitaria'}>
  <h1 className="wordmark" aria-label={docinhos?'Docinhos da Nandices Confeitaria':'Nandices Confeitaria'}><BrandName/><span>{docinhos?'DOCINHOS ARTESANAIS':'CONFEITARIA'}</span></h1>
  {docinhos?image:<picture><source type="image/webp" srcSet="/images/brand/hero-nandices-768.webp 768w, /images/brand/hero-nandices-1280.webp 1280w, /images/brand/hero-nandices-2048.webp 2048w" sizes="(max-width: 760px) max(780px, 207vw), 100vw"/>{image}</picture>}
  <div className="brand-hero__context" aria-label="Informações rápidas">
   <span>Confeitaria artesanal em Sobradinho, DF</span>
   <span>{docinhos?'12 sabores no catálogo':'Bolos e doces feitos sob encomenda'}</span>
  </div>
  <div className="brand-hero__actions">
   <button type="button" className="button" onClick={()=>scrollTo(docinhos?'#catalog-title':'.cakes')}>{docinhos?'Ver catálogo':'Ver nossos bolos'} <span aria-hidden="true">↗</span></button>
   {docinhos?<a className="button button-secondary" href="/">Ver nossos bolos <span aria-hidden="true">↗</span></a>:<a className="button button-secondary" href="/docinhos">Ver nossos docinhos <span aria-hidden="true">↗</span></a>}
  </div>
 </section>;
}
