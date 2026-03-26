async function convertCurrency() {
  const amount = document.getElementById("amount").value;
  const from = document.getElementById("fromCurrency").value;
  const to = document.getElementById("toCurrency").value;
  const resultText = document.getElementById("result");

  if (amount === "" || amount <= 0) {
    resultText.innerText = "Enter a valid amount!";
    resultText.style.color = "black";
    return;
  }

  if (from === to) {
    resultText.innerText = "Both currencies are same!";
    resultText.style.color = "orange";
    return;
  }

  resultText.innerText = "Converting...";
  resultText.style.color = "black";

  try {
    const response = await fetch(`https://api.exchangerate-api.com/v4/latest/${from}`);
    const data = await response.json();

    const rate = data.rates[to];
    const converted = amount * rate;

    resultText.innerText = `${amount} ${from} = ${converted.toFixed(2)} ${to}`;
    resultText.style.color = "green";

  } catch (error) {
    resultText.innerText = "Error fetching data. Try again!";
    resultText.style.color = "red";
  }
}

function swapCurrency() {
  const from = document.getElementById("fromCurrency");
  const to = document.getElementById("toCurrency");

  let temp = from.value;
  from.value = to.value;
  to.value = temp;
}