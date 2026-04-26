const guessTheNumber=()=>  Math.floor(Math.random() * 100) + 1;
const orignalGuess=()=>Number(prompt("Guess the number"));

let attempt=0;
let guess=orignalGuess();
let target = guessTheNumber();
while(guess!==target){
  guess=orignalGuess();
  
   attempt++;
    if(guess===target){
        console.log(`Correct guessed in ${attempt}`);
    }else if(guess < target) {
        console.log(`to low , try something else`);
    }else if(guess>target){
        console.log("Too high")
    }else{
        console.log("Guess the number on the range")
    }
}