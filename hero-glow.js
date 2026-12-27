/* Hero parallax + animation pause (v163, geometry cached v191). Progressive enhancement only. */
(function(){
  "use strict";
  var hero=document.querySelector("#home .dashboard");
  if(!hero)return;
  var media=hero.querySelector(".hero-media");
  var reduce=window.matchMedia("(prefers-reduced-motion: reduce)");
  var ticking=false, inView=true;
  var heroTop=0,heroHeight=0;
  function measure(){
    var rect=hero.getBoundingClientRect();
    heroTop=rect.top+window.scrollY;
    heroHeight=rect.height;
  }
  function apply(){
    ticking=false;
    if(reduce.matches||!media)return;
    var top=heroTop-window.scrollY;
    if(top+heroHeight<=0||top>=window.innerHeight)return;
    var shift=Math.max(0,Math.min(heroHeight*0.22,-top*0.18));
    media.style.transform="translate3d(0,"+shift.toFixed(1)+"px,0) scale(1.1)";
  }
  function request(){
    if(ticking||reduce.matches||!inView||document.hidden)return;
    ticking=true;
    window.requestAnimationFrame(apply);
  }
  function syncState(){
    var paused=reduce.matches||!inView||document.hidden;
    hero.classList.toggle("hero-anim-paused",paused);
    hero.classList.toggle("hero-parallax",!reduce.matches);
    if(reduce.matches&&media)media.style.transform="";
    request();
  }
  if("IntersectionObserver" in window){
    new IntersectionObserver(function(entries){
      inView=entries[0].isIntersecting;
      syncState();
    },{threshold:0}).observe(hero);
  }
  window.addEventListener("scroll",request,{passive:true});
  window.addEventListener("resize",function(){measure();request();},{passive:true});
  document.addEventListener("visibilitychange",syncState);
  if(reduce.addEventListener)reduce.addEventListener("change",syncState);
  measure();
  syncState();
})();
