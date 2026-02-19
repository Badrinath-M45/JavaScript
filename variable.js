var age = 23;
console.log(age);
var age = "Twenty three";
console.log(age);


let agee = 25;
//let agee = 30; 
// we can't declare same reference in let like line(3) instead we can initiaize like 10th line.
console.log(agee);
agee = "Twenty five";
console.log(agee);


// var scope 

console.log("------------");

var pop = "hi js";  // globally
function rel(){
    var top = "hello js";  //locally
    console.log(top);
}

rel();
console.log(pop);

// Re-decaringg & Re-initializing

var browser = "chrome";
var browser  = "firefox";
console.log("browser 1: "+browser);
browser = "webkit";
console.log("browser 2: "+browser);

var g;
console.log(g);
g="empty";
console.log(g);

// issue with var ::

var flag = "hi navin";
var num1 = 5;
if(num1>4){
    console.log(flag);
    var flag = "hello jeevan";
}
console.log(flag);

// let :: improvement of var

let m = "hi naveen";
let time = 5;
if(time>4){
    let m = "hey neel";
    console.log("inside if : "+m);
}
console.log("let m variable before as global variabe : "+m);
m = "heyyyy...";
console.log("After if block reassign value for m : "+m);

var v;
var v = 45;
v=100;
console.log(v);

let v1;
 v1 = 23;
console.log(v1);

const v2 = " not at all";
console.log(v2);