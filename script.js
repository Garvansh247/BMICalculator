const heightInput = document.getElementById("height");
const weightInput = document.getElementById("weight");
const calculateBtn = document.getElementById("calculate-btn");
const resultsDiv = document.getElementById("results");
calculateBtn.addEventListener("click", function(event) {
    event.preventDefault(); // Prevent form submission
    const heightCm = parseFloat(heightInput.value);
    const weightKg = parseFloat(weightInput.value);
    if (isNaN(heightCm) || isNaN(weightKg) || heightCm <= 0 || weightKg <= 0) {
        alert("Please enter valid positive numbers for height and weight.");
        return;
    }
    const heightM = heightCm / 100; // Convert height to meters
    const bmi = weightKg / (heightM * heightM);
    let bmiCategory = "";
    if (bmi < 18.6) {
        bmiCategory = "Under Weight";
    } else if (bmi >= 18.6 && bmi < 24.9) {
        bmiCategory = "Normal Weight";
    }
    else if (bmi >= 24.9 && bmi < 29.9) {
        bmiCategory = "Over Weight";
    } else {
        bmiCategory = "Obesity";
    }
    resultsDiv.innerHTML = `<h3>Your BMI is ${bmi.toFixed(2)} (${bmiCategory})</h3>`;
});
