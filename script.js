const form = document.getElementById("product-form");
const nameInput = document.getElementById("product-name");
const priceInput = document.getElementById("product-price");
const typeInput = document.getElementById("product-type");
const productList = document.getElementById("product-list");
const totalAmountEl = document.getElementById("total-amount");

//تحميل البيانات المحفوظة مسبقا
let exponses = JSON.parse(localStorage.getItem('expenses')) || [];

function updateUI()
{
    //لتفريغ القائمة
    productList.innerHTML ='';
    let total = 0;
    exponses.forEach((item)=>{
    const priceNum = Number(item.price) ||0;
    total += priceNum;
    const li = document.createElement('li');
    li.className = 'expense-item';

    li.innerHTML =`
        <div class="expense-info">
        <strong>${item.name}</strong>
        <small>${item.type.trim()}</small>
      </div>
      <div class="expense-left">
        <span class="expense-amount">${priceNum.toFixed(2)} دينار</span>
        <button type="button" class="delete-btn" onclick="deleteExpense(${item.id})">حذف</button>
      </div>
    `;
    productList.appendChild(li);
});
totalAmountEl.textContent = total.toFixed(2);
localStorage.setItem('expenses' , JSON.stringify(exponses));
}
form.addEventListener('submit', (e) => {
    e.preventDefault();
    const newExpense = {
        id:Date.now(),
        name: nameInput.value.trim(),
        price: parseFloat(priceInput.value),
        type: typeInput.value
    };
    exponses.push(newExpense);
    updateUI();
    form.reset();
});
function deleteExpense(id) {
    exponses = exponses.filter((item) => item.id !== id);
    updateUI();
}
updateUI();