var screen = document.getElementById("screen");
function appendValue(value) {
    screen.value = screen.value + value;
}
function clearScreen() {
    screen.value = "";
}
function deleteLast() {
    screen.value = screen.value.slice(0, screen.value.length - 1);
}
function calculate() {
    try {
        screen.value = Function("return " + screen.value)();
    } catch(err) {
        screen.value = "Error";
    }
}
