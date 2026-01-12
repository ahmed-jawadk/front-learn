const myObj={name:'Ahmed'};
const anotherObj={
    alive:true,
    age:22,
    hobbies:["sleep","reading","playing"],
    schedule:{
        morning:"wake up",
        afternoon:"code",
        night:"sleep"
    },
    action:function(){
        return "hello world"
    },
    know: function(){
        return `the schedule for today is ${this.schedule.morning},${this.schedule.afternoon} and ${this.schedule.night} `
    }

}
console.log(anotherObj.schedule.afternoon)
console.log(anotherObj["age"]);
console.log(anotherObj.action());
console.log(anotherObj.know());
const vehicle={
    wheels:4,
    engine:function(){
        return"vrooooooooom!";
    }
};
const truck=Object.create(vehicle);
truck.doors=2;
truck.wheels=2;
console.log(truck.wheels);
console.log(truck.engine());
const car=Object.create(vehicle)
car.doors=4;
car.engine=function(){return "Whoooooooooooosh!"};
console.log(car.engine())
const band={
    vocals:'john',
    guitar:'jim',
    bass:'josh',
    drums:'erik'
}
delete band.drums;
console.log(Object.keys(band))
console.log(Object.values(band))
for (let job in band){
    console.log(`on ${job} we have ${band[job]}!`);
}



