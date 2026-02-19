var day =5;
function checkTheDay(day){
    var display ="Default";
  switch(day){
    case 1:
        display="Monday";
    break;
    case 2:
        display="Tuesday";
    break;
    case 3:
        display="Wednesday";
    break;
    case 4:
        display="Thursday";
    break;
    case 5:
        display="Friday";
    break;
    case 6:
        display="Saturday";
    break;
    case 7:
        display="Sunday";
    break;

    default :
        console.log("Not a valid day. Choose day between 1-7");
    break;

  }
  console.log("Inside fun : "+display);
  return display;
}
console.log("outside fun : "+checkTheDay(day));


// Browser using switch cases 

console.log("-----------Browser using switch  cases------------");
let browser="WebKit";
browser=" ";
function checkBrowser(browser){
    switch(browser){
        case "chrome" :
            console.log(browser+" : is the browser1 ");
            break;
        case "firefox":
            console.log(browser+" : is a browser2");
            break;
        case "webkit":
            console.log(browser+" is a browser 3");
            break;
        default:
            console.log("Not a valid browser");
            break;
    }
}

checkBrowser(browser.toLowerCase());