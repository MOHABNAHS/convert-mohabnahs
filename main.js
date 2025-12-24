// بسم الله الرحمن الرحيم

let toKilo = document.getElementById("toKilo");
let toMeter = document.getElementById("toMeter");
let textBox = document.getElementById("textBox");
let result = document.getElementById("result");
let value;

function convert() {
  value = Number(textBox.value);
  if (value == "") {
    result.textContent = "invalid";
  } else if (toKilo.checked) {
    result.textContent = value / 1000 + "km";
  } else if (toMeter.checked) {
    result.textContent = value * 1000 + "m";
  }

  if ((toKilo.checked && value == "") || (toMeter.checked && value == "")) {
    result.textContent = "invalid";
  }
}
