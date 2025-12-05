// script.js

// Caractères disponibles
const LOWER = "abcdefghijklmnopqrstuvwxyz";
const UPPER = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const NUMBERS = "0123456789";
const SYMBOLS = "!@#$%^&*()_+-={}[]|:;<>,.?/";

const generateBtn = document.getElementById("generate");
const copyBtn = document.getElementById("copy");

generateBtn.addEventListener("click", () => {
    const length = parseInt(document.getElementById("length").value);
    const useLower = document.getElementById("lowercase").checked;
    const useUpper = document.getElementById("uppercase").checked;
    const useNumbers = document.getElementById("numbers").checked;
    const useSymbols = document.getElementById("symbols").checked;

    const password = generatePassword(length, useLower, useUpper, useNumbers, useSymbols);
    document.getElementById("password").value = password;
});

copyBtn.addEventListener("click", () => {
    const passwordField = document.getElementById("password");
    passwordField.select();
    passwordField.setSelectionRange(0, 99999); // Pour mobile
    navigator.clipboard.writeText(passwordField.value);
    alert("Mot de passe copié !");
});

function generatePassword(length, lower, upper, numbers, symbols) {
    let chars = "";
    if(lower) chars += LOWER;
    if(upper) chars += UPPER;
    if(numbers) chars += NUMBERS;
    if(symbols) chars += SYMBOLS;

    if(chars.length === 0) return "";

    let password = "";
    for(let i = 0; i < length; i++) {
        const randomIndex = Math.floor(Math.random() * chars.length);
        password += chars[randomIndex];
    }
    return password;
}
