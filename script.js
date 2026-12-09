const form = document.querySelector(".item-form");
const input = document.querySelector("#item-input");
const list = document.querySelector(".shopping-list");

form.addEventListener("submit", (event) => {
    event.preventDefault();

if (input.value === "") {
    return;
}

const li = document.createElement("li");
li.textContent = input.value;
list.appendChild(li);
input.value = "";
});
const counter = document.querySelector(".item-count");
function updateCount() {
    const count = list.querySelectorAll("li").length;

    if (count > 1) {
        counter.textContent = count + " articles";
    } else {
        counter.textContent = count + " article";
    }
}

