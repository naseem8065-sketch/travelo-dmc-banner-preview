(function(){
  'use strict';
  var REGISTER='agent-registration.html';
  var LOGIN='/agent-pilot/';
  function navMarkup(){return '<a href="sri-lanka-dmc.html">Sri Lanka</a><a href="ground-handling-services.html">Services</a><a href="sri-lanka-itineraries.html">Itineraries</a><a href="index.html#why">Why Travelo</a><a href="about.html">About</a><a class="mobile-login-link" href="'+LOGIN+'">Agent Login</a><a class="mobile-register-link" href="'+REGISTER+'">Register as Agent</a>';}
  function headerMarkup(){return '<div class="wrap nav"><a class="brand" href="index.html"><img src="./logo.webp" alt="Travelo DMC" class="site-logo site-logo--color" width="180" height="62"><img src="./logo-white.webp" alt="" aria-hidden="true" class="site-logo site-logo--white" width="180" height="62"></a><nav class="nav-links" id="navLinks" aria-label="Main navigation">'+navMarkup()+'</nav><div class="nav-cta"><a href="'+LOGIN+'" class="btn btn-ghost focus-nav-login">Agent Login</a><a href="'+REGISTER+'" class="btn nav-register btn-primary focus-nav-register">Register as Agent</a><button class="nav-toggle" id="navToggle" type="button" aria-label="Open menu" aria-expanded="false"><span></span></button></div></div>';}
  function markActive(nav){
    var page=(location.pathname.split('/').pop()||'index.html').toLowerCase();
    var hash=(location.hash||'').toLowerCase();
    nav.querySelectorAll('a').forEach(function(a){
      var raw=(a.getAttribute('href')||'').toLowerCase();
      var parts=raw.split('#');
      var href=parts[0];
      var target=parts[1]?'#'+parts[1]:'';
      var active=false;
      if(page==='index.html'){
        if(hash==='#why')active=target==='#why';
        else active=href==='sri-lanka-dmc.html';
      }else active=href===page;
      a.classList.toggle('active',active);
    });
  }
  function unifyHeader(){
    var header=document.querySelector('header.site-header,header.simple-head');
    if(!header)return;
    header.className='site-header over-dark focus-legacy-nav focus-unified-header';
    header.id='header';
    header.innerHTML=headerMarkup();
    var nav=header.querySelector('#navLinks');
    var toggle=header.querySelector('#navToggle');
    markActive(nav);
    window.addEventListener('hashchange',function(){markActive(nav);});
    toggle.addEventListener('click',function(){
      var open=nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded',open?'true':'false');
    });
    nav.querySelectorAll('a').forEach(function(a){a.addEventListener('click',function(){nav.classList.remove('open');toggle.setAttribute('aria-expanded','false');});});
    var onScroll=function(){header.classList.toggle('scrolled',window.scrollY>8);};
    onScroll();
    window.addEventListener('scroll',onScroll,{passive:true});
  }
  function applyPresentation(){
    unifyHeader();
    var main=document.querySelector('main');
    if(main&&!document.querySelector('.focus-policy-present')&&!document.querySelector('.focus-home')){
      var n=document.createElement('div');
      n.className='focus-access-note focus-policy-present';
      n.innerHTML='<strong>Trade access policy:</strong> trade enquiries and indicative quotations are welcome before registration. Full agency registration and manual approval are required before confirmed booking and protected Agent Pilot access. <a href="'+REGISTER+'">Register as Agent</a>.';
      main.insertBefore(n,main.firstChild);
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',applyPresentation);else applyPresentation();
})();
