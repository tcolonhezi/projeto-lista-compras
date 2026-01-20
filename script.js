console.log("Script loaded successfully.");

const inputField = document.getElementById("inputItem");
const form = document.querySelector("form");
const deleteButtons = document.querySelectorAll(".itens-lista img");
const checkBoxs = document.querySelectorAll(
  ".itens-lista input[type='checkbox']",
);

function deleteItemAction(event) {
  const itemToDelete = event.target.parentElement;
  //console.log("Deleting item>", itemToDelete);

  itemToDelete.style.transition = "opacity 0.5s ease-out";
  itemToDelete.style.opacity = "0";
  setTimeout(() => {
    itemToDelete.remove();
  }, 500);

  const notificacao = document.getElementById("notificacao");
  notificacao.classList.remove("notificacao-hidden");
  notificacao.classList.add("notificacao");

  setTimeout(() => {
    notificacao.classList.add("notificacao-hidden");
    notificacao.classList.remove("notificacao");
  }, 3000);
}

function doneItemAction(event) {
  const itemDone = event.target.parentElement;
  //console.log("Item done>", itemDone);
  itemDone.classList.toggle("item-feito");

  const list = document.querySelector(".itens-lista");
  const items = Array.from(list.children);
  items.sort((a, b) => {
    const aDone = a.querySelector("input[type='checkbox']").checked;
    const bDone = b.querySelector("input[type='checkbox']").checked;
    return aDone - bDone;
  });
  items.forEach((item) => list.appendChild(item));
}

deleteButtons.forEach((button) => {
  button.addEventListener("click", deleteItemAction);
});

checkBoxs.forEach((checkBoxs) => {
  checkBoxs.addEventListener("change", doneItemAction);
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const newItem = inputField.value.trim();
  if (newItem === "") {
    alert("Insira um item.");
  } else {
    const newItemLi = document.createElement("li");
    const divItem = document.createElement("div");
    divItem.classList.add("item");
    const newInput = document.createElement("input");
    newInput.type = "checkbox";
    newInput.addEventListener("change", doneItemAction);
    const newImgDelete = document.createElement("img");
    newImgDelete.src = "icons/garbage.svg";
    newImgDelete.alt = "Deletar item";
    newImgDelete.addEventListener("click", deleteItemAction);
    newItemLi.appendChild(divItem);
    divItem.appendChild(newInput);
    divItem.appendChild(document.createTextNode(inputField.value));
    newItemLi.appendChild(newImgDelete);
    document.querySelector(".itens-lista").appendChild(newItemLi);
    inputField.value = "";
  }
});
