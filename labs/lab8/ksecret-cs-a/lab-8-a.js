
function doAdd() {

    let inputOne = document.getElementById("first").value;
    inputOne = Number(inputOne);

    let inputTwo = document.getElementById("second").value;
    inputTwo = Number(inputTwo);

    let output = inputOne + inputTwo;

    document.getElementById("output").innerHTML = String(output);
}

function doSubtract() {
    console.log("im working");
    let inputOne= document.getElementById("first").value;
    inputOne = Number(inputOne);

    let inputTwo= document.getElementById("second").value;
    inputTwo = Number(inputTwo);

    let output=inputOne-inputTwo;

    document.getElementById("output").innerHTML=String(output);

}

function doMultiply(){
    let inputOne= document.getElementById("first").value;
    inputOne = Number(inputOne);

    let inputTwo= document.getElementById("second").value;
    inputTwo = Number(inputTwo);

    let output = inputOne * inputTwo;

    document.getElementById("output").innerHTML = String(output);
}

function doDivide(){
    let inputOne= document. getElementById("first").value;
    inputOne=Number(inputOne);

    let inputTwo= document. getElementById("second").value;
    inputTwo=Number(inputTwo);

    let output = inputOne / inputTwo;

    document.getElementById("output").innerHTML = String(output);

}