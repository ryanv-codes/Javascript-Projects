// Extra Buttons
const display = document.getElementById("display");
const ac = document.getElementById("ac");
const de = document.getElementById("de");
const dot = document.getElementById("dot");

// All the numbers
const one = document.getElementById("one");
const two = document.getElementById("two");
const three = document.getElementById("three");
const four = document.getElementById("four");
const five = document.getElementById("five");
const six = document.getElementById("six");
const seven = document.getElementById("seven");
const eight = document.getElementById("eight");
const nine = document.getElementById("nine");
const zero = document.getElementById("zero");
const dbzero = document.getElementById("dbzero");

// Operators
const div = document.getElementById("div");
const mul = document.getElementById("mul");
const sub = document.getElementById("sub");
const plus = document.getElementById("plus");
const equal = document.getElementById("equal");

one.addEventListener("click", () => {
  display.value += "1";
});

two.addEventListener("click", () => {
  display.value += "2";
});

three.addEventListener("click", () => {
  display.value += "3";
});

four.addEventListener("click", () => {
  display.value += "4";
});

five.addEventListener("click", () => {
  display.value += "5";
});

six.addEventListener("click", () => {
  display.value += "6";
});

seven.addEventListener("click", () => {
  display.value += "7";
});

eight.addEventListener("click", () => {
  display.value += "8";
});

nine.addEventListener("click", () => {
  display.value += "9";
});

zero.addEventListener("click", () => {
  display.value += "0";
});

dbzero.addEventListener("click", () => {
  display.value += "00";
});

ac.addEventListener("click", () => {
  display.value = "";
});

de.addEventListener("click", () => {
  display.value = display.value.slice(0, -1);
});

dot.addEventListener("click", () => {
  display.value += ".";
});

equal.addEventListener("click", () => {
  display.value = eval(display.value);
});

plus.addEventListener("click", () => {
  display.value += "+";
});

sub.addEventListener("click", () => {
  display.value += "-";
});

mul.addEventListener("click", () => {
  display.value += "*";
});

div.addEventListener("click", () => {
  display.value += "/";
});
