const addBtn =
document.getElementById("addBtn");

const expenseList =
document.getElementById("expenseList");

const totalExpenseElement =
document.getElementById("totalExpense");

const remainingElement =
document.getElementById("remaining");

let totalExpense = 0;

addBtn.addEventListener("click", () => {

    const expenseName =
    document.getElementById("expenseName").value;

    const expenseAmount =
    Number(
        document.getElementById("expenseAmount").value
    );

    const category =
    document.getElementById("category").value;

    if(
        expenseName === "" ||
        expenseAmount <= 0 ||
        category === ""
    ){
        alert("Fill all fields");
        return;
    }

    totalExpense += expenseAmount;

    updateSummary();

    const li =
    document.createElement("li");

    li.classList.add("expense-item");

    li.innerHTML = `
        <span>
            ${expenseName}
            (${category})
            - ₹${expenseAmount}
        </span>

        <button class="delete-btn">
            Delete
        </button>
    `;

    li.querySelector(".delete-btn")
    .addEventListener("click", () => {

        totalExpense -= expenseAmount;

        updateSummary();

        li.remove();
    });

    expenseList.appendChild(li);

    document.getElementById("expenseName").value = "";
    document.getElementById("expenseAmount").value = "";
    document.getElementById("category").value = "";
});

function updateSummary(){

    const budget =
    Number(
        document.getElementById("budget").value
    );

    totalExpenseElement.textContent =
    totalExpense;

    remainingElement.textContent =
    budget - totalExpense;
}
