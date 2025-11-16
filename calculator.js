// Sync down payment amount and percentage
document.getElementById('downPayment').addEventListener('input', function() {
    const homePrice = parseFloat(document.getElementById('homePrice').value) || 0;
    const downPayment = parseFloat(this.value) || 0;
    if (homePrice > 0) {
        const percent = (downPayment / homePrice) * 100;
        document.getElementById('downPaymentPercent').value = percent.toFixed(2);
    }
});

document.getElementById('downPaymentPercent').addEventListener('input', function() {
    const homePrice = parseFloat(document.getElementById('homePrice').value) || 0;
    const percent = parseFloat(this.value) || 0;
    const downPayment = (homePrice * percent) / 100;
    document.getElementById('downPayment').value = Math.round(downPayment);
});

document.getElementById('homePrice').addEventListener('input', function() {
    const homePrice = parseFloat(this.value) || 0;
    const percent = parseFloat(document.getElementById('downPaymentPercent').value) || 0;
    const downPayment = (homePrice * percent) / 100;
    document.getElementById('downPayment').value = Math.round(downPayment);
});

// Calculate button event listener
document.getElementById('calculateBtn').addEventListener('click', calculate);

function calculate() {
    // Get input values
    const monthlyRent = parseFloat(document.getElementById('monthlyRent').value) || 0;
    const homePrice = parseFloat(document.getElementById('homePrice').value) || 0;
    const downPayment = parseFloat(document.getElementById('downPayment').value) || 0;
    const interestRate = parseFloat(document.getElementById('interestRate').value) || 0;
    const loanTerm = parseFloat(document.getElementById('loanTerm').value) || 30;
    const propertyTax = parseFloat(document.getElementById('propertyTax').value) || 0;
    const homeInsurance = parseFloat(document.getElementById('homeInsurance').value) || 0;
    const maintenance = parseFloat(document.getElementById('maintenance').value) || 0;
    const hoaFees = parseFloat(document.getElementById('hoaFees').value) || 0;
    const rentIncrease = parseFloat(document.getElementById('rentIncrease').value) || 0;
    const homeAppreciation = parseFloat(document.getElementById('homeAppreciation').value) || 0;
    const investmentReturn = parseFloat(document.getElementById('investmentReturn').value) || 0;
    const timeHorizon = parseFloat(document.getElementById('timeHorizon').value) || 5;
    const taxRate = parseFloat(document.getElementById('taxRate').value) || 0;

    // Calculate loan details
    const loanAmount = homePrice - downPayment;
    const monthlyInterestRate = (interestRate / 100) / 12;
    const numberOfPayments = loanTerm * 12;

    // Calculate monthly mortgage payment
    let monthlyMortgage = 0;
    if (loanAmount > 0 && monthlyInterestRate > 0) {
        monthlyMortgage = loanAmount * 
            (monthlyInterestRate * Math.pow(1 + monthlyInterestRate, numberOfPayments)) /
            (Math.pow(1 + monthlyInterestRate, numberOfPayments) - 1);
    } else if (loanAmount > 0) {
        monthlyMortgage = loanAmount / numberOfPayments;
    }

    // Monthly costs for buying
    const monthlyPropertyTax = propertyTax / 12;
    const monthlyHomeInsurance = homeInsurance / 12;
    const monthlyMaintenance = (homePrice * maintenance / 100) / 12;
    const monthlyTotalBuy = monthlyMortgage + monthlyPropertyTax + monthlyHomeInsurance + 
                           monthlyMaintenance + hoaFees;

    // Calculate total costs over time horizon
    let totalRentCost = 0;
    let totalBuyCost = 0;
    let totalMortgageInterest = 0;
    let totalPrincipalPaid = 0;
    let currentLoanBalance = loanAmount;
    let currentHomeValue = homePrice;
    let currentRent = monthlyRent;
    let totalTaxSavings = 0;

    const months = timeHorizon * 12;

    for (let month = 0; month < months; month++) {
        // Rent costs
        totalRentCost += currentRent;
        if (month % 12 === 11) {
            currentRent *= (1 + rentIncrease / 100);
        }

        // Buy costs
        const monthlyInterest = currentLoanBalance * monthlyInterestRate;
        const monthlyPrincipal = monthlyMortgage - monthlyInterest;
        
        totalMortgageInterest += monthlyInterest;
        totalPrincipalPaid += monthlyPrincipal;
        currentLoanBalance -= monthlyPrincipal;

        totalBuyCost += monthlyMortgage + monthlyPropertyTax + monthlyHomeInsurance + 
                       monthlyMaintenance + hoaFees;

        // Tax savings from mortgage interest deduction
        if (month % 12 === 11) {
            const annualInterest = totalMortgageInterest - (totalTaxSavings / (taxRate / 100));
            const taxSavings = annualInterest * (taxRate / 100);
            totalTaxSavings += taxSavings;
        }

        // Home appreciation
        if (month % 12 === 11) {
            currentHomeValue *= (1 + homeAppreciation / 100);
        }
    }

    // Calculate opportunity cost of down payment
    const downPaymentFutureValue = downPayment * Math.pow(1 + investmentReturn / 100, timeHorizon);
    const opportunityCost = downPaymentFutureValue - downPayment;

    // Calculate investment return on rent savings (if renting is cheaper monthly)
    const monthlyDifference = monthlyTotalBuy - monthlyRent;
    let investmentGains = 0;
    if (monthlyDifference > 0) {
        // If buying costs more monthly, calculate what we'd earn investing the difference
        let investmentBalance = 0;
        for (let month = 0; month < months; month++) {
            investmentBalance += monthlyDifference;
            investmentBalance *= (1 + investmentReturn / 100 / 12);
        }
        investmentGains = investmentBalance - (monthlyDifference * months);
    }

    // Net cost of buying
    const remainingLoanBalance = currentLoanBalance;
    const homeEquity = currentHomeValue - remainingLoanBalance;
    const netBuyCost = totalBuyCost - totalTaxSavings - (homeEquity - downPayment) - opportunityCost;

    // Net cost of renting
    const netRentCost = totalRentCost - investmentGains - opportunityCost;

    // Calculate difference
    const difference = netBuyCost - netRentCost;
    const winner = difference < 0 ? 'Buying' : 'Renting';

    // Display results
    displayResults({
        monthlyRent: monthlyRent,
        monthlyTotalBuy: monthlyTotalBuy,
        monthlyMortgage: monthlyMortgage,
        monthlyPropertyTax: monthlyPropertyTax,
        monthlyHomeInsurance: monthlyHomeInsurance,
        monthlyMaintenance: monthlyMaintenance,
        hoaFees: hoaFees,
        totalRentCost: totalRentCost,
        totalBuyCost: totalBuyCost,
        totalMortgageInterest: totalMortgageInterest,
        totalPrincipalPaid: totalPrincipalPaid,
        totalTaxSavings: totalTaxSavings,
        currentHomeValue: currentHomeValue,
        remainingLoanBalance: remainingLoanBalance,
        homeEquity: homeEquity,
        opportunityCost: opportunityCost,
        investmentGains: investmentGains,
        netBuyCost: netBuyCost,
        netRentCost: netRentCost,
        difference: Math.abs(difference),
        winner: winner,
        timeHorizon: timeHorizon
    });
}

function formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 0,
        maximumFractionDigits: 0
    }).format(amount);
}

function displayResults(results) {
    const resultsContainer = document.getElementById('results');
    
    resultsContainer.innerHTML = `
        <div class="monthly-breakdown">
            <div class="monthly-card">
                <h4>Monthly Rent</h4>
                <div class="amount">${formatCurrency(results.monthlyRent)}</div>
            </div>
            <div class="monthly-card">
                <h4>Monthly Buy Cost</h4>
                <div class="amount">${formatCurrency(results.monthlyTotalBuy)}</div>
            </div>
        </div>

        <div class="result-card">
            <h3>Renting Analysis</h3>
            <div class="result-row">
                <span class="result-label">Total Rent Paid (${results.timeHorizon} years)</span>
                <span class="result-value">${formatCurrency(results.totalRentCost)}</span>
            </div>
            <div class="result-row">
                <span class="result-label">Investment Gains</span>
                <span class="result-value positive">${formatCurrency(results.investmentGains)}</span>
            </div>
            <div class="result-row">
                <span class="result-label">Opportunity Cost</span>
                <span class="result-value negative">-${formatCurrency(results.opportunityCost)}</span>
            </div>
            <div class="result-row">
                <span class="result-label"><strong>Net Cost of Renting</strong></span>
                <span class="result-value"><strong>${formatCurrency(results.netRentCost)}</strong></span>
            </div>
        </div>

        <div class="result-card">
            <h3>Buying Analysis</h3>
            <div class="result-row">
                <span class="result-label">Total Monthly Payments (${results.timeHorizon} years)</span>
                <span class="result-value">${formatCurrency(results.totalBuyCost)}</span>
            </div>
            <div class="result-row">
                <span class="result-label">Principal Paid</span>
                <span class="result-value positive">${formatCurrency(results.totalPrincipalPaid)}</span>
            </div>
            <div class="result-row">
                <span class="result-label">Interest Paid</span>
                <span class="result-value negative">-${formatCurrency(results.totalMortgageInterest)}</span>
            </div>
            <div class="result-row">
                <span class="result-label">Tax Savings</span>
                <span class="result-value positive">${formatCurrency(results.totalTaxSavings)}</span>
            </div>
            <div class="result-row">
                <span class="result-label">Home Value After ${results.timeHorizon} Years</span>
                <span class="result-value positive">${formatCurrency(results.currentHomeValue)}</span>
            </div>
            <div class="result-row">
                <span class="result-label">Remaining Loan Balance</span>
                <span class="result-value negative">-${formatCurrency(results.remainingLoanBalance)}</span>
            </div>
            <div class="result-row">
                <span class="result-label">Home Equity</span>
                <span class="result-value positive">${formatCurrency(results.homeEquity)}</span>
            </div>
            <div class="result-row">
                <span class="result-label">Opportunity Cost</span>
                <span class="result-value negative">-${formatCurrency(results.opportunityCost)}</span>
            </div>
            <div class="result-row">
                <span class="result-label"><strong>Net Cost of Buying</strong></span>
                <span class="result-value"><strong>${formatCurrency(results.netBuyCost)}</strong></span>
            </div>
        </div>

        <div class="comparison-summary">
            <h3>Financial Comparison</h3>
            <div class="winner">${results.winner} is Better</div>
            <div class="difference">
                ${results.winner === 'Buying' ? 'Saves' : 'Costs'} ${formatCurrency(results.difference)} 
                over ${results.timeHorizon} ${results.timeHorizon === 1 ? 'year' : 'years'}
            </div>
        </div>
    `;
}

