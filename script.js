function calculate(){
    const totalAmount = document.getElementById("total-amount")
    const principalInput = document.getElementById("principal")
    const InterestInput = document.getElementById("Interest")
    const yearsInput = document.getElementById("years")

    let principal = Number(principalInput.value);
    let Interest = Number(InterestInput.value / 100);
    let years = Number(yearsInput.value);

    if(principal < 0 || isNaN(principal)){
        principal = 0;
        principalInput.value = 0
    }

    if (Interest < 0 || isNaN(Interest)){
        Interest = 0;
         InterestInput.value = 0
    }

    if(years < 0 || isNaN(years)){
        years = 0;
        yearsInput.value = 0
    }

    const result = principal * Math.pow((1+ Interest /1), 1 * years)

    totalAmount.textContent = result.toLocaleString(undefined, {style : "currency", currency: "USD"});
}