let userScore=0;
let computerScore=0
let message=document.getElementById('msg')
let choices =document.querySelectorAll('.box');
const userS= document.querySelector('.user')
const compS= document.querySelector('.comp')

//THis is user choice code
choices.forEach((choice)=>{
    choice.addEventListener('click',()=>{
        const userChoice=choice.getAttribute('id')
        playGame(userChoice)
    })
})
// now computer choice code

let genCompChoice=()=>{
const options = ['rock','paper','scissor']
let compPick = Math.floor(Math.random()*3)
return options[compPick]

}

const Draw=()=>{

message.innerText='Draw'
message.style.backgroundColor='purple'
}
const win =()=>{

}
// now play game function

const playGame=(UC)=>{
console.log(UC);
const compChoice=genCompChoice()
console.log(compChoice);
if(UC==compChoice){
    Draw();
}else{
    let userWin=true;
    if (UC==='rock') {
        userWin=compChoice==='paper'?false : true
    }else if(UC==='paper'){
        userWin=compChoice==='scissor'?false:true
    }else{
        userWin=compChoice==='rock'?false:true
    }
    ShowWinner(userWin)
   

}
}

function ShowWinner(userWin){
   if(userWin){
    userScore++
    userS.innerText=userScore;
    console.log(userScore);
    
    message.innerText='You win';
    message.style.backgroundColor='green'
    
   }else{
    computerScore++
    compS.innerText=computerScore;
    message.innerText='You  lose';
    message.style.backgroundColor='red'
   }
}
