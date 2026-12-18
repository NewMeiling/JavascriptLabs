// views/connections.js — чистий view для сутності "Підключення"
import {
  state,
  createConnection,
  updateConnection,
  deleteConnection,
  startEditingConnection,
  cancelEditingConnection
} from "../state.js";
import { renderTable } from "../components/table.js";

export function renderConnections() {
  const container = document.querySelector("#app");
  const { items, status, error, editingId } = state.connections;

  if (status === "loading") {
    container.innerHTML = "<p>Завантаження підключень...</p>";
    return;
  }
  if (status === "error") {
    container.innerHTML = `<p>Помилка: ${error}</p>`;
    return;
  }

  container.innerHTML = "<h2>Підключення</h2>";

  const addBtn = document.createElement("button");
  addBtn.type = "button";
  addBtn.className = "btn-primary";
  addBtn.textContent = "Додати підключення";
  addBtn.addEventListener("click", () => {
    cancelEditingConnection();
    formSection.classList.remove("hidden");
    form.reset();
  });
  container.append(addBtn);

  const editingItem = editingId ? items.find(c => String(c.id) === String(editingId)) : null;

  const opOptions = state.operators.items
    .map(op => `<option value="${op.id}" ${editingItem && String(editingItem.operatorId) === String(op.id) ? "selected" : ""}>${op.name} (${op.code})</option>`)
    .join("");

  const subOptions = state.subscribers.items
    .map(sub => `<option value="${sub.id}" ${editingItem && String(editingItem.subscriberId) === String(sub.id) ? "selected" : ""}>${sub.fullName}</option>`)
    .join("");

  const formSection = document.createElement("div");
  formSection.className = `form-section ${editingItem ? "" : "hidden"}`;
  formSection.innerHTML = `
    <form id="connection-form">
      <div class="form-row">
        <label>Оператор
          <select name="operatorId" required>${opOptions}</select>
        </label>
        <label>Абонент
          <select name="subscriberId" required>${subOptions}</select>
        </label>
        <label>Номер телефону <input type="text" name="number" value="${editingItem ? editingItem.number : ""}" required></label>
        <label>Тарифний план <input type="text" name="tariffPlan" value="${editingItem ? editingItem.tariffPlan : ""}" required></label>
      </div>
      <div class="form-row">
        <label>Борг <input type="number" name="debt" value="${editingItem ? editingItem.debt : 0}" required></label>
        <label>Дата підключення <input type="date" name="installDate" value="${editingItem ? (editingItem.installDate || "") : ""}" required></label>
        <label>Статус
          <select name="status">
            <option value="активне" ${editingItem && editingItem.status === "активне" ? "selected" : ""}>активне</option>
            <option value="призупинене" ${editingItem && editingItem.status === "призупинене" ? "selected" : ""}>призупинене</option>
            <option value="оплачено" ${editingItem && editingItem.status === "оплачено" ? "selected" : ""}>оплачено</option>
          </select>
        </label>
        <label>Тип підключення
          <select name="connectionType">
            <option value="мобільний" ${editingItem && editingItem.connectionType === "мобільний" ? "selected" : ""}>мобільний</option>
            <option value="фіксований" ${editingItem && editingItem.connectionType === "фіксований" ? "selected" : ""}>фіксований</option>
          </select>
        </label>
      </div>
      <button type="submit" class="btn-primary">Зберегти</button>
      <button type="button" id="cancel-conn-btn">Скасувати</button>
    </form>
  `;
  container.append(formSection);

  const form = formSection.querySelector("#connection-form");
  formSection.querySelector("#cancel-conn-btn").addEventListener("click", () => {
    cancelEditingConnection();
    formSection.classList.add("hidden");
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const payload = {
      operatorId: Number(form.operatorId.value),
      subscriberId: Number(form.subscriberId.value),
      number: form.number.value.trim(),
      tariffPlan: form.tariffPlan.value.trim(),
      debt: Number(form.debt.value),
      installDate: form.installDate.value,
      status: form.status.value,
      connectionType: form.connectionType.value
    };
    if (editingId) {
      await updateConnection(editingId, payload);
    } else {
      await createConnection(payload);
    }
  });

  renderTable(
    container,
    items,
    [
      { key: "id", label: "ID" },
      {
        label: "Оператор",
        render: c => {
          const op = state.operators.items.find(o => String(o.id) === String(c.operatorId));
          return op ? op.name : `ID ${c.operatorId}`;
        }
      },
      {
        label: "Абонент",
        render: c => {
          const sub = state.subscribers.items.find(s => String(s.id) === String(c.subscriberId));
          return sub ? sub.fullName : `ID ${c.subscriberId}`;
        }
      },
      { key: "number", label: "Номер" },
      { key: "tariffPlan", label: "Тариф" },
      { key: "debt", label: "Борг" },
      { key: "status", label: "Статус" },
      { key: "connectionType", label: "Тип" }
    ],
    {
      onEdit: startEditingConnection,
      onDelete: deleteConnection
    }
  );
}
