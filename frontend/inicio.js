(() => {
  const API_URL_INICIO =
    window.location.hostname === "localhost" ||
    window.location.hostname === "127.0.0.1" ||
    window.location.protocol === "file:"
      ? "http://localhost:3000"
      : "https://proyecto-bd-gk0o.onrender.com";

  const elTotalProductos = document.getElementById("statTotalProductos");
  const elStockTotal = document.getElementById("statStockTotal");
  const elValorInventario = document.getElementById("statValorInventario");

  // Solo se ejecuta si existen las tarjetas de resumen en la página actual
  if (!elTotalProductos || !elStockTotal || !elValorInventario) return;

  function limpiarNumero(valor) {
    if (typeof valor === "number") return Number.isFinite(valor) ? valor : 0;
    if (!valor) return 0;
    // Soporta formatos como "48000.00" o "48000,00"
    const normalizado = String(valor)
      .replace(/\s+/g, "")
      .replace(/,(?=\d{1,2}$)/, ".")
      .replace(/,/g, "");
    const num = Number(normalizado);
    return Number.isFinite(num) ? num : 0;
  }

  function formatearMoneda(valor) {
    return new Intl.NumberFormat("es-CO", {
      style: "currency",
      currency: "COP",
      maximumFractionDigits: 0,
    }).format(valor);
  }

  async function actualizarResumenInicio() {
    try {
      const resp = await fetch(`${API_URL_INICIO}/productos`);
      if (!resp.ok) throw new Error(`HTTP ${resp.status}`);

      const productos = await resp.json();
      const lista = Array.isArray(productos) ? productos : [];

      const totalProductos = lista.length;
      let stockTotal = 0;
      let valorInventario = 0;

      for (const item of lista) {
        const precio = limpiarNumero(item.precio);
        const stock = limpiarNumero(item.stock);
        stockTotal += stock;
        valorInventario += precio * stock;
      }

      elTotalProductos.textContent = String(totalProductos);
      elStockTotal.textContent = String(stockTotal);
      elValorInventario.textContent = formatearMoneda(valorInventario);
    } catch (error) {
      console.warn("No se pudo cargar el resumen del inicio:", error);
    }
  }

  actualizarResumenInicio();
})();