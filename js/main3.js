const  myArray=[];
myArray[0]='ahmed';
myArray[1]=1001;
myArray[2]=100;
myArray[3]=false;
/* console.log(myArray)
 *//* console.log(myArray[myArray.length-1])
 */myArray.push("hey")
myArray.pop();  //removes  last item
myArray.unshift(52);
/* console.log(myArray)
 */
const firstItem=myArray.shift();  //removes first   item and changes the index   of items
console.log(firstItem)
delete myArray[1]; //deletes  and  leaves undefined value
console.log(myArray)
myArray.splice(1,1);
console.log(myArray)
const  newArray=['a','b','c','d','e','f'];
newArray.reverse();
console.log(newArray)
const  newString= newArray.join();
console.log(newString)
const  newerStritng=newString.split(',');
console.log(newerStritng)
const fullArray=myArray.concat(newArray);//combiones   2 arrays
console.log(fullArray);
const oneArray=[...myArray,...newArray];//becomes  one  array
console.log(oneArray)
