const text=["Frontend Developer","React Developer",];
let i=0,j=0,cur="";
const typing=document.getElementById("typing");

function type(){
 if(j<text[i].length){
   cur+=text[i][j++];
   typing.innerHTML=cur;
   setTimeout(type,100);
 }else setTimeout(erase,1500);
}
function erase(){
 if(j>0){
   cur=cur.slice(0,-1);
   typing.innerHTML=cur;
   j--;
   setTimeout(erase,50);
 }else{
   i=(i+1)%text.length;
   setTimeout(type,500);
 }
}
type();
/* Scroll Reveal */
const reveals = document.querySelectorAll(".reveal");
const scrollReveal = new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting) e.target.classList.add("show");
  });
});
reveals.forEach(el=>scrollReveal.observe(el));

/* Stats Counter */
const counters = document.querySelectorAll("[data-count]");
counters.forEach(counter=>{
  let target = +counter.dataset.count;
  let count = 0;
  let speed = target / 50;

  const update = ()=>{
    if(count < target){
      count += speed;
      counter.innerText = Math.ceil(count);
      requestAnimationFrame(update);
    }else{
      counter.innerText = target;
    }
  };
  update();
});

/* Testimonials slider */
let tIndex=0;
const testimonials=document.querySelectorAll(".testimonial");

setInterval(()=>{
  testimonials.forEach(t=>t.classList.remove("active"));
  tIndex=(tIndex+1)%testimonials.length;
  testimonials[tIndex].classList.add("active");
},4000);
/* Cursor light follow */
const glow = document.querySelector(".cursor-glow");

document.addEventListener("mousemove", e=>{
  glow.style.left = e.clientX + "px";
  glow.style.top = e.clientY + "px";
});
const tiltElements = document.querySelectorAll(
  ".card, .timeline-card, .skills div, .contact-card"
);

tiltElements.forEach(el=>{
  el.addEventListener("mousemove", e=>{
    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = -(y - centerY) / 15;
    const rotateY = (x - centerX) / 15;

    el.style.transform = `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.05)`;
  });

  el.addEventListener("mouseleave", ()=>{
    el.style.transform = "rotateX(0) rotateY(0) scale(1)";
  });
});
/* Loader */
window.onload = ()=>{
  document.getElementById("loader").style.display="none";
};

/* Scroll Progress */
window.addEventListener("scroll",()=>{
  let winScroll = document.documentElement.scrollTop;
  let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
  let scrolled = (winScroll / height) * 100;
  document.getElementById("progress-bar").style.width = scrolled + "%";
});

/* Mobile Menu */
const toggle = document.getElementById("menuToggle");
const nav = document.getElementById("navMenu");

toggle.onclick = ()=>{
  nav.classList.toggle("active");
};

document.querySelectorAll("#navMenu a").forEach(link=>{
  link.onclick = ()=>nav.classList.remove("active");
});
