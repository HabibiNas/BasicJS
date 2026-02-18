// Basic JavaScript Exercises - script.js
// Keep functions in the global scope because the HTML uses inline onclick="...".

function getCounterValue() {
  const counterEl = document.getElementById("counter");
  const raw = counterEl ? counterEl.textContent : "0";
  const n = parseInt(raw, 10);
  return Number.isFinite(n) ? n : 0;
}

function setCounterValue(n) {
  const counterEl = document.getElementById("counter");
  if (counterEl) counterEl.textContent = String(n);
}

// 1pt: Simple Functions
function tickUp() {
  const n = getCounterValue();
  setCounterValue(n + 1);
}

function tickDown() {
  const n = getCounterValue();
  setCounterValue(n - 1);
}

// 1pt: Simple For Loop
function runForLoop() {
  const n = getCounterValue();
  const out = [];

  // If counter is negative, output stays empty
  if (n >= 0) {
    for (let i = 0; i <= n; i++) out.push(i);
  }

  const span = document.getElementById("forLoopResult");
  if (span) span.textContent = out.join(" ");
}

// 1pt: Repetition with Condition
function showOddNumbers() {
  const n = getCounterValue();
  const odds = [];

  if (n >= 1) {
    for (let i = 1; i <= n; i++) {
      if (i % 2 !== 0) odds.push(i);
    }
  }

  const span = document.getElementById("oddNumberResult");
  if (span) span.textContent = odds.join(" ");
}

// 1pt: Arrays
function addMultiplesToArray() {
  const n = getCounterValue();
  const arr = [];

  if (n >= 5) {
    for (let i = n; i >= 5; i--) {
      if (i % 5 === 0) arr.push(i);
    }
  }

  console.log(arr);
}

// 2pts: Objects and Form Fields
function printCarObject() {
  const cType = (document.getElementById("carType") || {}).value ?? "";
  const cMPG = (document.getElementById("carMPG") || {}).value ?? "";
  const cColor = (document.getElementById("carColor") || {}).value ?? "";

  const carObj = { cType, cMPG, cColor };
  console.log(carObj);
}

// 2pts: Objects and Form Fields pt. 2
function loadCar(which) {
  // carObject1/2/3 are declared in the HTML footer script (global scope).
  let obj = null;

  if (which === 1) obj = window.carObject1;
  else if (which === 2) obj = window.carObject2;
  else if (which === 3) obj = window.carObject3;

  if (!obj) return;

  const typeEl = document.getElementById("carType");
  const mpgEl = document.getElementById("carMPG");
  const colorEl = document.getElementById("carColor");

  if (typeEl) typeEl.value = obj.cType ?? "";
  if (mpgEl) mpgEl.value = obj.cMPG ?? "";
  if (colorEl) colorEl.value = obj.cColor ?? "";
}

// 2pt: Changing Styles
function changeColor(which) {
  const p = document.getElementById("styleParagraph");
  if (!p) return;

  if (which === 1) p.style.color = "red";
  else if (which === 2) p.style.color = "green";
  else if (which === 3) p.style.color = "blue";
}
