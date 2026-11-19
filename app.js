// 01 — Touch-down feedback: pointerdown is the first response, not pointerup.
document.querySelectorAll(".press-button").forEach(button=>{
  let delayTimer;
  button.addEventListener("pointerdown",()=>{
    if(button.classList.contains("instant")) button.classList.add("pressed");
    else delayTimer=setTimeout(()=>button.classList.add("pressed"),120);
  });
  ["pointerup","pointercancel","pointerleave"].forEach(type=>button.addEventListener(type,()=>{
    clearTimeout(delayTimer);button.classList.remove("pressed");
  }));
  button.addEventListener("click",()=>{button.textContent="Continuing…";setTimeout(()=>button.textContent="Continue",700);});
});

// 02 — Fixed timing versus spring-like easing with a small overshoot.
document.querySelectorAll(".spring-track").forEach(button=>{
  button.addEventListener("click",()=>{
    button.classList.remove("run");void button.offsetWidth;button.classList.add("run");
    setTimeout(()=>button.classList.remove("run"),900);
  });
});

// Build repeated list rows for momentum and rubber-band demos.
function makeRows(container){
  const list=container.querySelector(".fake-list");
  list.innerHTML=Array.from({length:12},(_,i)=>`<div class="fake-row"><i></i><span style="width:${42+(i*13)%38}%"></span></div>`).join("");
}
document.querySelectorAll(".list-window,.rubber-window").forEach(makeRows);

function attachMomentum(el, metric, withGlide){
  const content=el.querySelector(".fake-list");let y=0,startY=0,lastY=0,lastT=0,velocity=0,dragging=false,raf=0;
  const max=content.scrollHeight-el.clientHeight;
  function paint(){content.style.transform=`translateY(${-y}px)`;}
  el.addEventListener("pointerdown",e=>{
    dragging=true;el.setPointerCapture(e.pointerId);cancelAnimationFrame(raf);
    startY=e.clientY;lastY=e.clientY;lastT=performance.now();velocity=0;
  });
  el.addEventListener("pointermove",e=>{
    if(!dragging)return;const now=performance.now(),dy=lastY-e.clientY,dt=Math.max(1,now-lastT);
    y=Math.max(0,Math.min(max,y+dy));velocity=dy/dt;lastY=e.clientY;lastT=now;paint();
  });
  function release(){
    if(!dragging)return;dragging=false;
    if(!withGlide){metric.textContent="0 px";return;}
    let travelled=0,last=performance.now();
    function step(now){
      const dt=Math.min(32,now-last);last=now;
      const delta=velocity*dt*16; y=Math.max(0,Math.min(max,y+delta));travelled+=Math.abs(delta);
      velocity*=Math.pow(.998,dt);
      paint();metric.textContent=`${Math.min(1000,Math.round(travelled))} px`;
      if(Math.abs(velocity)>.015 && travelled<1000)raf=requestAnimationFrame(step);
    }
    raf=requestAnimationFrame(step);
  }
  el.addEventListener("pointerup",release);el.addEventListener("pointercancel",release);
}
attachMomentum(document.getElementById("noGlide"),document.getElementById("badDistance"),false);
attachMomentum(document.getElementById("glide"),document.getElementById("glideDistance"),true);

// 04 — Rubber-band resistance. A 200px pull maps to about 86px of visual stretch.
function attachRubber(el,metric,elastic){
  const content=el.querySelector(".fake-list");let start=0,dragging=false,offset=0;
  el.addEventListener("pointerdown",e=>{dragging=true;start=e.clientY;el.setPointerCapture(e.pointerId);content.style.transition="none";});
  el.addEventListener("pointermove",e=>{
    if(!dragging)return;const pull=Math.max(0,e.clientY-start);
    offset=elastic?pull*.43:0;content.style.transform=`translateY(${offset}px)`;
    metric.textContent=`${Math.round(offset)} px`;
  });
  function release(){if(!dragging)return;dragging=false;content.style.transition="transform 520ms cubic-bezier(.18,.8,.25,1.15)";content.style.transform="translateY(0)";setTimeout(()=>metric.textContent="0 px",520);}
  el.addEventListener("pointerup",release);el.addEventListener("pointercancel",release);
}
attachRubber(document.getElementById("rigid"),{set textContent(v){}},false);
attachRubber(document.getElementById("elastic"),document.getElementById("rubberValue"),true);

// 05 — Interruptible animation: slow version queues the reversal; good version changes immediately.
function bindInterrupt(card,button,interruptible){
  let closed=false,timer=null;
  button.addEventListener("click",()=>{
    closed=!closed;
    if(interruptible){
      card.style.transition="transform 0ms linear, opacity 0ms linear";
      card.classList.toggle("closed",closed);
    }else{
      clearTimeout(timer);
      card.style.transition="transform 180ms linear, opacity 180ms linear";
      card.classList.toggle("closed",closed);
      button.disabled=true;
      timer=setTimeout(()=>{button.disabled=false;},180);
    }
  });
}
bindInterrupt(document.getElementById("slowCard"),document.getElementById("slowToggle"),false);
bindInterrupt(document.getElementById("fastCard"),document.getElementById("fastToggle"),true);
