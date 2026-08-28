const inputscreen=document.querySelector("#input");
const btns=document.querySelectorAll(".btn");
const operetor=document.querySelectorAll("#operetor");
const clear=document.querySelector(".clear");
const equal=document.querySelector(".equal");
// const inputscreen=document.querySelector("clear");
let display="";
for(btn of btns){
    btn.addEventListener("click",(event)=>{
       console.log(event.target.innerText);
       
       if(event.target.innerText === "="){
      inputscreen.value =eval(display);
       }else if(event.target.innerText==="C"){
        inputscreen.value="";
        display="";
       } 
    //    else if(event.target.innerText==="<="){
    //      display-=event.target.innerText;
    //     inputscreen.value =display;
    //    }
       else {
       display+=event.target.innerText;
        inputscreen.value =display;
    }
    })
   
    
}
