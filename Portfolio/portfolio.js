const home=document.querySelector(".home-nav");
const about=document.querySelector(".about-nav");
const skills=document.querySelector(".skill-nav");
const project=document.querySelector(".project-nav");
const contect=document.querySelector(".contect-nav");
const cvbtn=document.querySelector(".cvbtn");
const close=document.querySelector(".close");
const cv=document.querySelector(".CV");
const skillsItem=document.querySelectorAll(".lower-item")
const projectSction=document.querySelector(".project_section");
const contectSction=document.querySelector(".contect-section");
const aboutSction=document.querySelector(".about_section");
const backBtn=document.querySelector(".back-top");

cvbtn.addEventListener("click",()=>{
cv.classList.remove("hidden");
})
close.addEventListener("click",()=>{
cv.classList.add("hidden");
})
// vc close Done //

backBtn.addEventListener("click",()=>{
window.scrollTo({
    top:0,
    behavior:"smooth"
});
})

// abbout show
about.addEventListener("click",()=>{
window.scrollTo({
    top:590,
    behavior:"smooth"
});

setTimeout(() => {
aboutSction.classList.add("flase");
}, 400);
   setTimeout(() => {   
aboutSction.classList.remove("flase");
    },1500 );
})

// skills show
skills.addEventListener("click",()=>{
window.scrollTo({
    top:600,
    behavior:"smooth"
});
setTimeout(() => {
    for(item of skillsItem)
{item.classList.add("flase");}
}, 400);
   setTimeout(() => {
       for(item of skillsItem)
{item.classList.remove("flase");}   
    },1500 );
})

// project show
project.addEventListener("click",()=>{
window.scrollTo({
    top:940,
    behavior:"smooth"
});
setTimeout(() => {
projectSction.classList.add("flase");
}, 400);
   setTimeout(() => {   
projectSction.classList.remove("flase");
    },1500 );

})
contect.addEventListener("click",()=>{
window.scrollTo({
    top:1500,
    behavior:"smooth"
});
setTimeout(() => {
contectSction.classList.add("flase");
}, 400);
   setTimeout(() => {   
contectSction.classList.remove("flase");
    },1500 );
})
// cvbtn.addEventListener("click",()=>{
// cv.classList.add("hidden");
// })