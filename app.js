let userScored=0;
let compScored=0;

const choices= document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userScorepara = document.querySelector("#user-score");
const compScorepara= document.querySelector("#comp-score");

const genCompChoice=()=>{
    const option=["paper","rock","scissors"];
    const randomVal= Math.floor(Math.random()*3);
    return option[randomVal];
} 
const drawgame=()=>{
    console.log("game is Draw .");
    msg.innerText="Game was Draw . Play again.";
    msg.style.backgroundColor="#060632 ";

};
const showWinner=(userWin,userChoices,compchoice)=>{
    if(userWin){
        userScored++;
        userScorepara.innerText=userScored;
        console.log("You Win !");

        msg.innerText=`You Win ! Your ${userChoices} beats ${compchoice}`;
        msg.style.backgroundColor="green";
    }
    else{
        console.log("You lose.");
         compScored++;
        compScorepara.innerText=compScored;
        // msg.innerText=`You lose . ${compChoices} beats you ${userchoice}`;
        // msg.style.backgroundColor="red";
         msg.innerText = `You lose. ${compchoice} beats your ${userChoices}`;
        msg.style.backgroundColor = "red";
      }
    }

const playGame=(userChoices)=>{
    console.log("user Choices = ", userChoices);

    const compchoice=genCompChoice();
    console.log("comp choices =",compchoice);

    if(userChoices === compchoice){
        drawgame();
    }
    else{
        let userWin=true;
        if(userChoices==="rock"){
            // sicrror,paper
           userWin= compchoice==="paper"?false:true;
        }
        else if(userChoices==="paper"){
            // rock , scissors
            userWin=compchoice==="scissors"?false:true;
        }
        else{
            // rock ,,  paper
             userWin=compchoice==="rock"?false:true;
        }
        showWinner(userWin,userChoices,compchoice); 
    }
};

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoices=choice.getAttribute("id");
         playGame(userChoices);
    });
});