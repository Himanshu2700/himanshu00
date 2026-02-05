console.log("Hello World")
console.log("Happy himanshu")
{
    var a=10
    var b=2
}
console.log(a*b) //we can print outside bracket while using var but not using let 
function add(a,b){
    return a+b
}
console.log(add(3,9))

var add=(a,b)=>a+b
console.log(add(3,9))

function greet(){
    return "Hello"
}
console.log(greet()) //convert this to arrow function

const greet = () => "Hello";
console.log(greet());  //converted 

var a=10;
var b=20;

console.log("The value of a is\n",a,"The value of b is",b)
console.log(The value of a is ${a} \nThe value of b is ${b}) //second way to write the upper statement and we have to use this only


var obj={
    name:"himanshu",
    city:"rohtak",
    greet:()=>"Hello Himanshu"
}
console.log(name is ${obj.name} and city is ${obj.city} and ${obj.greet()})