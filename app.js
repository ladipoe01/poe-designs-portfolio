(function(){
  var list=document.getElementById('niche-list');
  var niches=(window.POE_CONTENT&&window.POE_CONTENT.niches)||[];
  function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
  niches.forEach(function(n,i){
    var num=String(i+1).padStart(2,'0');
    var wrap=document.createElement('div');wrap.className='niche';
    var pieces=(n.pieces||[]);
    var body='';
    if(pieces.length){
      body='<div class="pieces">'+pieces.map(function(p){
        return '<figure class="piece"><img src="'+esc(p.image)+'" alt="'+esc(p.title)+'" loading="lazy"><figcaption><b>'+esc(p.title)+'</b>'+(p.year?' · '+esc(p.year):'')+(p.note?'<br>'+esc(p.note):'')+'</figcaption></figure>';
      }).join('')+'</div>';
    }else{
      body='<p class="niche-soon">Selected pieces landing soon. Ask for samples on WhatsApp.</p><div class="tiles">'+n.deliverables.map(function(d){
        return '<div class="tile"><b>'+esc(d)+'</b></div>';
      }).join('')+'</div>';
    }
    wrap.innerHTML=
      '<h3 style="margin:0"><button class="niche-btn" id="btn-'+n.slug+'" aria-expanded="false" aria-controls="panel-'+n.slug+'">'+
      '<span class="niche-num" aria-hidden="true">'+num+'</span>'+
      '<span><span class="niche-title">'+esc(n.title)+'</span><span class="niche-short">'+esc(n.short)+'</span></span>'+
      '<span class="niche-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 4v16M4 12h16"/></svg></span>'+
      '</button></h3>'+
      '<div class="niche-panel" id="panel-'+n.slug+'" aria-labelledby="btn-'+n.slug+'"><div class="niche-panel-inner"><div class="niche-body">'+
      '<p class="niche-desc">'+esc(n.description)+'</p>'+body+
      '</div></div></div>';
    list.appendChild(wrap);
    var btn=wrap.querySelector('.niche-btn');var panel=wrap.querySelector('.niche-panel');panel.inert=true;
    btn.addEventListener('click',function(){
      var open=wrap.classList.toggle('open');
      btn.setAttribute('aria-expanded',String(open));panel.inert=!open;
    });
  });
  document.getElementById('year').textContent=new Date().getFullYear();
})();
