function eigible(number){
    if(number >=18){
        console.log("eligible to cast vote");
    }else{
        console.log("not old enough to caste a vote");
    }
}

eigible(23);
eigible(10);
console.log("---------------------");
function oddAndEven(number){
    if(number>=0){
        console.log(number +" : is a positive number");
        if(number%2==0){
            console.log(number + ": is a even number");
        }else{
            console.log(number +" : number is odd number");
        }
    }else{
        console.log(number +" : is a negative number");
    }
}

oddAndEven(24);
oddAndEven(25);
oddAndEven(-12);
oddAndEven(0);
console.log("---------------------");
// If-else-If

function checkNumber(number){
    if(number>0){
        console.log(number +" : is a positive number");
    }else if(number <0){
        console.log(number +" : is a negative number");
    }else{
        console.log("Zero number found");
    }
}

checkNumber(100);
checkNumber(-23);
checkNumber(0);
console.log("---------------------");
// nested if-ese

function gradeScore(score){
    let grade;
    if(score>=90){
        grade='A';
    }else{
        if(score>=80){
            grade='B';
        }else{
            if(score>=70){
                grade='C';
            }else{
                grade='D';
            }
        }
    } 
    console.log(grade);
}

gradeScore(95);
gradeScore(85);
gradeScore(70);
gradeScore(35);

// if else if--browser
console.log("---------------------");

let browser = "chrome";
browser="firefox";
browser="Webkit";
//browser = "";
if(browser.toLowerCase() == "chrome"){
    console.log(browser+" is the browser1");
}else if(browser.toLowerCase() == "firefox"){
    console.log(browser+" is the browser2");
}else if(browser.toLowerCase() == "webkit"){
    console.log(browser+" is the browser3");
}else{
    console.log("Not a valid browser");
}