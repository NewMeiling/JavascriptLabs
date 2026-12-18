// views/subscribers.js — чистий view для сутності "Абоненти"
import {
  state,
  createSubscriber,
  updateSubscriber,
  deleteSubscriber,
  startEditingSubscriber,
  cancelEditingSubscriber
} from "../state.js";
import { renderTable } from "../components/table.js";

export function renderSubscribers() {
  const container = document.querySelector("#app");
  const { items, status, error, editingId } = state.subscribers;

  if (status === "loading") {
    container.innerHTML = "<p>Завантаження абонентів...</p>";
    return;
  }
  if (status === "error") {
    container.innerHTML = `<p>Помилка: ${error}</p>`;
    return;
  }

  container.innerHTML = "<h2>Абоненти</h2>";

  const addBtn = document.createElement("button");
  addBtn.type = "button";
  addBtn.className = "btn-primary";
  addBtn.textContent = "Додати абонента";
  addBtn.addEventListener("click", () => {
    cancelEditingSubscriber();
    formSection.classList.remove("hidden");
    form.reset();
  });
  container.append(addBtn);

  const editingItem = editingId ? items.find(s => String(s.id) === String(editingId)) : null;

  const formSection = document.createElement("div");
  formSection.className = `form-section ${editingItem ? "" : "hidden"}`;
  formSection.innerHTML = `
    <form id="subscriber-form">
      <div class="form-row">
        <label>ПІБ <input type="text" name="fullName" value="${editingItem ? editingItem.fullName : ""}" required></label>
        <label>Адреса <input type="text" name="address" value="${editingItem ? editingItem.address : ""}" required></label>
        <label>Паспортні дані <input type="text" name="passportData" value="${editingItem ? editingItem.passportData : ""}" required></label>
      </div>
      <button type="submit" class="btn-primary">Зберегти</button>
      <button type="button" id="cancel-sub-btn">Скасувати</button>
    </form>
  `;
  container.append(formSection);

  const form = formSection.querySelector("#subscriber-form");
  formSection.querySelector("#cancel-sub-btn").addEventListener("click", () => {
    cancelEditingSubscriber();
    formSection.classList.add("hidden");
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const payload = {
      fullName: form.fullName.value.trim(),
      address: form.address.value.trim(),
      passportData: form.passportData.value.trim()
    };
    if (editingId) {
      await updateSubscriber(editingId, payload);
    } else {
      await createSubscriber(payload);
    }
  });

  renderTable(
    container,
    items,
    [
      { key: "id", label: "ID" },
      { key: "fullName", label: "ПІБ" },
      { key: "address", label: "Адреса" },
      { key: "passportData", label: "Паспорт" }
    ],
    {
      onEdit: startEditingSubscriber,
      onDelete: deleteSubscriber
    }
  );
}
