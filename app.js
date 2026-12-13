(function(){
  var list=document.getElementById('niche-list');
  var niches=(window.POE_CONTENT&&window.POE_CONTENT.niches)||[];
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  function titleHtml(t){
    var parts=String(t).trim().split(/\s+/);
    if(parts.length<2)return esc(t);
    var last=parts.pop();
    return esc(parts.join(' '))+' <em>'+esc(last)+'</em>';
  }
  niches.forEach(function(n,i){
    var num=String(i+1).padStart(2,'0');
    var wrap=document.createElement('div');wrap.className='niche';
    var pieces=(n.pieces||[]);
    var right='';
    if(pieces.length){
      right='<div class="pieces">'+pieces.map(function(p){
        return '<figure class="piece"><img src="'+esc(p.image)+'" alt="'+esc(p.title)+'" loading="lazy"><figcaption><b>'+esc(p.title)+'</b>'+(p.year?' &middot; '+esc(p.year):'')+(p.note?'<br>'+esc(p.note):'')+'</figcaption></figure>';
      }).join('')+'</div>';
    }else{
      right='<ul class="deliverables" aria-label="What you receive">'+n.deliverables.map(function(d,j){
        return '<li><span>'+String(j+1).padStart(2,'0')+'</span><span>'+esc(d)+'</span></li>';
      }).join('')+'</ul>';
    }
    var soon=pieces.length?'':'<p class="niche-soon">Pieces dropping soon. Want samples now? <a href="https://wa.me/2349026804170" target="_blank" rel="noopener">WhatsApp me.</a></p>';
    wrap.innerHTML=
      '<h3><button class="niche-btn" id="btn-'+n.slug+'" aria-expanded="false" aria-controls="panel-'+n.slug+'">'+
      '<span class="niche-num" aria-hidden="true">'+num+'</span>'+
      '<span><span class="niche-title">'+titleHtml(n.title)+'</span><span class="niche-short">'+esc(n.short)+'</span></span>'+
      '<span class="niche-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 4v16M4 12h16"/></svg></span>'+
      '</button></h3>'+
      '<div class="niche-panel" id="panel-'+n.slug+'" aria-labelledby="btn-'+n.slug+'"><div class="niche-panel-inner"><div class="niche-body">'+
      '<div><p class="niche-desc">'+esc(n.description)+'</p>'+soon+'</div>'+right+
      '</div></div></div>';
    list.appendChild(wrap);
    var btn=wrap.querySelector('.niche-btn');var panel=wrap.querySelector('.niche-panel');panel.inert=true;
    btn.addEventListener('click',function(){
      var open=wrap.classList.toggle('open');
      btn.setAttribute('aria-expanded',String(open));panel.inert=!open;
    });
  });
  var reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!reduced&&'IntersectionObserver' in window){
    document.documentElement.classList.add('js-motion');
    var io=new IntersectionObserver(function(entries){
      var batch=0;
      entries.forEach(function(e){
        if(e.isIntersecting){
          e.target.style.setProperty('--d',Math.min(batch,5)*0.07+'s');batch++;
          e.target.classList.add('in');io.unobserve(e.target);
        }
      });
    },{threshold:0.12,rootMargin:'0px 0px -6% 0px'});
    document.querySelectorAll('[data-reveal],.niche').forEach(function(el){io.observe(el)});
    var mq=document.querySelector('.marquee');
    if(mq){
      new IntersectionObserver(function(en){
        mq.classList.toggle('paused',!en[0].isIntersecting);
      }).observe(mq);
    }
  }
  document.getElementById('year').textContent=new Date().getFullYear();
})();
