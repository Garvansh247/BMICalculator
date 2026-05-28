const heightInput = document.getElementById("height");
const weightInput = document.getElementById("weight");
const calculateBtn = document.getElementById("calculate-btn");
const resultsDiv = document.getElementById("results");
calculateBtn.addEventListener("click", function(event) { // event is of submit type as button is inside a form not click type but click also worked for me
    event.preventDefault(); // Prevent form submission
    const heightCm = Number.parseFloat(heightInput.value); // if we had stored this value outside the eventListener function above then it would have taken the value only once when the page loads and not the updated value when the button is clicked so the value for that would have come out as NaN (empty string parsed to float gives NaN)
    const weightKg = Number.parseFloat(weightInput.value);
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
    resultsDiv.innerHTML = `<h3><span>Your BMI is ${bmi.toFixed(2)} (${bmiCategory})</span></h3>`;
});
