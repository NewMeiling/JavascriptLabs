// views/operators.js — чистий view для сутності "Оператори"
import {
  state,
  createOperator,
  updateOperator,
  deleteOperator,
  startEditingOperator,
  cancelEditingOperator
} from "../state.js";
import { renderTable } from "../components/table.js";

export function renderOperators() {
  const container = document.querySelector("#app");
  const { items, status, error, editingId } = state.operators;

  if (status === "loading") {
    container.innerHTML = "<p>Завантаження операторів...</p>";
    return;
  }
  if (status === "error") {
    container.innerHTML = `<p>Помилка: ${error}</p>`;
    return;
  }

  container.innerHTML = "<h2>Оператори зв'язку</h2>";

  const addBtn = document.createElement("button");
  addBtn.type = "button";
  addBtn.className = "btn-primary";
  addBtn.textContent = "Додати оператора";
  addBtn.addEventListener("click", () => {
    cancelEditingOperator();
    formSection.classList.remove("hidden");
    form.reset();
  });
  container.append(addBtn);

  const editingItem = editingId ? items.find(o => String(o.id) === String(editingId)) : null;

  const formSection = document.createElement("div");
  formSection.className = `form-section ${editingItem ? "" : "hidden"}`;
  formSection.innerHTML = `
    <form id="operator-form">
      <div class="form-row">
        <label>Назва <input type="text" name="name" value="${editingItem ? editingItem.name : ""}" required></label>
        <label>Код мережі <input type="text" name="code" value="${editingItem ? editingItem.code : ""}" required></label>
        <label>Кількість номерів <input type="number" name="numbersCount" value="${editingItem ? editingItem.numbersCount : ""}" required></label>
      </div>
      <button type="submit" class="btn-primary">Зберегти</button>
      <button type="button" id="cancel-op-btn">Скасувати</button>
    </form>
  `;
  container.append(formSection);

  const form = formSection.querySelector("#operator-form");
  formSection.querySelector("#cancel-op-btn").addEventListener("click", () => {
    cancelEditingOperator();
    formSection.classList.add("hidden");
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const payload = {
      name: form.name.value.trim(),
      code: form.code.value.trim(),
      numbersCount: Number(form.numbersCount.value)
    };
    if (editingId) {
      await updateOperator(editingId, payload);
    } else {
      await createOperator(payload);
    }
  });

  renderTable(
    container,
    items,
    [
      { key: "id", label: "ID" },
      { key: "name", label: "Назва" },
      { key: "code", label: "Код" },
      { key: "numbersCount", label: "Номерів" }
    ],
    {
      onEdit: startEditingOperator,
      onDelete: deleteOperator
    }
  );
}
