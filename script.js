const display = document.getElementById("display");

const buttons = document.querySelectorAll("button");

buttons.forEach((button) => {
    button.addEventListener("click", () => {
        const value = button.innerText;

        if (value === "AC") {
            display.value = "";
        }

        else if (value === "Back") {
            display.value = display.value.slice(0, -1);
        }

        else if (value === "=") {
            try {
                display.value = eval(display.value);
            } catch {
                display.value = "Error";
            }
        }

        else if (value === "+/-") {
            if (display.value !== "") {
                display.value = String(-Number(display.value));
            }
        }

        else {
            display.value += value;
        }
    });
});