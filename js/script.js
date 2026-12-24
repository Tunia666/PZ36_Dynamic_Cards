"use strict";

const form = document.querySelector("#card-form");
const input = document.querySelector("#card-input");
const list = document.querySelector("#card-list");
const status = document.querySelector("#card-status");

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const title = input.value.trim();
  if (title === "") {
    status.textContent = "Введите название карточки.";
    return;
  }

  const item = document.createElement("li");
  item.className = "item-card";
  item.dataset.card = title;

  const titleSpan = document.createElement("span");
  titleSpan.className = "item-title";
  titleSpan.textContent = title;

  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.className = "remove-card";
  removeButton.textContent = "Удалить";

  item.append(titleSpan, removeButton);
  list.append(item);

  input.value = "";
  status.textContent = `Карточка «${title}» добавлена.`;
});

list.addEventListener("click", (event) => {
  const removeButton = event.target.closest(".remove-card");
  if (removeButton) {
    const card = removeButton.closest(".item-card");
    if (card) {
      const title = card.dataset.card || "";
      card.remove();
      status.textContent = `Карточка «${title}» удалена.`;
    }
    return;
  }

  const card = event.target.closest(".item-card");
  if (card) {
    card.classList.toggle("is-active");
  }
});
