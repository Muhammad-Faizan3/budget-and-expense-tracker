let budget = parseFloat(localStorage.getItem("budget")) || 0;
let expanses = JSON.parse(localStorage.getItem("expanse")) || [];

function setBudget() {
    let input = parseFloat(document.getElementById("budget").value);
    if (isNaN(input) || input <= 0) {
        alert("Enter a valid budget");
        return;
    }
    budget = input;
    localStorage.setItem("budget", budget);
    displayBudget();
    displayExpanse();
}

function displayBudget() {
    let budgetEl = document.getElementById("budget-amount");
    budgetEl.innerHTML = budget;
}

function setExpanse() {
    let expanseName = document.getElementById("expanse-name").value.trim();
    let expanseAmount = parseFloat(document.getElementById("expanse").value);

    if (expanseName === "" || isNaN(expanseAmount) || expanseAmount <= 0) {
        alert("enter a valid Expanses");
        return;
    }

    expanses.push({ expanseName, expanseAmount });
    localStorage.setItem("expanse", JSON.stringify(expanses));
    displayExpanse();
}

function displayExpanse() {
    let expanseList = document.getElementById("expanse-list");
    expanseList.innerHTML = "";

    let totalSpent = 0;

    for (let i = 0; i < expanses.length; i++) {
        let li = document.createElement("li");
        let liText = document.createTextNode(
            expanses[i].expanseName + " and the amount is: " + expanses[i].expanseAmount
        );
        li.appendChild(liText);
        expanseList.appendChild(li);
        totalSpent += parseFloat(expanses[i].expanseAmount);
    }
}

