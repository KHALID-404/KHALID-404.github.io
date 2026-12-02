
(function(){
  var root=document.documentElement,key='fs-theme',btn=document.querySelector('.theme');
  try{var s=localStorage.getItem(key); if(s) root.dataset.theme=s;}catch(e){}
  if(btn) btn.addEventListener('click',function(){
    var dark=root.dataset.theme?root.dataset.theme==='dark'
      :matchMedia('(prefers-color-scheme:dark)').matches;
    root.dataset.theme=dark?'light':'dark';
    try{localStorage.setItem(key,root.dataset.theme);}catch(e){}
  });
  var links=[].slice.call(document.querySelectorAll('.toc a'));
  if(links.length&&'IntersectionObserver' in window){
    var map={};links.forEach(function(a){var t=document.querySelector(a.getAttribute('href'));
      if(t)map[t.id]=a;});
    var io=new IntersectionObserver(function(es){
      es.forEach(function(e){var a=map[e.target.id];if(!a)return;
        if(e.isIntersecting){links.forEach(function(x){x.removeAttribute('aria-current');});
          a.setAttribute('aria-current','true');}});
    },{rootMargin:'-20% 0px -70% 0px'});
    Object.keys(map).forEach(function(id){io.observe(document.getElementById(id));});
  }
})();
