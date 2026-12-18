"use strict";

const form = document.querySelector("#card-form");
const input = document.querySelector("#card-input");
const list = document.querySelector("#card-list");
const status = document.querySelector("#card-status");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = input.value.trim();
  if (title === "") { status.textContent = "Введите название карточки."; return; }

  const card = document.createElement("li");
  card.className = "item-card";
  card.setAttribute("data-card", "");

  const cardTitle = document.createElement("span");
  cardTitle.className = "item-title";
  cardTitle.textContent = title;

  const removeBtn = document.createElement("button");
  removeBtn.className = "remove-card";
  removeBtn.type = "button";
  removeBtn.textContent = "×";

  card.append(cardTitle, removeBtn);
  list.append(card);

  input.value = "";
  status.textContent = `Карточка «${title}» добавлена.`;
});

list.addEventListener("click", (event) => {
  const deleteButton = event.target.closest(".remove-card");
  if (deleteButton && list.contains(deleteButton)) {
    const cardToRemove = deleteButton.closest(".item-card");
    if (cardToRemove) {
      cardToRemove.remove();
      status.textContent = "Карточка удалена.";
    }
    return;
  }

  const card = event.target.closest(".item-card");
  if (card && list.contains(card)) {
    card.classList.toggle("is-active");
  }
});