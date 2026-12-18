// router.js — hash-маршрутизація між вкладками
import { renderOperators } from "./views/operators.js";
import { renderSubscribers } from "./views/subscribers.js";
import { renderConnections } from "./views/connections.js";
import { state, loadOperators, loadSubscribers, loadConnections } from "./state.js";

const routes = {
  "#/operators": { render: renderOperators, load: loadOperators, key: "operators" },
  "#/subscribers": { render: renderSubscribers, load: loadSubscribers, key: "subscribers" },
  "#/connections": { render: renderConnections, load: loadConnections, key: "connections" }
};

export function renderRoute() {
  const hash = window.location.hash || "#/operators";
  const route = routes[hash] || routes["#/operators"];

  document.querySelectorAll(".tab-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.hash === Object.keys(routes).find(k => routes[k] === route));
  });

  route.render();

  if (state[route.key].status === "idle") {
    route.load();
  }
}
