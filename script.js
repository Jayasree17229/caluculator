const expressionEl = document.getElementById('expression');
const resultEl = document.getElementById('result');

function appendNumber(number) {
    if(expressionEl.textContent === "0") expressionEl.textContent = "";
    expressionEl.textContent += number;
}

function appendOperator(operator) {
    if(expressionEl.textContent === "" && operator !== '(') return;
    const lastChar = expressionEl.textContent[expressionEl.textContent.length - 1];
    if(['+', '-', '*', '/'].includes(lastChar) && ['+', '-', '*', '/'].includes(operator)) {
        expressionEl.textContent = expressionEl.textContent.slice(0, -1); // replace operator
    }
    expressionEl.textContent += operator;
}

function clearDisplay() {
    expressionEl.textContent = "";
    resultEl.textContent = "0";
}

function deleteLast() {
    expressionEl.textContent = expressionEl.textContent.slice(0, -1);
} 

function calculateResult() {
    try {
        resultEl.textContent = eval(expressionEl.textContent.replace('÷','/').replace('×','*'));
    } catch (e) {
        resultEl.textContent = "Error";
    }
}
