/* PANACEA sign-in gate: loaded first in the PANACEA home page's <head> (the apps themselves open without it). Sends anyone not signed in on this device to /login/.
   This is a courtesy lock, not security: the site is static and the code is public. */
(function(){
  try{if(localStorage.getItem('panacea.auth')==='1')return}catch(e){}
  document.documentElement.style.display='none';
  location.replace('/login/?next='+encodeURIComponent(location.pathname+location.search+location.hash));
})();
