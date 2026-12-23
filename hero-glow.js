/* Hero parallax + animation pause (v163). Progressive enhancement only. */
(function(){
  "use strict";
  var hero=document.querySelector("#home .dashboard");
  if(!hero)return;
  var media=hero.querySelector(".hero-media");
  var reduce=window.matchMedia("(prefers-reduced-motion: reduce)");
  var ticking=false, inView=true;
  function apply(){
    ticking=false;
    if(reduce.matches||!media)return;
    var rect=hero.getBoundingClientRect();
    if(rect.bottom<=0||rect.top>=window.innerHeight)return;
    var shift=Math.max(0,Math.min(rect.height*0.22,-rect.top*0.18));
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
  window.addEventListener("resize",request,{passive:true});
  document.addEventListener("visibilitychange",syncState);
  if(reduce.addEventListener)reduce.addEventListener("change",syncState);
  syncState();
})();
