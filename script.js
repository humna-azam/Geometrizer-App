function calculate() {
    let radius = document.getElementById("radiusInput").value;
    let circumText = document.getElementById("circumResult");
    let areaText = document.getElementById("areaResult");

    if (radius > 0) {
        let pi = 3.142;
        
        // Formulas
        let circumference = 2 * pi * radius;
        let area = pi * (radius * radius);

        circumText.innerHTML = "The circumference is: " + circumference;
        areaText.innerHTML = "The area is: " + area;
    } else {
        circumText.innerHTML = "Please enter a valid radius!";
        areaText.innerHTML = "";
    }
}