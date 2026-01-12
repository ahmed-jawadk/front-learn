const myVariable="science";
console.log(myVariable.length);
console.log(myVariable.charAt(4))
console.log(myVariable.slice(0,4))
console.log(myVariable.toUpperCase(0,4))
console.log(myVariable.split("c"))
const  myNum=51;
console.log(myNum)
const  changeNum="54";
console.log(Number(changeNum)+8)
console.log(parseFloat(myNum).toFixed(2))
console.log(Math.floor(Math.random()*10)+1);
console.log(Math.floor(Math.random()*10)+1);
console.log(Math.floor(Math.random()*1000)+1);
const myName="Ahmed";
console.log(myName.charAt(4));
console.log(myName.charAt(Math.floor(Math.random()*10)+1));
console.log(myName.charAt(Math.floor(Math.random()*10)+1));
console.log("Ahmed".charAt(Math.floor(Math.random()*3)+1));
console.log(myName.charAt(Math.floor(Math.random* myName.length)))
console.log(myName.charAt(Math.floor(Math.random* myName.length)))
console.log(myName.charAt(Math.floor(Math.random* myName.length)))
let soup="noodles";
let  reply;
let  customerIsBanned=false;
let  crackers=true;
if(customerIsBanned){
    reply="no  soup for  you"
}
else if(soup && crackers)
{
    reply=`of course we have ${soup}`;
}
else if(soup)
{
    reply=`of course we have ${soup}`;
}else{
    reply="sorry were   out of soup"
}
console.log(reply)

switch  ("2"){ 
    case 1:
    console.log(1);
    break;
    case 2:
    console.log(12);
    break;
    case 3:
        console.log(3)
        default:
            console.log('no match')
}
soup="chicken";
let response=soup? "yes we have soup":"no  soup today";
customerIsBanned=true;
let soupAccess=customerIsBanned?"sorry nothing for you":soup;
let  name=prompt("enter your name:");
/* if(name){
    console.log((name))
}else{
    console.log(name?? "you don't have  a name");
} */
let playGame=confirm("let's play a game!")
if  (playGame=true){
    let  playerChoice=prompt('please enter rock,paper.scissors')
    if(playerChoice==true){
        let  playerOne=playerChoice.trim().tolowercase();
        if  (playerOne===   "rock"  ||  playerOne==="paper" ||playerone==="sciccors" ) {
            let  compueterchoice=Math.floor(Math.random()*3+1)
            let  computer=compueterchoice===1?"rock": compueterchoice==2?"paper":"scissirs"
        }
    }else{
    alert('maybe next time!');
}
}
else{
    alert('maybe next time');
}

