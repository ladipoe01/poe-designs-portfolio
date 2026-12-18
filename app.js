(function(){
  var list=document.getElementById('niche-list');
  var niches=((window.POE_CONTENT&&window.POE_CONTENT.niches)||[]).filter(function(n){return n.pieces&&n.pieces.length;});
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
        return '<figure class="piece"><button type="button" class="piece-open" data-full="'+esc(p.image)+'"'+(p.video?' data-video="'+esc(p.video)+'"':'')+' data-title="'+esc(p.title)+'" data-note="'+esc(p.note||'')+'"'+(p.thinking?' data-thinking="'+esc(JSON.stringify(p.thinking))+'"':'')+' aria-label="View full design: '+esc(p.title)+'"><img src="'+esc(p.image)+'" alt="'+esc(p.title)+'" loading="lazy"><span class="piece-zoom" aria-hidden="true">'+(p.video?'Play':'View full')+'</span></button><figcaption><b>'+esc(p.title)+'</b>'+(p.year?' &middot; '+esc(p.year):'')+(p.note?'<br>'+esc(p.note):'')+'</figcaption></figure>';
      }).join('')+'</div>';
    }else{
      right='<ul class="deliverables" aria-label="What you receive">'+n.deliverables.map(function(d,j){
        return '<li><span aria-hidden="true"></span><span>'+esc(d)+'</span></li>';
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

  /* Full picture lightbox: click any piece to see it uncropped */
  var lb=document.createElement('div');lb.className='lightbox';lb.hidden=true;
  lb.setAttribute('role','dialog');lb.setAttribute('aria-modal','true');lb.setAttribute('aria-label','Full design view');
  lb.innerHTML='<button type="button" class="lb-close" aria-label="Close">&times;</button>'+
    '<button type="button" class="lb-prev" aria-label="Previous design">&#8249;</button>'+
    '<figure class="lb-fig"><img alt=""><video controls playsinline hidden></video><figcaption><b></b><span></span><div class="lb-thinking" hidden></div><button type="button" class="lb-more" hidden>Show thinking</button></figcaption></figure>'+
    '<button type="button" class="lb-next" aria-label="Next design">&#8250;</button>'+
    '<p class="lb-count"></p>';
  document.body.appendChild(lb);
  var lbImg=lb.querySelector('img'),lbVid=lb.querySelector('video'),lbTitle=lb.querySelector('figcaption b'),
      lbNote=lb.querySelector('figcaption span'),lbCount=lb.querySelector('.lb-count'),lbThink=lb.querySelector('.lb-thinking'),lbMore=lb.querySelector('.lb-more');
  var lbItems=[],lbIdx=0,lbReturn=null;
  function lbShow(){
    var it=lbItems[lbIdx];if(!it)return;
    var vid=it.getAttribute('data-video');
    if(vid){lbImg.hidden=true;lbVid.hidden=false;lbVid.poster=it.getAttribute('data-full');if(lbVid.getAttribute('src')!==vid){lbVid.src=vid;}lbVid.play().catch(function(){});}
    else{lbVid.pause();lbVid.hidden=true;lbImg.hidden=false;lbImg.src=it.getAttribute('data-full');}
    lbImg.alt=it.getAttribute('data-title');
    lbTitle.textContent=it.getAttribute('data-title');
    lbNote.textContent=it.getAttribute('data-note')||'';
    var th=null;try{th=JSON.parse(it.getAttribute('data-thinking')||'null');}catch(e){}
    lb.classList.toggle('has-thinking',!!th);lb.classList.remove('thinking-open');
    if(th){
      lbThink.innerHTML='<div class="lb-note lb-extra"><b>Problem</b><p></p></div><div class="lb-note"><b>Decision</b><p></p></div><div class="lb-note lb-extra"><b>Result</b><p></p></div>';
      var ps=lbThink.querySelectorAll('p');ps[0].textContent=th.problem||'';ps[1].textContent=th.decision||'';ps[2].textContent=th.result||'';
      lbThink.hidden=false;lbMore.hidden=false;lbMore.textContent='Show thinking';
    }else{lbThink.hidden=true;lbThink.innerHTML='';lbMore.hidden=true;}
    lbCount.textContent=(lbIdx+1)+' / '+lbItems.length;
  }
  function lbOpen(btn){
    var panel=btn.closest('.niche-panel');
    lbItems=Array.prototype.slice.call((panel||document).querySelectorAll('.piece-open'));
    lbIdx=Math.max(0,lbItems.indexOf(btn));lbReturn=btn;
    lb.hidden=false;document.body.style.overflow='hidden';lbShow();
    lb.querySelector('.lb-close').focus();
  }
  function lbClose(){
    lb.hidden=true;document.body.style.overflow='';lbImg.removeAttribute('src');lbVid.pause();lbVid.removeAttribute('src');lbVid.load();
    if(lbReturn)lbReturn.focus();
  }
  document.addEventListener('click',function(e){
    var btn=e.target.closest?e.target.closest('.piece-open'):null;
    if(btn){lbOpen(btn);return;}
    if(e.target===lb)lbClose();
  });
  lbMore.addEventListener('click',function(){var open=lb.classList.toggle('thinking-open');lbMore.textContent=open?'Hide thinking':'Show thinking';});
  lb.querySelector('.lb-close').addEventListener('click',lbClose);
  lb.querySelector('.lb-prev').addEventListener('click',function(){lbIdx=(lbIdx-1+lbItems.length)%lbItems.length;lbShow();});
  lb.querySelector('.lb-next').addEventListener('click',function(){lbIdx=(lbIdx+1)%lbItems.length;lbShow();});
  document.addEventListener('keydown',function(e){
    if(lb.hidden)return;
    if(e.key==='Escape')lbClose();
    else if(e.key==='ArrowLeft'){lbIdx=(lbIdx-1+lbItems.length)%lbItems.length;lbShow();}
    else if(e.key==='ArrowRight'){lbIdx=(lbIdx+1)%lbItems.length;lbShow();}
  });
  var touchX=null;
  lb.addEventListener('touchstart',function(e){touchX=e.changedTouches[0].clientX;},{passive:true});
  lb.addEventListener('touchend',function(e){
    if(touchX===null)return;
    var dx=e.changedTouches[0].clientX-touchX;touchX=null;
    if(Math.abs(dx)<40)return;
    lbIdx=(lbIdx+(dx<0?1:-1)+lbItems.length)%lbItems.length;lbShow();
  },{passive:true});
  /* Theme toggle: device default until the visitor chooses */
  var themeBtn=document.getElementById('theme-toggle');
  function paintThemeBtn(){
    var dark=document.documentElement.getAttribute('data-theme')==='dark';
    if(themeBtn){themeBtn.innerHTML=dark?'&#9728;':'&#9789;';
      themeBtn.setAttribute('aria-label',dark?'Switch to light mode':'Switch to dark mode');}
  }
  paintThemeBtn();
  if(themeBtn)themeBtn.addEventListener('click',function(){
    var next=document.documentElement.getAttribute('data-theme')==='dark'?'light':'dark';
    function apply(){
      document.documentElement.setAttribute('data-theme',next);
      try{localStorage.setItem('poe-theme',next);}catch(e){}
      paintThemeBtn();
    }
    if(!document.startViewTransition||window.matchMedia('(prefers-reduced-motion: reduce)').matches){apply();return;}
    var r=themeBtn.getBoundingClientRect();
    var x=r.left+r.width/2,y=r.top+r.height/2;
    var end=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
    window.__themeSwitching=true;
    setTimeout(function(){window.__themeSwitching=false;},700);
    var vt=document.startViewTransition(apply);
    vt.ready.then(function(){
      document.documentElement.animate(
        {clipPath:['circle(0px at '+x+'px '+y+'px)','circle('+end+'px at '+x+'px '+y+'px)']},
        {duration:520,easing:'cubic-bezier(.16,1,.3,1)',pseudoElement:'::view-transition-new(root)'}
      );
    }).catch(function(){});
  });
  window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change',function(e){
    var saved=null;try{saved=localStorage.getItem('poe-theme');}catch(err){}
    if(saved!=='light'&&saved!=='dark'){
      document.documentElement.setAttribute('data-theme',e.matches?'dark':'light');paintThemeBtn();
    }
  });
  /* 3D spinning ring of selected designs */
  (function(){
    var host=document.getElementById('hero-carousel');if(!host)return;
    var picks=[
      ['assets/work/vanta-hero.jpg','VANTA brand identity'],
      ['assets/work/pray-and-praise.jpg','Pray and Praise poster'],
      ['assets/work/cruise-control.jpg','Cruise Control poster'],
      ['assets/work/tropical-paradise-picnic.jpg','Tropical Paradise picnic poster'],
      ['assets/work/poe-portrait-poster.jpg','Poe portrait poster'],
      ['assets/work/from-campus-to-cashflow.jpg','From Campus to Cashflow poster'],
      ['assets/work/in-his-vineyard.jpg','In His Vineyard church flyer'],
      ['assets/work/paddy-yo-for-su-26.jpg','Paddy-Yo campaign poster'],
      ['assets/work/coffee-break-flyer.jpg','Coffee break flyer'],
      ['assets/work/super-poe.jpg','Super Poe poster']
    ];
    var ring=document.createElement('div');ring.className='hero-ring';host.appendChild(ring);
    picks.forEach(function(p,i){
      var card=document.createElement('div');card.className='hero-card';
      card.style.setProperty('--a',(i*360/picks.length)+'deg');
      var img=document.createElement('img');img.src=p[0];img.alt=p[1];img.loading='eager';img.decoding='async';
      card.appendChild(img);ring.appendChild(card);
    });
    function radius(){
      var w=host.clientWidth;
      var r=innerWidth<=760?Math.max(150,w*0.44):Math.max(255,Math.min(390,w*0.62));
      ring.style.setProperty('--r',r+'px');
      host.querySelectorAll('.hero-card').forEach(function(c){c.style.setProperty('--r',r+'px');});
    }
    radius();window.addEventListener('resize',radius);
    var angle=0,vel=0.12,dragging=false,lastX=0,paused=false;
    host.addEventListener('pointerdown',function(e){dragging=true;lastX=e.clientX;vel=0;host.setPointerCapture(e.pointerId);});
    host.addEventListener('pointermove',function(e){
      if(!dragging)return;
      var dx=e.clientX-lastX;lastX=e.clientX;
      angle+=dx*0.35;vel=dx*0.35;
    });
    function endDrag(){dragging=false;}
    host.addEventListener('pointerup',endDrag);
    host.addEventListener('pointercancel',endDrag);
    host.addEventListener('mouseenter',function(){paused=true;});
    host.addEventListener('mouseleave',function(){paused=false;});
    var reduceMotion=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var heroVisible=true;
    if('IntersectionObserver' in window){
      new IntersectionObserver(function(en){heroVisible=en[0].isIntersecting;}).observe(host);
    }
    (function spin(){
      if(!dragging&&heroVisible&&!window.__themeSwitching){
        if(!paused&&!reduceMotion)vel+=(0.12-vel)*0.012;
        else vel*=0.97;
        angle+=vel;
      }
      ring.style.transform=(innerWidth<=760?'rotateY('+angle+'deg)':'rotateX(-8deg) rotateZ(-4deg) rotateY('+angle+'deg)');
      requestAnimationFrame(spin);
    })();
  })();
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
  if(!reduced){
    var palette=['#ffc61a','#6a74e1','#e16a74','#74e16a','#f5f7ff','#2a38d5'];
    var fine=window.matchMedia('(pointer:fine)').matches;
    var layer=document.createElement('div');layer.className='ink-layer';layer.setAttribute('aria-hidden','true');document.body.appendChild(layer);

    /* Hero letters: ink blocks that jump under the hand */
    var h1=document.getElementById('hero-title');var chars=[];
    if(h1){
      h1.setAttribute('aria-label','Designed to be remembered.');
      h1.querySelectorAll('.line > span').forEach(function(line){
        var nodes=Array.prototype.slice.call(line.childNodes);
        line.textContent='';line.setAttribute('aria-hidden','true');
        nodes.forEach(function(node){
          var isEm=node.nodeType===1;
          String(node.textContent).split(/(\s+)/).forEach(function(word){
            if(!word)return;
            if(/^\s+$/.test(word)){line.appendChild(document.createTextNode(' '));return}
            var wrap=document.createElement('span');wrap.className='word';
            word.split('').forEach(function(ch){
              var s=document.createElement('span');s.className=isEm?'char em-char':'char';
              s.textContent=ch;wrap.appendChild(s);chars.push(s);
            });
            line.appendChild(wrap);
          });
        });
      });
      setTimeout(function(){h1.classList.add('settled')},1250);
      var hero=document.querySelector('.hero');var raf=0,lastPoint=null;
      function paintLetters(){
        raf=0;if(!lastPoint)return;
        chars.forEach(function(s,i){
          var r=s.getBoundingClientRect();
          var dx=lastPoint.x-(r.left+r.width/2),dy=lastPoint.y-(r.top+r.height/2);
          var d=Math.hypot(dx,dy),reach=Math.max(118,r.width*3.1);
          var f=Math.max(0,1-d/reach);f=f*f*(3-2*f);
          if(f<0.02){s.style.transform='';s.style.color='';return}
          var lift=-f*Math.min(34,r.height*.24);
          var tilt=(dx<0?1:-1)*f*7;
          s.style.transform='translateY('+lift+'px) rotate('+tilt+'deg) scale('+(1+f*.13)+')';
          s.style.color=palette[i%palette.length];
        });
      }
      hero.addEventListener('pointermove',function(e){
        lastPoint={x:e.clientX,y:e.clientY};
        if(!raf)raf=requestAnimationFrame(paintLetters);
        var hr=hero.getBoundingClientRect();
        var nx=(e.clientX-hr.left)/hr.width-.5,ny=(e.clientY-hr.top)/hr.height-.5;
        hero.querySelectorAll('.shape').forEach(function(sh){
          var depth=parseFloat(sh.getAttribute('data-depth')||0);
          sh.style.setProperty('--px',(nx*depth)+'px');
          sh.style.setProperty('--py',(ny*depth)+'px');
        });
      },{passive:true});
      hero.addEventListener('pointerleave',function(){
        lastPoint=null;chars.forEach(function(s){s.style.transform='';s.style.color=''});
        hero.querySelectorAll('.shape').forEach(function(sh){sh.style.setProperty('--px','0px');sh.style.setProperty('--py','0px')});
      });
      hero.addEventListener('pointerdown',function(e){lastPoint={x:e.clientX,y:e.clientY};paintLetters()},{passive:true});
    }

    /* Magnetic controls */
    if(fine)document.querySelectorAll('.btn,.header-contact').forEach(function(el){
      el.addEventListener('pointermove',function(e){
        var r=el.getBoundingClientRect();
        el.style.setProperty('--mx',((e.clientX-r.left)/r.width-.5)*14+'px');
        el.style.setProperty('--my',((e.clientY-r.top)/r.height-.5)*10+'px');
      });
      el.addEventListener('pointerleave',function(){el.style.setProperty('--mx','0px');el.style.setProperty('--my','0px')});
    });

    /* Cursor ink trail, desktop only, capped */
    if(fine){
      var lastTrail=0,trailCount=0,trailIndex=0;
      window.addEventListener('pointermove',function(e){
        var now=performance.now();
        if(now-lastTrail<30||trailCount>34)return;lastTrail=now;trailCount++;
        var dot=document.createElement('span');dot.className='ink-dot';
        var size=7+Math.random()*10;
        dot.style.cssText='left:'+(e.clientX-size/2)+'px;top:'+(e.clientY-size/2)+'px;width:'+size+'px;height:'+size+'px;background:'+palette[trailIndex++%palette.length];
        layer.appendChild(dot);
        var driftX=(Math.random()-.5)*34,driftY=18+Math.random()*30;
        dot.animate([
          {transform:'translate(0,0) scale(1)',opacity:.9},
          {transform:'translate('+driftX+'px,'+driftY+'px) scale(.15)',opacity:0}
        ],{duration:900+Math.random()*300,easing:'cubic-bezier(.16,1,.3,1)'}).onfinish=function(){dot.remove();trailCount--};
      },{passive:true});
    }

    /* Shape burst on contact actions */
    function burst(x,y,count){
      for(var i=0;i<count;i++){
        var bit=document.createElement('span');bit.className='burst-bit';
        var size=16+Math.random()*20,round=Math.random()>.62,star=!round&&Math.random()>.5;
        bit.style.cssText='left:'+x+'px;top:'+y+'px;width:'+size+'px;height:'+(round||star?size:size*.45)+'px;background:'+palette[i%palette.length]+(round?';border-radius:50%':star?';clip-path:polygon(50% 0,63% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,37% 35%)':'');
        layer.appendChild(bit);
        var angle=(Math.PI*2*i/count)+(Math.random()-.5)*.7;
        var dist=70+Math.random()*150;
        var dx=Math.cos(angle)*dist,dy=Math.sin(angle)*dist-42;
        (function(el,dx,dy){
          el.animate([
            {transform:'translate(-50%,-50%) rotate(0deg) scale(1)',opacity:1,offset:0},{opacity:1,offset:.55},
            {transform:'translate(calc(-50% + '+dx+'px),calc(-50% + '+(dy+72)+'px)) rotate('+(Math.random()*420-210)+'deg) scale(.35)',opacity:0}
          ],{duration:950+Math.random()*380,easing:'cubic-bezier(.16,1,.3,1)'}).onfinish=function(){el.remove()};
        })(bit,dx,dy);
      }
    }
    document.querySelectorAll('.contact-email,.btn-yellow,.header-contact').forEach(function(el){
      el.addEventListener('pointerdown',function(e){burst(e.clientX,e.clientY,24)},{passive:true});
    });
    document.querySelectorAll('.niche-btn').forEach(function(btn){
      btn.addEventListener('click',function(e){
        if(btn.getAttribute('aria-expanded')==='true'){
          var r=btn.querySelector('.niche-num').getBoundingClientRect();
          burst(r.left+r.width/2,r.top+r.height/2,16);
        }
      });
    });

    /* Marquee and badge share one rAF loop. Scroll pushes both. */
    var track=document.querySelector('.marquee-track');
    var marquee=document.querySelector('.marquee');
    var badgeSvg=document.querySelector('.hero-badge svg');
    var mx=0,lastScroll=window.scrollY,scrollVel=0,lastTime=performance.now(),marqueeVisible=true,marqueeHover=false;
    if(marquee){
      new IntersectionObserver(function(en){marqueeVisible=en[0].isIntersecting}).observe(marquee);
      marquee.addEventListener('pointerenter',function(){marqueeHover=true});
      marquee.addEventListener('pointerleave',function(){marqueeHover=false});
    }
    function loop(now){
      var dt=Math.min(50,now-lastTime)/1000;lastTime=now;
      var sy=window.scrollY,delta=sy-lastScroll;lastScroll=sy;
      scrollVel=scrollVel*.86+delta*.14;
      if(track&&marqueeVisible&&!marqueeHover){
        var half=track.scrollWidth/2;
        var speed=-(52+Math.max(-260,Math.min(340,scrollVel*9)));
        mx+=speed*dt;
        if(half>0){while(mx<=-half)mx+=half;while(mx>0)mx-=half}
        track.style.transform='translateX('+mx+'px) skewX('+Math.max(-5,Math.min(5,scrollVel*-.12))+'deg)';
      }
      if(badgeSvg)badgeSvg.style.setProperty('--badge-rot',(now*.012+sy*.22)+'deg');
      requestAnimationFrame(loop);
    }
    requestAnimationFrame(loop);

    /* Whole-site interactivity: every section reacts to the hand */
    var deepPalette=['#151c6a','#2a38d5','#d52a38','#951e27','#27951e','#1c6a15'];
    function splitLetters(el){
      var label=el.textContent.replace(/\s+/g,' ').trim();
      el.setAttribute('aria-label',label);
      var out=[];
      function walk(node,em){
        Array.prototype.slice.call(node.childNodes).forEach(function(child){
          if(child.nodeType===3){
            var frag=document.createDocumentFragment();
            child.textContent.split(/(\s+)/).forEach(function(word){
              if(!word)return;
              if(/^\s+$/.test(word)){frag.appendChild(document.createTextNode(' '));return}
              var wrap=document.createElement('span');wrap.className='word';wrap.setAttribute('aria-hidden','true');
              word.split('').forEach(function(ch){
                var s=document.createElement('span');s.className='char';
                if(em)s.style.fontStyle='italic';
                s.textContent=ch;wrap.appendChild(s);out.push(s);
              });
              frag.appendChild(wrap);
            });
            node.replaceChild(frag,child);
          }else if(child.nodeType===1&&child.tagName!=='BR'){
            walk(child,em||child.tagName==='EM');
          }
        });
      }
      walk(el,false);
      return out;
    }
    /* Reactive headlines in every section, same jump as the hero */
    document.querySelectorAll('[data-reactive]').forEach(function(h){
      var letters=splitLetters(h);
      var section=h.closest('section')||h.parentElement;
      var dark=section.classList.contains('contact');
      var pal=dark?palette:deepPalette;
      var raf2=0,pt=null;
      function paint(){
        raf2=0;if(!pt)return;
        letters.forEach(function(s,i){
          var r=s.getBoundingClientRect();
          var dx=pt.x-(r.left+r.width/2),dy=pt.y-(r.top+r.height/2);
          var d=Math.hypot(dx,dy),reach=Math.max(104,r.width*3.1);
          var f=Math.max(0,1-d/reach);f=f*f*(3-2*f);
          if(f<0.02){s.style.transform='';s.style.color='';return}
          s.style.transform='translateY('+(-f*Math.min(26,r.height*.22))+'px) rotate('+((dx<0?1:-1)*f*7)+'deg) scale('+(1+f*.14)+')';
          s.style.color=pal[i%pal.length];
        });
      }
      section.addEventListener('pointermove',function(e){
        pt={x:e.clientX,y:e.clientY};
        if(!raf2)raf2=requestAnimationFrame(paint);
        var sr=section.getBoundingClientRect();
        var nx=(e.clientX-sr.left)/sr.width-.5,ny=(e.clientY-sr.top)/sr.height-.5;
        section.querySelectorAll('.section-shapes .shape').forEach(function(sh){
          var depth=parseFloat(sh.getAttribute('data-depth')||0);
          var px=nx*depth,py=ny*depth;
          if(sh.hasAttribute('data-flee')){
            var r=sh.getBoundingClientRect();
            var dx=(r.left+r.width/2)-e.clientX,dy=(r.top+r.height/2)-e.clientY;
            var d=Math.hypot(dx,dy);
            if(d<190&&d>0){var push=(190-d)/190*64;px+=dx/d*push;py+=dy/d*push}
          }
          sh.style.setProperty('--px',px+'px');
          sh.style.setProperty('--py',py+'px');
        });
      },{passive:true});
      section.addEventListener('pointerdown',function(e){pt={x:e.clientX,y:e.clientY};paint()},{passive:true});
      section.addEventListener('pointerleave',function(){
        pt=null;letters.forEach(function(s){s.style.transform='';s.style.color=''});
        section.querySelectorAll('.section-shapes .shape').forEach(function(sh){sh.style.setProperty('--px','0px');sh.style.setProperty('--py','0px')});
      });
    });
    /* Chips pop and throw shapes */
    document.querySelectorAll('.chip').forEach(function(chip){
      chip.addEventListener('pointerdown',function(e){
        chip.classList.remove('popped');void chip.offsetWidth;chip.classList.add('popped');
        burst(e.clientX,e.clientY,14);
      },{passive:true});
    });
    /* Deliverable rows poke back, pieces tilt toward the hand */
    document.querySelectorAll('.deliverables li').forEach(function(li){
      li.addEventListener('pointerdown',function(e){
        li.classList.add('poked');burst(e.clientX,e.clientY,8);
        setTimeout(function(){li.classList.remove('poked')},650);
      },{passive:true});
    });
    if(fine)document.querySelectorAll('.fact').forEach(function(f){
      f.addEventListener('pointermove',function(e){
        var r=f.getBoundingClientRect();
        var rx=((e.clientY-r.top)/r.height-.5)*-5,ry=((e.clientX-r.left)/r.width-.5)*6;
        f.style.transform='perspective(700px) rotateX('+rx+'deg) rotateY('+ry+'deg)';
      });
      f.addEventListener('pointerleave',function(){f.style.transform=''});
    });
    document.querySelectorAll('.socials a,.copy-email,.to-top').forEach(function(el){
      el.addEventListener('pointerdown',function(e){burst(e.clientX,e.clientY,16)},{passive:true});
    });
    /* Palette scroll progress, fed by the same scroll read */
    var progress=document.querySelector('.scroll-progress i');
    if(progress){
      var pRaf=0;
      window.addEventListener('scroll',function(){
        if(pRaf)return;
        pRaf=requestAnimationFrame(function(){
          pRaf=0;
          var max=document.documentElement.scrollHeight-window.innerHeight;
          var p=max>0?Math.min(1,window.scrollY/max):0;
          progress.style.transform='scaleX('+p+')';
          progress.style.backgroundPosition=(p*100)+'% 0';
        });
      },{passive:true});
    }
  }

  /* Copy email and back to top work with or without motion */
  var copyBtn=document.querySelector('.copy-email');
  if(copyBtn){
    copyBtn.addEventListener('click',function(){
      var email=copyBtn.getAttribute('data-copy');
      function done(){
        copyBtn.textContent='Copied. Talk soon.';
        copyBtn.classList.add('copied');
        setTimeout(function(){copyBtn.textContent='Copy email';copyBtn.classList.remove('copied')},2400);
      }
      if(navigator.clipboard&&navigator.clipboard.writeText){
        navigator.clipboard.writeText(email).then(done,function(){window.location.href='mailto:'+email});
      }else{
        var ta=document.createElement('textarea');ta.value=email;document.body.appendChild(ta);
        ta.select();try{document.execCommand('copy');done()}catch(err){window.location.href='mailto:'+email}
        ta.remove();
      }
    });
  }
  var toTop=document.querySelector('.to-top');
  if(toTop){
    toTop.addEventListener('click',function(){
      window.scrollTo({top:0,behavior:reduced?'auto':'smooth'});
    });
  }
  document.getElementById('year').textContent=new Date().getFullYear();
})();
