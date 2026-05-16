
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
