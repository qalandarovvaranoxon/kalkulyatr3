let display = document.getElementById("display");

function pressBtn(value) {
    display.value += value;
}

function clearDisplay() {
    display.value = "";
}

function calculate() {
    try {
        display.value = eval(display.value);
    } catch {
        display.value = "Error";
    }
}

function toggleSign() {
    if (display.value)
        display.value = String(-parseFloat(display.value));
}

function inverse() {
    if (display.value)
        display.value = 1 / parseFloat(display.value);
}

function square() {
    if (display.value)
        display.value = Math.pow(parseFloat(display.value), 2);
}