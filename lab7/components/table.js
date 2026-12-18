// components/table.js — спільний компонент генерації таблиці з кнопками Дій
export function renderTable(container, items, columns, { onEdit, onDelete } = {}) {
  const wrapper = document.createElement("div");
  const table = document.createElement("table");
  const thead = document.createElement("thead");
  const headRow = document.createElement("tr");

  columns.forEach(col => {
    const th = document.createElement("th");
    th.textContent = col.label;
    headRow.append(th);
  });

  const actionsTh = document.createElement("th");
  actionsTh.textContent = "Дії";
  headRow.append(actionsTh);
  thead.append(headRow);
  table.append(thead);

  const tbody = document.createElement("tbody");
  for (const item of items) {
    const tr = document.createElement("tr");
    columns.forEach(col => {
      const td = document.createElement("td");
      td.textContent = col.render ? col.render(item) : item[col.key];
      tr.append(td);
    });

    const actionsTd = document.createElement("td");
    actionsTd.innerHTML = `
      <button type="button" class="edit-btn" data-id="${item.id}">Редагувати</button>
      <button type="button" class="delete-btn" data-id="${item.id}">Видалити</button>
    `;
    tr.append(actionsTd);
    tbody.append(tr);
  }

  table.append(tbody);
  wrapper.append(table);

  wrapper.addEventListener("click", async (e) => {
    const id = e.target.dataset.id;
    if (!id) return;
    if (e.target.classList.contains("edit-btn") && onEdit) {
      onEdit(id);
    } else if (e.target.classList.contains("delete-btn") && onDelete) {
      if (!confirm("Видалити цей запис?")) return;
      await onDelete(id);
    }
  });

  container.append(wrapper);
}
