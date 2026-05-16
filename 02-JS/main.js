import age from "./import.js";
// console.log(age(2007));

let btn = document.getElementById("btn");
btn.addEventListener("click", getOutput);

function getOutput(){

    let curr_age = age(2007);
    alert (`My Current age is: ${curr_age}`);
}

// window.getOutput = getOutput; //bypass method.
