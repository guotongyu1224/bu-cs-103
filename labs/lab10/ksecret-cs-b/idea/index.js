
function doSum(){
    let first=document.getElementById('first').value;
    let second=document.getElementById('second').value;
    first =Number(first);
    second =Number(second);

    let ans=first+second;

    helper(ans);

}

function doSub(){
    let first=document.getElementById('first').value;
    let second=document.getElementById('second').value;
    first =Number(first);
    second =Number(second);

    let ans=first-second;

    helper(ans);

}

function doMul() {
    let first=document.getElementById('first').value;
    let second=document.getElementById('second').value;
    first =Number(first);
    second =Number(second);

    let ans = first*second;

    helper(ans);
}

function doDiv() {
    let first=document.getElementById('first').value;
    let second=document.getElementById('second').value;
    first =Number(first);
    second =Number(second);

    let ans = first/second;

    helper(ans);
}

function doPow() {
    let first=document.getElementById('first').value;
    let second=document.getElementById('second').value;
    first =Number(first);
    second =Number(second);

    let ans=1;

    for(let i=0; i<second; i=i+1){
        ans=first*ans;
    }

    helper(ans);
}

function doClear(){
    document.getElementById("first").value ="";
    document.getElementById("second").value ="";
    document.getElementById("output").innerHTML ="";
}

function helper(ans){
    if(ans<0){
        document.getElementById("output").style.color="red";
    }
    else{
        document.getElementById("output").style.color="black";
    }
    document.getElementById("output").innerHTML=String(ans);
}