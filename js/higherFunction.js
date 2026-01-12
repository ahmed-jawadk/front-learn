import { posts } from "./json.js";
posts.forEach((post) => {
    console.log(post)
});
console.clear();
const filteredPost=posts.filter((post)=>{
    return post.userId===1;
});
console.log(filteredPost);
const mappedPost=filteredPost.map((post)=>{
    return post.id*10;
});
console.log(mappedPost);
const myPromise=new Promise((resolve, reject)=>{
    const error=false;   
    if (!error){
        resolve("yes resolved the promise!");
    }else{
        reject("No! the promise was rerjecetd");
    }
});
console.log(myPromise);
myPromise
.then(value=>{
    return value+1;
})
.then(newValue=>{
    return console.log(newValue);
})
.catch(err=>{
    console.error(err);
});
/* fetch("https://jsonplaceholder.typicode.com/posts")
  .then(response => response.json())
  .then(data => {
    console.log(data);
  })
  .catch(err => {
    console.error(err);
  });
 */
myNextPromise=new Promise((resolve, reject)=>{
    setTimeout(function(){
        resolve("my next promise resolved!");
    },3000);
});
myNextPromise.then(value=>{
    console.log(value);
});
myPromise.then(value=>{
    console.log(value);
});
/* fetch("https://jsonplaceholder.typicode.com/users")
.then(response =>{
    return response.json();
})
.then(data =>{
    data.forEach(user=>{
        console.log(user);
    })
}); */
const myUsers={
    userList: []
}
const myfunction= async()=>{
    const response= await fetch("https://jsonplaceholder.typicode.com/users")
    const jsonuserData= await response.json();
    console.log(jsonuserData);
    return jsonuserData;

}   
myfunction();
const dadJokes=async() =>{
    const response= await fetch("https://https://icanhazdadjoke.com/",{
        method: "GET",
        Headers:{
            accept:"application/json"
        }
});
const jsonDadJoke= await response.json();
console.log(jsonDadJoke);

};
dadJokes();


