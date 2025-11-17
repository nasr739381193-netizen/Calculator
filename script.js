const calculatorContainer = document.getElementById("calculator_container");
const displayArea = document.getElementById("display_area");
calculatorContainer.addEventListener("click", (e) => {
    if (displayArea.textContent === "Error") {
        clear();
    }  
  if (e.target.nodeName === "BUTTON") {
    switch (e.target.textContent) {
      case "C":
        clear();
        break;
      case "DEL":
        deleteOneValue();
        break;
      case "=":
        evaluate();
        break;
      default:
        addToDisplayArea(e.target.textContent);
    }
  }
});
function clear() {
  displayArea.textContent = "";
}
function addToDisplayArea(value) {
  displayArea.textContent = displayArea.textContent + value;
}
function deleteOneValue() {
  //  displayArea.textContent = displayArea.textContent.slice(0, -1);
  let currentContent = displayArea.textContent;
  displayArea.textContent = currentContent.substring(
    0,
    currentContent.length - 1
  );
}
function evaluate() {
  try {
    let calculation = math.evaluate(displayArea.textContent);
    displayArea.textContent = calculation;

  } catch {
    displayArea.textContent = "Error";
  }
}
// function evaluate() {
//   try {
//     let calculatio = Math.evaluate(displayArea.textContent);
//     displayArea.textContent = calculatio;
    
//   } catch {
//     displayArea.textContent = "Error";
//   }
// }
// displayArea.textContent = eval(displayArea.textContent);