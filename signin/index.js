const heading=document.querySelector(".head-text");
const underLine=document.querySelector(".underline");
const userName=document.querySelector("#user");
const para=document.querySelector("#para");
let signInbtn=document.querySelector(".sign-in");
let signUpbtn=document.querySelector(".sign-up");

signInbtn.addEventListener("click",()=>{
signUpbtn.classList.add("disable");
signInbtn.classList.remove("disable");
userName.classList.add("user-disable");

heading.innerHTML="Sign in";
underLine.style.transform="translateX(40px)";

})
signUpbtn.addEventListener("click",()=>{
signInbtn.classList.add("disable");
signUpbtn.classList.remove("disable");
userName.classList.remove("user-disable");

heading.innerHTML="Sign up";
underLine.style.transform="translateX(0px)";

})