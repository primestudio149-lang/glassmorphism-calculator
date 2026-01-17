const display = document.getElementById('display');

function appendToDisplay(input) {
    display.value += input;
}


function clearDisplay() {
    display.value = "";
}


function backspace() {
    display.value = display.value.slice(0, -1);
}


function calculate() {
    try {
        if (display.value === "") return;

        
        const result = eval(display.value);
        
       
        if (!isFinite(result)) {
            display.value = "Error";
        } else {
            display.value = result;
        }
    } catch (error) {
        display.value = "Error";
        setTimeout(clearDisplay, 1500);
    }
}