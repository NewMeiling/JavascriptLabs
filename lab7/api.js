// api.js — лише звернення до REST API через ApiRepository
export class ApiRepository {
  #baseUrl;
  #type;

  constructor(baseUrl, type) {
    this.#baseUrl = baseUrl;
    this.#type = type;
  }

  async create(item) {
    const res = await fetch(`${this.#baseUrl}?type=${this.#type}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(item)
    });
    if (!res.ok) throw new Error(`Помилка створення: ${res.status}`);
    return res.json();
  }

  async readAll() {
    const res = await fetch(`${this.#baseUrl}?type=${this.#type}`);
    if (!res.ok) throw new Error(`Помилка завантаження: ${res.status}`);
    return res.json();
  }

  async update(id, changes) {
    const res = await fetch(`${this.#baseUrl}?type=${this.#type}&id=${id}`, {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(changes)
    });
    if (!res.ok) throw new Error(`Помилка оновлення: ${res.status}`);
    return res.json();
  }

  async delete(id) {
    const res = await fetch(`${this.#baseUrl}?type=${this.#type}&id=${id}`, {
      method: "DELETE"
    });
    if (!res.ok) throw new Error(`Помилка видалення: ${res.status}`);
    return res.json();
  }
}

const API_BASE_URL = "http://localhost/mock-server/api.php";

export const operatorsApi = new ApiRepository(API_BASE_URL, "operator_kitsera");
export const subscribersApi = new ApiRepository(API_BASE_URL, "subscriber_kitsera");
export const connectionsApi = new ApiRepository(API_BASE_URL, "connection_kitsera");
