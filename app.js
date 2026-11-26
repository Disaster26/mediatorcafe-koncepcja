(function(){
  var top=document.getElementById('top'),b=document.getElementById('burger'),menu=document.getElementById('menu');
  if(b){
    b.addEventListener('click',function(){var o=top.classList.toggle('open');b.setAttribute('aria-expanded',o)});
    menu.addEventListener('click',function(e){if(e.target.tagName==='A'){top.classList.remove('open');b.setAttribute('aria-expanded','false')}});
  }
  // paski kart: palec natywnie, mysz przeciaganiem i strzalkami
  [].forEach.call(document.querySelectorAll('.pasek'),function(p){
    var x0=0,s0=0,ciag=false,ruch=false;
    p.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;ciag=true;ruch=false;x0=e.clientX;s0=p.scrollLeft});
    window.addEventListener('pointermove',function(e){if(!ciag)return;var d=e.clientX-x0;if(Math.abs(d)>4){ruch=true;p.classList.add('ciag')}p.scrollLeft=s0-d});
    window.addEventListener('pointerup',function(){if(!ciag)return;ciag=false;p.classList.remove('ciag')});
    p.addEventListener('click',function(e){if(ruch){e.preventDefault();ruch=false}},true);
    p.addEventListener('dragstart',function(e){e.preventDefault()});
  });
  [].forEach.call(document.querySelectorAll('.strzalki button'),function(btn){
    btn.addEventListener('click',function(){var p=document.getElementById(btn.dataset.cel),k=p.firstElementChild;p.scrollBy({left:(k?k.offsetWidth+20:300)*btn.dataset.kier,behavior:'smooth'})});
  });
  var f=document.getElementById('formularz');
  if(f)f.addEventListener('submit',function(e){e.preventDefault();document.getElementById('ok').hidden=false});
  var r=document.getElementById('rok');if(r)r.textContent=new Date().getFullYear();
})();
