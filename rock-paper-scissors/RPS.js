let choices=document.querySelectorAll(".choice"); 
const userScore=document.querySelector("#player-score"); 
const compScore=document.querySelector("#comp-score"); 
const message=document.querySelector("#masg"); 
const displayWin=document.querySelector(".win-interface"); 
const ok=document.querySelector("#ok"); 
const box1=document.querySelector(".box1"); 
const box2=document.querySelector(".box2"); 
const container=document.querySelector(".container");
 
let playerScore=0; 
let computerScore=0; 


choices.forEach((choice)=>{ 
    choice.addEventListener("click",()=>{ 

        const playerChoice=choice.getAttribute("id"); 
        const computerChoice=compChoice(); 

        result(playerChoice,computerChoice); 
    }); 
}); 


ok.addEventListener("click",()=>{ 
    displayWin.classList.add("hidden"); 
   
    box1.classList.remove("rock-dis","paper-dis","scissore-dis");
    box2.classList.remove("rock-dis","paper-dis","scissore-dis");
}); 


const compChoice=()=>{ 

    const option=["rock","paper","scissore"]; 

    const randomChoice=option[Math.floor(Math.random()*3)]; 

    return randomChoice; 
} 


const result=(playerChoice,computerChoice)=>{ 

    box1.classList.add(playerChoice+"-dis"); 
    box2.classList.add(computerChoice+"-dis"); 
   

    setTimeout(() => {
        displayWin.classList.remove("hidden");
  
    }, 300); 
    message.style.color="white";


    if(playerChoice===computerChoice){ 

        message.innerText="Match Tie !"; 

    }else if(
        (playerChoice==="rock" && computerChoice==="scissore") ||
        (playerChoice==="paper" && computerChoice==="rock") ||
        (playerChoice==="scissore" && computerChoice==="paper")
    ){ 

        message.innerText= "You Win!"; 
        message.style.color="rgb(34 239 17 / 93%)"; 

        playerScore++; 
        userScore.innerText=playerScore; 

    }else{ 

        message.innerText="You Lose (*_*)"; 
        message.style.color="rgb(239 42 42 / 93%)"; 

        computerScore++; 
        compScore.innerText=computerScore; 
    } 
}