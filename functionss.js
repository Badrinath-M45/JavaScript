//Normal function
function hello(){
    console.log("helo world");
}

hello();

//Anonymous function

const fun = function (){
        console.log ("Anonymous hello....!!!");
}
fun();

//const mul = fun();
//console.log(mul);

const num =()=>console.log("Arrow hello..");
num();

const num1 = (x,y)=> {return x+y};
console.log(num1(5,4));