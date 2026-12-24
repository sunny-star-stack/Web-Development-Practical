function calculate(operator) {
    const first = document.getElementById("num1").value;
    const second = document.getElementById("num2").value;
    const result = document.getElementById("result");

    // Check that both boxes are filled
    if (first === "" || second === "") {
        result.textContent = "Please enter both numbers";
        return;
    }

    const a = Number(first);
    const b = Number(second);
    let answer;

    if (operator === "+") {
        answer = a + b;
    } else if (operator === "-") {
        answer = a - b;
    } else if (operator === "*") {
        answer = a * b;
    } else {
        if (b === 0) {
            result.textContent = "Cannot divide by zero";
            return;
        }
        answer = a / b;
    }

    // Round off long decimals, for example 0.1 + 0.2
    result.textContent = "Result: " + Number(answer.toFixed(8));
}