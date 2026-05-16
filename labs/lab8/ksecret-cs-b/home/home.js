
function checkAge(){
    let age=document.getElementById("age").value;
    age=Number(age);

    if(age>17){
        document.getElementById("nav-main").style.visibility="visible";
    }
}