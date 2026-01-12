const myObj={
    name:"Ahmed",
     hobbies: ['eat','sleep','code'],
    logname:function(){
        console.log(this.name);
    }
};
localStorage.setItem("mySessionStore",JSON.stringify(myObj));
localStorage.key(0);
const mySessionData= JSON.parse(localStorage.getItem("mySessionStore"));
console.log(key)
/* localStorage.clear() */
export /* default */ function palyGuitar(){
    return "let's play some guitar!";
}
export const shredding=()=>{
    return "shredding some licks!";
}
export const plucking=()=>{
    return "plucking srtings!";
}

