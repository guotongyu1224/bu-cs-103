function checkAns() {
    let ans = document.getElementById("input").value;

    if (ans === "Yes" || ans === "yes" || ans === "YES"){
        document.getElementById("one").style.display = "block";
        document.getElementById("two").style.display = "none";
        document.getElementById("nav-footer").style.display = "block";
        document.getElementById("output").style.display = "none";
    }

    else if (ans === "No" || ans === "no" || ans === "NO"){
        document.getElementById("one").style.display = "none";
        document.getElementById("two").style.display = "block";
        document.getElementById("nav-footer").style.display = "block";
        document.getElementById("output").style.display = "none";
    }

    else{
        document.getElementById("output").style.display = "block";
        document.getElementById("output").innerHTML = "Please type yes or no!";
        document.getElementById("nav-footer").style.display = "none";
        document.getElementById("one").style.display = "none";
        document.getElementById("two").style.display = "none";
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
