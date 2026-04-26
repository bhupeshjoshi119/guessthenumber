
const guessTheNumber=()=>  Math.floor(Math.random() * 100) + 1;


let attempt=0;
let guess=Number(prompt("Guess the number"));
let target = guessTheNumber();
while(guess!==target){
  guess=Number(prompt("Guess the number"));
  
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

