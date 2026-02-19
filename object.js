const user={
    name : "Badri",
    age : 25,
    mail :"mbadrinath9014@gmail.com"
}

for(const key in user){
    console.log(user[key]+": : "+key);
}

console.log("________________")
console.log("____Two ways of fetching array___");
let arr = ["netflix","Youtube","facebook","Instagram","whatsapp"];


console.log("_____________");
console.log();
console.log("---for of---");
for(let [index,k] of arr.entries()){
    console.log(index+" : : "+k);
}


console.log("_____________");
console.log("---for In---");
for(let a in arr){
    console.log(a+" : : "+arr[a]);
}