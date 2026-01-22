function getSalesAmount () {
  let saleInput = document.getElementById("sales-amount");
  return Number(saleInput.value);
}

function getAmountReceived () {
  let receivedInput = document.getElementById("amount-received");
  return Number(receivedInput.value);
}
function calculateChange() {
  const sale = getSalesAmount();
  const received = getAmountReceived(); 
  
  if (Number.isNaN(sale) || Number.isNaN(received)) {
    alert("Please enter valid numbers.");
    return;
  }

  if (sale > received) {
    alert("Amount received is not sufficient.");
    return;
  }

  const changeCents = Math.round((received - sale) * 100);
  let remainingCents = changeCents;

  const dollars = Math.floor(remainingCents / 100);
  remainingCents %= 100;

  const quarters = Math.floor(remainingCents / 25);
  remainingCents %= 25;

  const dimes = Math.floor(remainingCents / 10);
  remainingCents %= 10;

  const nickels = Math.floor(remainingCents / 5);
  remainingCents %= 5;

  const pennies = remainingCents;

  document.getElementById("dollars").textContent = dollars;
  document.getElementById("quarters").textContent = quarters;
  document.getElementById("dimes").textContent = dimes;
  document.getElementById("nickels").textContent = nickels;
  document.getElementById("pennies").textContent = pennies;
}
document
  .getElementById("calculate-btn")
  .addEventListener("click", calculateChange);
