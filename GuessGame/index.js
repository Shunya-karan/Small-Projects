let randomNumber = Math.floor(Math.random()*100)+1;
let attempts = 0;

function Guess(){
    let GuessNumber = document.getElementById("Guess").value;
    let attemptsValue = document.getElementById("attempt");
    attempts++;

    if(GuessNumber==randomNumber){
        attemptsValue.innerHTML = `Your Guess Correct ${randomNumber} Total Attempts Taken By you is ${attempts}`;

    }
    else if (GuessNumber>randomNumber){
        attemptsValue.textContent =`Your Number Is High Please Guess Lower Number Attempts = ${attempts}`;
    } 

    else if (GuessNumber<randomNumber){
        attemptsValue.textContent =`Your Number Is low Guess Higher Number Attempts = ${attempts}`;
    }      
    setTimeout(() => {attemptsValue.textContent=''}, 3000);

    // setTimeout(() => { attemptsValue.textContent = ''; }, 3000);

}