let booleanVar = false;

function boo(){
    if(booleanVar===false){
        document.getElementById("one").style.display="none";
        document.getElementById("two"). style.display="block";
        booleanVar = true;
    }


else {
        document.getElementById("one").style.display = "block";
        document.getElementById("two").style.display = "none";
        booleanVar = false;
    }
}
