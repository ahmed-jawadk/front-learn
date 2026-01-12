class pizza{
    constructor(pizzasize,pizzatype){
        this.type=pizzatype;
        this.size=pizzasize;
        this.crust="original";
        this.toppings = [];
    }
    bake(){
        console.log(`make me pizza size ${this.size} and  crusty ${this.crust} ${this.type}`);

    }
    getCrust(){
        return this.crust;
    }
    setCrust(PizzaCrust){
        this.crust=PizzaCrust;
    }
    getToppings(){
        return this.toppings;
    }
    setToppings(topping){
        this.toppings.push(topping);
    }
}
const myPizza=new pizza("medium","pepproni");
myPizza.setCrust("thin");
myPizza.bake();
myPizza.setToppings("sausage");
myPizza.setToppings("olive");
console.log(myPizza.getToppings())
console.log(myPizza.getCrust());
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
const sendJSON=JSON.stringify(anotherObj);//now string
console.log(sendJSON);
const receiveJSON= sendJSON.toUpperCase(sendJSON);
console.log(receiveJSON)
const makeError=()=>{
    try{
        throw new Error("this is new error!");
    } catch(err){
        console.error(err.name);
        console.error(err.table);
        console.error(err.stack);
    }
    finally{
        console.log("finally the error has comeback")
    }
};
makeError();



