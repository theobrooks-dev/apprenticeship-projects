function convert() {

    let value = parseFloat(document.getElementById("inputValue").value);
    let from = document.getElementById("fromUnit").value;
    let to = document.getElementById("toUnit").value;
    let result;

    if (isNaN(value)) {
        document.getElementById("result").innerText = "Enter a valid number";
        return;
    }

    // categories
    const length = ["m", "km"];
    const weight = ["kg", "lb"];
    const temp = ["c", "f"];

    function sameCategory(a, b) {
        return (
            (length.includes(a) && length.includes(b)) ||
            (weight.includes(a) && weight.includes(b)) ||
            (temp.includes(a) && temp.includes(b))
        );
    }

    if (!sameCategory(from, to)) {
        document.getElementById("result").innerText =
            "Invalid conversion category";
        return;
    }

    // Length
    if (from === "m" && to === "km") result = value / 1000;
    else if (from === "km" && to === "m") result = value * 1000;

    // Weight
    else if (from === "kg" && to === "lb") result = value * 2.20462;
    else if (from === "lb" && to === "kg") result = value / 2.20462;

    // Temperature
    else if (from === "c" && to === "f") result = (value * 9/5) + 32;
    else if (from === "f" && to === "c") result = (value - 32) * 5/9;

    else if (from === to) result = value;

    // rounding
    if (typeof result === "number") {
        result = Math.round(result * 1000) / 1000;
    }

    document.getElementById("result").innerText =
        "Result: " + result;
}
