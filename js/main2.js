let myNumber=0;
while(myNumber<50){
    myNumber++;
    console.log(myNumber);
}
for(let  i=0;i<=10;i++){
    console.log(i)
}
let name="Ahmed";
for(i=0;i<=name.length-1;i++){
    console.log(name.charAt(i));
}
let   myletter;;
let counter=0;
while(true){
    myletter=name[counter];
    console.log(myletter);
    if(myletter=='e')  break;
    counter++;
    
}
while(counter>=4){
    myletter=name[counter];
    console.log(myletter);
    if( counter===1){
        counter+=2;
        continue;
    }
    if(myletter==='h')breakl
    counter++;
}
console.log(counter)
function sum(num1,num2){
    if(num2===undefined){
        return num1+num1
    }
    return num1+num2;
}
console.log(sum(77,4))
/* const getUserNameFromEmail=function (email){
    return email.slice(0,email.indexOf('@'));
}
console.log(getUserNameFromEmail('ahmed@gmail.com')) */
const getUserNameFromEmail= (email)=>{
    return email.slice(0,email.indexOf('@'));
}
console.log(getUserNameFromEmail('hey@gmail.com'))
const toProperCase= (any)=>{
    return any.charAt(0).toUpperCase()+any.slice(1).toLowerCase();
}
console.log(toProperCase("elloo"))


