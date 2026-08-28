let btn=document.querySelectorAll(".btn");
let start=document.querySelector(".start");
let restart=document.querySelector("#reset");
let win=document.querySelector(".win");
let startScreen=document.querySelector(".start-screen");
let startGame=document.querySelector(".start-game");
let winner=document.querySelector("#winner");
let p1name=document.querySelector(".p1");
let p2name=document.querySelector(".p2");
let turn=1;
let wincondition=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6],
];
let  Player1=  "";
 let Player2= "";


 
startGame.addEventListener("click",()=>{
Player1=  document.querySelector("#player1").value;
Player2= document.querySelector("#player2").value;
 if(Player1==="" || Player2===""){
    alert("Plese Enter both player name");
    return;
 }
p1name.innerText=`${Player1} ==> X`;
p2name.innerText=`${Player2} ==> O`;
startScreen.classList.add("hide");
})

const winerCheck=()=>{
for(let cond of wincondition){
let p1=btn[cond[0]].innerText;
let p2=btn[cond[1]].innerText;
let p3=btn[cond[2]].innerText;
if(p1!="" && p2!="" && p3!=""){
    if(p1===p2 && p2===p3){
       if(p1=="X"){
        winner.innerText=`${Player1} is Winner!`;
       }else{
        winner.innerText=`${Player2} is Winner!`;
       }
        win.classList.remove("hide");
        for(let b of btn){  // winner mil jane par bachi hui buttons disable ho jaye 
            b.disabled=true;
        }

    }
}
}
}


btn.forEach((btn)=>{ // Sari buttons me se har idividual button ke liye .(Method)
btn.addEventListener("click",()=>{
   if(turn===1){
    btn.style.color="rgb(12, 225, 26)";
    btn.innerText="X";
    turn=2;
   }else{
     btn.style.color="rgb(225, 37, 12)";
    btn.innerText="O";
    turn=1;
   }
   btn.disabled=true;
   winerCheck();
})
})
// Winner Enterface ///
 
start.addEventListener("click",()=>{
  win.classList.add("hide");
  enableBtn();

})



    const enableBtn=()=>{
    for(let b of btn){
        b.disabled=false;
        b.innerText="";
        turn=1;
    }
 }

restart.addEventListener("click",enableBtn);

