// state.js — централізований стан і дії (actions) для трьох сутностей
import { renderRoute } from "./router.js";
import { operatorsApi, subscribersApi, connectionsApi } from "./api.js";

export const state = {
  operators: { items: [], status: "idle", error: null, editingId: null },
  subscribers: { items: [], status: "idle", error: null, editingId: null },
  connections: { items: [], status: "idle", error: null, editingId: null }
};

// --- Оператори ---
export async function loadOperators() {
  state.operators.status = "loading";
  state.operators.error = null;
  renderRoute();
  try {
    state.operators.items = await operatorsApi.readAll();
    state.operators.status = "success";
  } catch (err) {
    state.operators.status = "error";
    state.operators.error = err.message;
  }
  renderRoute();
}

export async function createOperator(data) {
  await operatorsApi.create(data);
  await loadOperators();
}

export async function updateOperator(id, data) {
  await operatorsApi.update(id, data);
  state.operators.editingId = null;
  await loadOperators();
}

export async function deleteOperator(id) {
  await operatorsApi.delete(id);
  await loadOperators();
}

export function startEditingOperator(id) {
  state.operators.editingId = id;
  renderRoute();
}

export function cancelEditingOperator() {
  state.operators.editingId = null;
  renderRoute();
}

// --- Абоненти ---
export async function loadSubscribers() {
  state.subscribers.status = "loading";
  state.subscribers.error = null;
  renderRoute();
  try {
    state.subscribers.items = await subscribersApi.readAll();
    state.subscribers.status = "success";
  } catch (err) {
    state.subscribers.status = "error";
    state.subscribers.error = err.message;
  }
  renderRoute();
}

export async function createSubscriber(data) {
  await subscribersApi.create(data);
  await loadSubscribers();
}

export async function updateSubscriber(id, data) {
  await subscribersApi.update(id, data);
  state.subscribers.editingId = null;
  await loadSubscribers();
}

export async function deleteSubscriber(id) {
  await subscribersApi.delete(id);
  await loadSubscribers();
}

export function startEditingSubscriber(id) {
  state.subscribers.editingId = id;
  renderRoute();
}

export function cancelEditingSubscriber() {
  state.subscribers.editingId = null;
  renderRoute();
}

// --- Підключення ---
export async function loadConnections() {
  state.connections.status = "loading";
  state.connections.error = null;
  renderRoute();
  try {
    if (state.operators.status === "idle") {
      state.operators.items = await operatorsApi.readAll();
      state.operators.status = "success";
    }
    if (state.subscribers.status === "idle") {
      state.subscribers.items = await subscribersApi.readAll();
      state.subscribers.status = "success";
    }
    state.connections.items = await connectionsApi.readAll();
    state.connections.status = "success";
  } catch (err) {
    state.connections.status = "error";
    state.connections.error = err.message;
  }
  renderRoute();
}

export async function createConnection(data) {
  await connectionsApi.create(data);
  await loadConnections();
}

export async function updateConnection(id, data) {
  await connectionsApi.update(id, data);
  state.connections.editingId = null;
  await loadConnections();
}

export async function deleteConnection(id) {
  await connectionsApi.delete(id);
  await loadConnections();
}

export function startEditingConnection(id) {
  state.connections.editingId = id;
  renderRoute();
}

export function cancelEditingConnection() {
  state.connections.editingId = null;
  renderRoute();
}
