const calcButton = document.querySelector('button');

calcButton.addEventListener('click', () => {

    const billAmount = Number(document.getElementById('bill-amount').value);
    const tipPercentage = Number(document.getElementById('percentage-tip').value);

    const tipAmountDisplay = document.getElementById('tip-amount');
    const totalDisplay = document.getElementById('total-amount');

    const errorMsg = document.getElementById('error-msg');

    if(Number.isNaN(billAmount) || Number.isNaN(tipPercentage) || billAmount<=0 || tipPercentage<0){

    tipAmountDisplay.value = "";
    totalDisplay.value = "";
    errorMsg.textContent = "Please Enter a Valid Input."

    } else {
        const tipAmount = billAmount * (tipPercentage/100);
        const total = tipAmount + billAmount;
        tipAmountDisplay.value = tipAmount;
        totalDisplay.value = total;
        errorMsg.textContent = "";
    }
})