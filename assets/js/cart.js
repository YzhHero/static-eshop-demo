// cart.js — localStorage-backed shopping cart.
// Stored at localStorage.cart as JSON: [{ id: "sku-001", qty: 1 }, ...]
// Dispatches "cartchange" on every mutation so badges/UI can refresh.

(function () {
  const NS = (window.SE = window.SE || {});
  const KEY = "cart";

  function read() {
    try {
      const raw = localStorage.getItem(KEY);
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }

  function write(items) {
    localStorage.setItem(KEY, JSON.stringify(items));
    window.dispatchEvent(new CustomEvent("cartchange", { detail: { items } }));
  }

  const Cart = {
    list() {
      return read();
    },
    count() {
      return read().reduce((s, i) => s + (Number(i.qty) || 0), 0);
    },
    add(id, qty = 1) {
      if (!id) return;
      const items = read();
      const found = items.find((i) => i.id === id);
      if (found) found.qty = (Number(found.qty) || 0) + qty;
      else items.push({ id, qty });
      write(items);
    },
    setQty(id, qty) {
      const next = read()
        .map((i) => (i.id === id ? { ...i, qty: Math.max(0, Number(qty) || 0) } : i))
        .filter((i) => i.qty > 0);
      write(next);
    },
    remove(id) {
      write(read().filter((i) => i.id !== id));
    },
    clear() {
      write([]);
    },
  };

  NS.cart = Cart;
})();
