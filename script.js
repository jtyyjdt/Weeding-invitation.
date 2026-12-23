const $ = (id) => document.getElementById(id);
const book = $("book"), cover = $("coverScreen"), invite = $("invitation");
function openInvite(){
  if(book.classList.contains("open")) return;
  book.classList.add("open");
  setTimeout(()=>{cover.classList.add("hidden");invite.classList.remove("hidden");window.scrollTo(0,0);},850);
  const audio=$("backgroundMusic"); if(audio && audio.getAttribute("src")) audio.play().catch(()=>{});
}
book.addEventListener("click",openInvite);
book.addEventListener("keydown",e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();openInvite();}});
const reveal=$("revealDate"), frame=$("dateFrame");
reveal.addEventListener("click",()=>{frame.classList.add("show");reveal.setAttribute("aria-expanded","true");reveal.innerHTML="✦ DATE REVEALED ✦";});
const weddingDate=new Date("2027-01-19T00:00:00+05:30").getTime();
function tick(){
 const diff=Math.max(0,weddingDate-Date.now());
 const d=Math.floor(diff/86400000),h=Math.floor(diff%86400000/3600000),m=Math.floor(diff%3600000/60000),s=Math.floor(diff%60000/1000);
 $("days").textContent=d;$("hours").textContent=h;$("minutes").textContent=m;$("seconds").textContent=s;
}
tick();setInterval(tick,1000);
$("calendarBtn").addEventListener("click",()=>{
 const start="20270119",end="20270120";
 const url=`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent("Wedding of Khushbu & Dhanraj")}&dates=${start}/${end}&location=${encodeURIComponent("Indore, Madhya Pradesh")}&details=${encodeURIComponent("Join us to celebrate Khushi & Abhisek.")}`;
 window.open(url,"_blank","noopener");
});
const events=[
 {icon:"🪔",name:"Mata Pujan",desc:"18 January 2027 · Monday · 8:00 AM · Shweta Parisar"},
 {icon:"🌼",name:"Haldi & Mandap",desc:"18 January 2027 · Monday · 11:00 AM · Shweta Parisar"},
 {icon:"💍",name:"Sagai",desc:"18 January 2027 · Monday · 1:00 PM · Shweta Parisar"},
 {icon:"♫",name:"Mahila Sangeet",desc:"18 January 2027 · Monday · 8:00 PM · Shweta Parisar"},
 {icon:"❦",name:"Shubh Lagan",desc:"19 January 2027 · Tuesday · 11:00 AM · Shweta Parisar"},
 {icon:"🥁",name:"Baraat Arrival",desc:"19 January 2027 · 9:00 AM · From Rajwada Colony, Kushwah Nagar, Indore"},
 {icon:"🌸",name:"Aashirwad & Swaruchi Bhoj",desc:"19 January 2027 · Tuesday · 7:00 PM onwards · Shweta Parisar"}
];
let current=0;
function renderEvent(){
 const e=events[current];$("eventIcon").textContent=e.icon;$("eventTitle").textContent=e.name;$("eventDesc").textContent=e.desc;$("eventNumber").textContent=`0${current+1} / 0${events.length}`;
 [...$("eventDots").children].forEach((b,i)=>b.classList.toggle("active",i===current));
}
events.forEach((_,i)=>{const b=document.createElement("button");b.setAttribute("aria-label",`Show event ${i+1}`);b.addEventListener("click",()=>{current=i;renderEvent();});$("eventDots").appendChild(b);});
$("prevEvent").addEventListener("click",()=>{current=(current+events.length-1)%events.length;renderEvent();});
$("nextEvent").addEventListener("click",()=>{current=(current+1)%events.length;renderEvent();});
renderEvent();
let startX=0;$("eventCard").addEventListener("touchstart",e=>startX=e.changedTouches[0].screenX,{passive:true});
$("eventCard").addEventListener("touchend",e=>{const dx=e.changedTouches[0].screenX-startX;if(Math.abs(dx)>45){current=(current+(dx<0?1:events.length-1))%events.length;renderEvent();}},{passive:true});
$("copyAddress").addEventListener("click",async()=>{try{await navigator.clipboard.writeText("Shweta Parisar, Dashrath Bagh, Tikriya Badshah Main Road, Nandbaug, Indore");$("copyAddress").textContent="Copied!";}catch{$("copyAddress").textContent="Please copy: Shweta Parisar, Dashrath Bagh, Tikriya Badshah Main Road, Nandbaug, Indore";}});
const audio=$("backgroundMusic"),musicBtn=$("musicToggle");
musicBtn.addEventListener("click",async()=>{if(audio.paused){try{await audio.play();musicBtn.innerHTML="♫ <span>Music on</span>";}catch{musicBtn.innerHTML="♫ <span>Add song.mp3</span>";}}else{audio.pause();musicBtn.innerHTML="♫ <span>Music off</span>";}});
