
function checkAge(){
    let age=document.getElementById("input").value;
    age=Number(age);

    // Bad condition
    if(isNaN(age)){
        document.getElementById("output").style.display="block";
        document.getElementById("output").innerHTML="Type a number!!!";
        document.getElementById("nav-main").style.visibility="hidden";
    }

    else if(age>120){
        document.getElementById("output").style.display="block";
        document.getElementById("output").innerHTML="For real??";
        document.getElementById("nav-main").style.visibility="hidden";
    }

    else if(age<0){
        document.getElementById("output").style.display="block";
        document.getElementById("output").innerHTML="Go to sleep baby.";
        document.getElementById("nav-main").style.visibility="hidden";
    }

    else if(age%1!==0){
        document.getElementById("output").style.display="block";
        document.getElementById("output").innerHTML="Decimals are not acceptable";
        document.getElementById("nav-main").style.visibility="hidden";
    }

    // 20/1=0

    // 20.377/1 !==0

    // Good condition
    else if(age>17){
        document.getElementById("output").style.display="none";
        document.getElementById("nav-main").style.visibility="visible";
    }

    // Bad condition
    else{
        document.getElementById("output").innerHTML="You are too young to see this page~";
        document.getElementById("nav-main").style.visibility="hidden";
    }
}

let today = new Date();
let day = today.getDate();
let month = today.getMonth() + 1;
let year = today.getFullYear();

let hour = today.getHours();
let min = today.getMinutes();
let ampm;

if (hour < 12){
    ampm = "AM"
    if (hour === 0) {
        hour = 12;
    }
}
else {
    ampm = "PM"
    if (hour > 12) {
        hour = hour - 12;
    }
}
if (hour < 10) {
    hour = "0" + hour;
}

//if lese than 10 (1 to 60)
if (min<10){
    // Add a "0" before it.
    min = "0"+min;
}
if (day<10) {
    day='0'+day
}

if (month < 10){
    month='0'+month
}

document.getElementById("time-date").innerHTML=
    `
    <h3>${hour + ":" + min + ampm}</h3>
    <h5>${month + "/" + day + "/" + year}</h5>
    `
;



