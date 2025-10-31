// Allow Enter key to trigger conversion
document.getElementById('valueInput').addEventListener('keypress', function(event) {
    if (event.key === 'Enter') {
        convert();
    }
});

// Clear error when user types
document.getElementById('valueInput').addEventListener('input', function() {
    document.getElementById('error').classList.remove('show');
});

function convert() {
    // Get input value
    const input = document.getElementById('valueInput').value;
    const value = parseFloat(input);
    
    // Get selected conversion type
    const conversionType = document.querySelector('input[name="conversion"]:checked').value;
    
    // Validate input
    if (isNaN(value) || value < 0 || input.trim() === '') {
        document.getElementById('error').classList.add('show');
        document.getElementById('resultContainer').classList.remove('show');
        return;
    }
    
    // Hide error
    document.getElementById('error').classList.remove('show');
    
    // Perform conversion
    let result;
    let fromUnit;
    let toUnit;
    let formula;
    
    if (conversionType === 'kmToMi') {
        // Kilometers to Miles: divide by 1.60934
        result = value / 1.60934;
        fromUnit = 'km';
        toUnit = 'mi';
        formula = `Formula: Miles = Kilometers ÷ 1.60934`;
    } else {
        // Miles to Kilometers: multiply by 1.60934
        result = value * 1.60934;
        fromUnit = 'mi';
        toUnit = 'km';
        formula = `Formula: Kilometers = Miles × 1.60934`;
    }
    
    // Display result
    document.getElementById('resultValue').textContent = result.toFixed(4) + ' ' + toUnit;
    document.getElementById('resultLabel').textContent = 'Result';
    document.getElementById('resultDetail').textContent = `${value} ${fromUnit} = ${result.toFixed(4)} ${toUnit}`;
    document.getElementById('formula').textContent = formula;
    document.getElementById('resultContainer').classList.add('show');
}

// Convert on page load if there's a value
window.addEventListener('load', function() {
    const input = document.getElementById('valueInput');
    if (input.value) {
        convert();
    }
});
