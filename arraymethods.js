// push // pop // unshift // shift // splice // slice // concat // indexOf // incudes // forEach

let arr= [1,2,3,4,5,6];

arr.push(7);    // It adds element in the last
console.log("----push----");
console.log(arr);

arr.pop();      // It removes element in the last. 
console.log("----pop----");
console.log(arr);

arr.unshift(0); // It add element in the first
console.log("----unshift----");
console.log(arr);

arr.shift(0);  // It removes element in the first
console.log("----shift----");
console.log(arr);

arr.splice(5,2,7,8,9,10); // In splice it remove from 5th index i element and later add 7,8,9,10.
console.log("----splice----");
console.log(arr);

let newArr = arr.slice(0,5);  // It cuts from 0 index to 4th index  ignore 5th index.
console.log("----slice----");
console.log(newArr);
console.log("----Old array----");
console.log(arr);

let fruits = ["Banana","Mango","Pista","Banana","Grapes","Banana"];
let con = arr.concat(fruits);  // It merge both arr and fruits array list and stores in con.
console.log("----concat----")
console.log(con);

let index =  con.indexOf("Banana");  // it gives index value of element.
console.log("----index----")
console.log(index);

console.log("----2nd duplicate index----");

let dupindex = con.indexOf("Banana",con.indexOf("Banana")+1); // it gives dup element index value.
console.log(dupindex)

console.log("The length of concat con : "+con.length);

console.log("----Old array----");
console.log(arr);

let test = ["admin","customer","seller","vendor"];
console.log("----includes----");
let flag = test.includes("sell","admin");
console.log(flag);

let num = [1,2,3,4,5];
console.log("----For Each----");
num.forEach((e)=>{
    console.log(e*2);
});

