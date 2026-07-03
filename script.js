const screen = document.getElementById("screen");
const historyList = document.getElementById("historyList");

let totalCalculations = 0;

function appendValue(value){
    screen.value += value;
}

function clearScreen(){
    screen.value = "";
}

function deleteLast(){
    screen.value = screen.value.slice(0,-1);
}

function calculate(){

    try{

        let expression = screen.value;
        let result = eval(expression);

        addHistory(expression,result);

        screen.value = result;

        totalCalculations++;

        document.getElementById("totalCalc").innerText =
        totalCalculations;

        document.getElementById("lastResult").innerText =
        result;

    }catch{
        screen.value = "Error";
    }
}

function addHistory(expression,result){

    if(historyList.innerHTML.includes("No calculations yet")){
        historyList.innerHTML = "";
    }

    const item = document.createElement("div");

    item.classList.add("history-item");

    item.innerHTML = `
        ${expression} = <strong>${result}</strong>
    `;

    historyList.prepend(item);
}