const navbar=document.getElementById("navbar");
window.addEventListener("scroll",()=>navbar.classList.toggle("scrolled",window.scrollY>50));

const cursor=document.querySelector(".cursor-glow");
window.addEventListener("mousemove",e=>{
  cursor.style.left=e.clientX+"px";
  cursor.style.top=e.clientY+"px";
});

const reveals=document.querySelectorAll(".reveal");
const observer=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(entry.isIntersecting) entry.target.classList.add("active");
  });
},{threshold:.15});
reveals.forEach(el=>observer.observe(el));

const counters=document.querySelectorAll(".counter");
const counterObserver=new IntersectionObserver(entries=>{
  entries.forEach(entry=>{
    if(!entry.isIntersecting)return;
    const counter=entry.target,target=Number(counter.dataset.target),duration=1800,start=performance.now();
    function update(time){
      const progress=Math.min((time-start)/duration,1);
      const eased=1-Math.pow(1-progress,3);
      counter.textContent=Math.floor(eased*target).toLocaleString("pt-BR");
      if(progress<1)requestAnimationFrame(update);
    }
    requestAnimationFrame(update);
    counterObserver.unobserve(counter);
  });
});
counters.forEach(counter=>counterObserver.observe(counter));

const particleContainer=document.getElementById("particles");
for(let i=0;i<45;i++){
  const p=document.createElement("div");
  p.className="particle";
  p.style.left=Math.random()*100+"%";
  p.style.animationDuration=(5+Math.random()*10)+"s";
  p.style.animationDelay=Math.random()*8+"s";
  particleContainer.appendChild(p);
}

document.querySelectorAll(".step").forEach(card=>{
  card.addEventListener("mousemove",e=>{
    const r=card.getBoundingClientRect();
    const x=e.clientX-r.left,y=e.clientY-r.top;
    const ry=((x/r.width)-.5)*8,rx=((y/r.height)-.5)*-8;
    card.style.transform=`perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-10px)`;
  });
  card.addEventListener("mouseleave",()=>card.style.transform="");
});

document.querySelectorAll('a[href^="#"]').forEach(link=>{
  link.addEventListener("click",e=>{
    const target=document.querySelector(link.getAttribute("href"));
    if(!target)return;
    e.preventDefault();
    target.scrollIntoView({behavior:"smooth"});
  });
});
