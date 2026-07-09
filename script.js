const passwordBox = document.getElementById("password");
const lengthInput = document.getElementById("length");

const characters =
"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()";

function generatePassword(){

    let password = "";

    const length = Number(lengthInput.value);

    for(let i = 0; i < length; i++){

        const randomIndex = Math.floor(Math.random() * characters.length);

        password += characters[randomIndex];

    }

    passwordBox.value = password;

}

function copyPassword(){

    if(passwordBox.value === ""){
        alert("Generate a password first!");
        return;
    }

    navigator.clipboard.writeText(passwordBox.value);

    alert("Password copied successfully!");

}