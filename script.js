let current = '';
let display = document.getElementById('display');

function press(key) {
    current += key;
    display.value = current;
}

function clearDisplay() {
    current = '';
    display.value = '';
}

function calculate() {
    try {
        let result = eval(current);
        display.value = result;
        current = result.toString();
    } catch {
        display.value = 'Error';
        current = '';
    }
}
