let i = 1;
i = 5;

for(i;i<=10;i++){
    console.log(i);
}

console.log("--------------");
let arr = [1,2,3,4,5,6];
for(let i=0;i<arr.length;i++){
    console.log(arr[i]+": "+i);
}

// for...of loop
console.log("--------------");
for(let k of arr){
    console.log(k);
}

// while loop

let w = 1;
console.log("--------------");
console.log("while")
console.log("--------------");
while(w<=20){
    if(w%2==0){
    console.log("The even num : "+w);
    }
    w=w+1;
}

let odd =1;
while(odd<=20){
    console.log("odd using while : "+odd);
    odd+=2;
}

console.log("--------------");

//Do - while
console.log("Do-while")
console.log("--------------");

do{
console.log(odd);
odd+=2;
}while(odd<30);

// skip mutiple of 100 and print Hii in the place of 7 multiple continue and print 1 to 100;
console.log("1 to 100 while using");
console.log("--------------");

let num = 1;
while(num<=100){
    if(num%7==0){
        console.log("--"+num+"--");
         num++;
        continue;          
    }else{
        console.log(num);
    }num++;

}

console.log("1 to 100 using for loop");
console.log("--------------");
for(let num=0;num<100;num++){
    if(num%2==0){
        if(num==80){
            break;
        }else{
        continue;
        }
    }else{
        console.log(num);
    }
}

console.log("array for loop");
console.log("--------------");
const array = ["chrome","firefox","webkit","edge","IE"];
console.log(array);
console.log("array for loop in key");
console.log("--------------");
for(const arr in array){
    console.log(array[arr] +":"+arr);
}
console.log("array for of normal loop ");
console.log("--------------");
for(const k of array){
    console.log(k);
}

// comparison of webkit
console.log("array for loop if");
console.log("--------------");
for(const con of array){
    if(con=="WebKit".toLowerCase()){
        console.log(con+": launched ");
        break;
    }
}

