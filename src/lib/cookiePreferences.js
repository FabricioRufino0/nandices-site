export const consentKey='nandices.cookie-preferences.v1';
export const analyticsCookieSeconds=180*24*60*60;

export function readCookieChoice(){
 try{
  const record=JSON.parse(localStorage.getItem(consentKey));
  if(['accepted','rejected'].includes(record?.choice)&&Number.isSafeInteger(record.expiresAt)&&record.expiresAt>Date.now())return record;
 }catch{
  // Storage can be unavailable or contain a malformed preference.
 }
 return null;
}

export function saveCookieChoice(choice){
 const record={choice,expiresAt:Date.now()+analyticsCookieSeconds*1000};
 try{
  localStorage.setItem(consentKey,JSON.stringify(record));
 }catch{
  // The current page can still honor a choice without storing it.
 }
 return record;
}
