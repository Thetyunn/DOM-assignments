function calculate() {
  let num1 = parseFloat(document.getElementById("num1").value);
  let num2 = parseFloat(document.getElementById("num2").value);
  let op = document.getElementById("operator").value;

  if (isNaN(num1) || isNaN(num2)) {
    alert("Please enter both numbers.");
    return;
  }

  let result;

  switch (op) {
    case "+":
      result = num1 + num2;
      break;
    case "-":
      result = num1 - num2;
      break;
    case "*":
      result = num1 * num2;
      break;
    case "/":
      result = num2 == 0 ? "Cannot divide by zero" : num1 / num2;
      break;
    case "%":
      result = num1 % num2;
      break;
  }

  document.getElementById("result").value = result;
}

function clearData() {
  document.getElementById("num1").value = "";
  document.getElementById("num2").value = "";
  document.getElementById("operator").value = "+";
  document.getElementById("result").value = "";
}
