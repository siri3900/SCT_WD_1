const display = document.getElementById("display");
const expression = document.getElementById("expression");
const historyList = document.getElementById("history");
const buttons = document.querySelectorAll(".buttons button");

let currentInput = "";

buttons.forEach(button => {

    button.addEventListener("click", () => {

        const value = button.dataset.value;

        if (value === "clear") {
            clearDisplay();
            return;
        }

        if (value === "backspace") {
            backspace();
            return;
        }

        if (button.id === "equalBtn") {
            calculate();
            return;
        }

        appendValue(value);
    });

});

function appendValue(value){
    currentInput += value;
    updateDisplay();
}

function updateDisplay(){
    display.value = currentInput;
    expression.textContent = currentInput || "Enter Expression";
}

function clearDisplay(){
    currentInput = "";
    updateDisplay();
}

function backspace(){
    currentInput = currentInput.slice(0,-1);
    updateDisplay();
}

function calculate(){

    try{

        if(currentInput.trim()===""){
            throw new Error();
        }

        if(/\/0(?!\d)/.test(currentInput)){
            alert("Cannot divide by zero");
            return;
        }

        const result = Function(
            `"use strict"; return (${currentInput})`
        )();

        saveHistory(currentInput,result);

        expression.textContent = currentInput;

        currentInput = result.toString();

        display.value = currentInput;

    }
    catch{

        display.value = "Error";

        setTimeout(()=>{
            clearDisplay();
        },1500);
    }
}

function saveHistory(exp,result){

    let history =
        JSON.parse(localStorage.getItem("history"))
        || [];

    history.unshift(`${exp} = ${result}`);

    if(history.length > 10){
        history.pop();
    }

    localStorage.setItem(
        "history",
        JSON.stringify(history)
    );

    loadHistory();
}

function loadHistory(){

    const history =
        JSON.parse(localStorage.getItem("history"))
        || [];

    historyList.innerHTML = "";

    history.forEach(item=>{

        const li = document.createElement("li");

        li.textContent = item;

        li.addEventListener("click",()=>{

            currentInput =
                item.split("=")[0].trim();

            updateDisplay();
        });

        historyList.appendChild(li);

    });
}

document.addEventListener("keydown",(e)=>{

    const key = e.key;

    if("0123456789+-*/.%".includes(key)){
        appendValue(key);
    }

    if(key==="Enter"){
        calculate();
    }

    if(key==="Backspace"){
        backspace();
    }

    if(key==="Escape"){
        clearDisplay();
    }
});

loadHistory();