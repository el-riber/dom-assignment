const firstName = document.getElementById("firstName");
const lastName = document.getElementById("lastName");
const language = document.getElementById("language");

const submitButton = document.getElementById("submitButton");

const outputFirstName = document.getElementById("outputFirstName");
const outputLastName = document.getElementById("outputLastName");
const outputLanguage = document.getElementById("outputLanguage");

submitButton.addEventListener("click", function() {
    outputFirstName.textContent = firstName.value;
    outputLastName.textContent = lastName.value;
    outputLanguage.textContent = language.value;
});
