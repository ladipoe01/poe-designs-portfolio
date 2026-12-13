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
    var palette=['#ffc61a','#ff5a3c','#e85d9e','#2dd4bf','#a78bfa','#fff6e9'];
    var fine=window.matchMedia('(pointer:fine)').matches;
    var layer=document.createElement('div');layer.className='ink-layer';layer.setAttribute('aria-hidden','true');document.body.appendChild(layer);

    /* Hero letters: ink blocks that jump under the hand */
    var h1=document.getElementById('hero-title');var chars=[];
    if(h1){
      h1.setAttribute('aria-label','I make brands loud.');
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
              var s=document.createElement('span');s.className='char';
              if(isEm)s.style.fontStyle='italic';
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

    /* Stickers: drag them, they spring home */
    document.querySelectorAll('.sticker').forEach(function(st){
      var start=null;
      st.addEventListener('pointerdown',function(e){
        start={x:e.clientX,y:e.clientY,lastX:e.clientX,lastT:performance.now(),vx:0};
        st.classList.remove('springing');st.classList.add('dragging');
        try{st.setPointerCapture(e.pointerId)}catch(err){}
      });
      st.addEventListener('pointermove',function(e){
        if(!start)return;
        var now=performance.now(),dt=Math.max(1,now-start.lastT);
        start.vx=(e.clientX-start.lastX)/dt;start.lastX=e.clientX;start.lastT=now;
        var dx=e.clientX-start.x,dy=e.clientY-start.y;
        st.style.setProperty('--dx',dx+'px');st.style.setProperty('--dy',dy+'px');
        st.style.setProperty('--tilt',Math.max(-16,Math.min(16,dx*.07+start.vx*7))+'deg');
      });
      function release(){
        if(!start)return;start=null;
        st.classList.remove('dragging');st.classList.add('springing');
        st.style.setProperty('--dx','0px');st.style.setProperty('--dy','0px');st.style.setProperty('--tilt','0deg');
        setTimeout(function(){st.classList.remove('springing')},780);
      }
      st.addEventListener('pointerup',release);st.addEventListener('pointercancel',release);
    });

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
  }
  document.getElementById('year').textContent=new Date().getFullYear();
})();
