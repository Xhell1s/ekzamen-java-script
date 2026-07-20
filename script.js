
const name = prompt("Ismingizni kiriting:");
const surname = prompt("Familiyangizni kiriting:");
const age = prompt("Yoshingizni kiriting:");
const idcard = prompt("ID karta raqamingizni kiriting:");


document.getElementById("name").textContent = name;
document.getElementById("surname").textContent = surname;
document.getElementById("age").textContent = age;
document.getElementById("idcard").textContent = idcard;


const buttons = document.querySelectorAll(".country-list button");
const flag = document.getElementById("flag");

buttons.forEach(button => {
    button.addEventListener("click", () => {
        flag.src = button.dataset.flag;
        flag.style.display = "block";
    });
});