const max = prompt("enter the max number");

const random = Math.floor(Math.random() * max) + 1;
const guess = prompt("guess the number");
while(true){
    if(guess == "quit"){
        console.log("user quit");
        break;
    }
    if(guess == random){
        console.log("you are right! congrats!!" + random);
        break;
    }
    else{
    let guess = prompt("your guess was wrong. please try again");
    }
}