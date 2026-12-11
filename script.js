/* =========================================================
   DATOS MODULARES (Principio de Crecimiento / Escalabilidad)
   Permite agregar nuevos puestos, ferias o combos sin tocar la lógica.
   ========================================================= */
const PUESTOS_TRABAJADORES = [
  {
    id: "t1",
    nombre: "Puesto Verde Express",
    producto: "Pack Verduras de Estación (2 kg)",
    categoria: "verduras",
    pasillo: "Pasillo A - Puesto 12",
    precio: 6.5,
    esperaMin: 2,
    stock: 14,
    detalle: "Incluye tomate, lechuga hidropónica, zanahoria y espinaca recién lavada lista para cocinar."
  },
  {
    id: "t2",
    nombre: "Frutas del Valle",
    producto: "Bolsa Mix Frutas Frescas (1.5 kg)",
    categoria: "frutas",
    pasillo: "Pasillo B - Puesto 04",
    precio: 5.8,
    esperaMin: 1,
    stock: 9,
    detalle: "Manzanas, mandarinas, plátanos y fresas seleccionadas esta mañana."
  },
  {
    id: "t3",
    nombre: "Lácteos La Pradera",
    producto: "Queso Fresco + 12 Huevos de Campo",
    categoria: "lacteos",
    pasillo: "Pasillo C - Puesto 08",
    precio: 8.2,
    esperaMin: 5,
    stock: 6,
    detalle: "Queso artesanal bajo en sal y huevos frescos de gallinas libres."
  },
  {
    id: "t4",
    nombre: "Mar y Tierra Fresca",
    producto: "Filete de Pollo Limpio (1 kg)",
    categoria: "proteinas",
    pasillo: "Pasillo D - Puesto 02",
    precio: 9.5,
    esperaMin: 7,
    stock: 5,
    detalle: "Cortado en filetes listos para la plancha, empaquetado al vacío."
  },
  {
    id: "t5",
    nombre: "Huerta Rápida",
    producto: "Combo Ensalada + Palta Hass (3 u.)",
    categoria: "verduras",
    pasillo: "Pasillo A - Puesto 03",
    precio: 4.9,
    esperaMin: 0,
    stock: 18,
    detalle: "Ideal para almuerzo rápido en oficina. Paltas en su punto exacto."
  },
  {
    id: "t6",
    nombre: "Cítricos del Sol",
    producto: "Naranja para Jugo (3 kg)",
    categoria: "frutas",
    pasillo: "Pasillo B - Puesto 11",
    precio: 4.2,
    esperaMin: 3,
    stock: 11,
    detalle: "Naranja dulce recién cosechada, alto rendimiento en jugo."
  }
];

const PRODUCTOS_FERIAS = [
  {
    id: "f1",
    feria: "Feria Orgánica Central",
    dia: "Sábados 08:00 - 15:00",
    puesto: "Tierra Viva Productores",
    producto: "Canasta Orgánica Familiar",
    tipo: "organico",
    precio: 14.0,
    detalle: "Cultivo libre de pesticidas. Incluye hierbas aromáticas de regalo."
  },
  {
    id: "f2",
    feria: "Feria Orgánica Central",
    dia: "Sábados 08:00 - 15:00",
    puesto: "Masa Madre del Barrio",
    producto: "Pan Campesino de Masa Madre",
    tipo: "artesanal",
    precio: 5.5,
    detalle: "Fermentación natural de 24 horas, horneado a leña."
  },
  {
    id: "f3",
    feria: "Feria Agroecológica del Parque",
    dia: "Domingos 08:30 - 14:30",
    puesto: "Apiario Bosque Nativo",
    producto: "Miel Pura de Abeja (500 g)",
    tipo: "organico",
    precio: 9.0,
    detalle: "Miel multifloral sin filtrar, en frasco de vidrio retornable."
  },
  {
    id: "f4",
    feria: "Feria Agroecológica del Parque",
    dia: "Domingos 08:30 - 14:30",
    puesto: "Granja San Lucas",
    producto: "Papas Nativas y Camotes (2 kg)",
    tipo: "cosecha",
    precio: 4.8,
    detalle: "Cosecha directa de pequeños agricultores locales."
  },
  {
    id: "f5",
    feria: "Feria del Productor Urbano",
    dia: "Miércoles 09:00 - 16:00",
    puesto: "Dulces de la Abuela",
    producto: "Mermelada Artesanal de Frutos Rojos",
    tipo: "artesanal",
    precio: 6.2,
    detalle: "Elaborada con 80% fruta fresca y reducida en azúcar."
  }
];

const PRODUCTOS_ADULTOS = [
  {
    id: "a1",
    icono: "🥕",
    nombre: "Bolsa de Verduras Básicas",
    descripcion: "Papa, zanahoria, cebolla, tomate y zapallo (3 kg).",
    precio: 7.0
  },
  {
    id: "a2",
    icono: "🍎",
    nombre: "Frutas Suaves de Estación",
    descripcion: "Plátanos, manzanas, peras y mandarinas (2 kg).",
    precio: 6.5
  },
  {
    id: "a3",
    icono: "🥛",
    nombre: "Desayuno Diario",
    descripcion: "1 litro de leche fresca, pan suave y queso fresco.",
    precio: 7.5
  },
  {
    id: "a4",
    icono: "🍗",
    nombre: "Pollo Fresco Trozado",
    descripcion: "1 kg de pollo limpio y cortado en presas.",
    precio: 8.5
  }
];

/* =========================================================
   ESTADO GLOBAL DE LA APLICACIÓN
   ========================================================= */
const estado = {
  segmentoActivo: "trabajadores",
  carrito: [], // { id, nombre, precio, cantidad, origen }
  pasoAdulto: 1,
  ultimaActualizacion: new Date(),
  compraPendiente: null
};

/* =========================================================
   UTILIDADES
   ========================================================= */
const formatoPrecio = (valor) => `$${valor.toFixed(2)}`;

let toastTimeout;
function mostrarToast(mensaje) {
  const toast = document.getElementById("toast");
  toast.textContent = mensaje;
  toast.hidden = false;
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => {
    toast.hidden = true;
  }, 3200);
}

function obtenerCatalogoPorId(id) {
  const todos = [
    ...PUESTOS_TRABAJADORES.map((p) => ({ id: p.id, nombre: p.producto, precio: p.precio, origen: "Compra Express" })),
    ...PRODUCTOS_FERIAS.map((p) => ({ id: p.id, nombre: p.producto, precio: p.precio, origen: p.feria })),
    ...PRODUCTOS_ADULTOS.map((p) => ({ id: p.id, nombre: p.nombre, precio: p.precio, origen: "Modo Fácil" }))
  ];
  return todos.find((item) => item.id === id);
}

/* =========================================================
   GESTIÓN DEL CARRITO (SINCRONIZADO EN LAS 3 PANTALLAS)
   ========================================================= */
function agregarAlCarrito(id) {
  const producto = obtenerCatalogoPorId(id);
  if (!producto) return;

  const existente = estado.carrito.find((item) => item.id === id);
  if (existente) {
    existente.cantidad += 1;
  } else {
    estado.carrito.push({ ...producto, cantidad: 1 });
  }

  actualizarInterfazCarrito();
  mostrarToast(`Agregado: ${producto.nombre}`);
}

function cambiarCantidad(id, delta) {
  const indice = estado.carrito.findIndex((item) => item.id === id);
  if (indice === -1) return;

  estado.carrito[indice].cantidad += delta;
  if (estado.carrito[indice].cantidad <= 0) {
    estado.carrito.splice(indice, 1);
  }

  actualizarInterfazCarrito();
}

function calcularTotales(lista = estado.carrito) {
  const cantidad = lista.reduce((acc, item) => acc + item.cantidad, 0);
  const total = lista.reduce((acc, item) => acc + item.precio * item.cantidad, 0);
  return { cantidad, total };
}

function renderizarMiniLista(contenedor, items) {
  if (!items.length) {
    contenedor.innerHTML = `<li class="empty-msg">Aún no hay productos agregados.</li>`;
    return;
  }

  contenedor.innerHTML = items
    .map(
      (item) => `
      <li class="mini-cart-item">
        <div>
          <strong>${item.nombre}</strong><br />
          <small>${formatoPrecio(item.precio)} c/u</small>
        </div>
        <div class="qty-controls">
          <button class="qty-btn" type="button" aria-label="Quitar uno de ${item.nombre}" data-qty-id="${item.id}" data-delta="-1">−</button>
          <span>${item.cantidad}</span>
          <button class="qty-btn" type="button" aria-label="Agregar uno más de ${item.nombre}" data-qty-id="${item.id}" data-delta="1">+</button>
        </div>
      </li>`
    )
    .join("");
}

function actualizarInterfazCarrito() {
  const { cantidad, total } = calcularTotales();

  // Cabecera global
  document.getElementById("header-cart-count").textContent = cantidad;
  document.getElementById("header-cart-total").textContent = formatoPrecio(total);

  // Pantalla 1: Trabajadores
  renderizarMiniLista(document.getElementById("resumen-express-lista"), estado.carrito);
  document.getElementById("resumen-express-total").textContent = formatoPrecio(total);
  document.getElementById("btn-comprar-express").disabled = cantidad === 0;

  // Pantalla 2: Ferias
  renderizarMiniLista(document.getElementById("resumen-feria-lista"), estado.carrito);
  document.getElementById("resumen-feria-total").textContent = formatoPrecio(total);
  actualizarEstadoBotonFeria();

  // Pantalla 3: Adultos mayores
  renderizarAdultos();
  document.getElementById("senior-count-inline").textContent = cantidad;
  document.getElementById("senior-total-inline").textContent = formatoPrecio(total);
  document.getElementById("senior-total-paso2").textContent = formatoPrecio(total);
  document.getElementById("btn-senior-ir-paso-2").disabled = cantidad === 0;
  renderizarRevisionAdultos();

  // Modal carrito global
  renderizarMiniLista(document.getElementById("modal-carrito-lista"), estado.carrito);
  document.getElementById("modal-carrito-total").textContent = formatoPrecio(total);
}

/* =========================================================
   PANTALLA 1: TRABAJADORES (TIEMPO REAL + CLASIFICACIÓN MÚLTIPLE)
   ========================================================= */
function renderizarTrabajadores() {
  const categoria = document.getElementById("filtro-categoria-trab").value;
  const espera = document.getElementById("filtro-espera-trab").value;
  const busqueda = document.getElementById("buscar-trab").value.trim().toLowerCase();

  const filtrados = PUESTOS_TRABAJADORES.filter((p) => {
    const okCategoria = categoria === "todas" || p.categoria === categoria;
    const okEspera =
      espera === "todos" ||
      (espera === "rapido" && p.esperaMin <= 3) ||
      (espera === "medio" && p.esperaMin <= 8);
    const okBusqueda =
      !busqueda ||
      p.producto.toLowerCase().includes(busqueda) ||
      p.nombre.toLowerCase().includes(busqueda) ||
      p.detalle.toLowerCase().includes(busqueda);

    return okCategoria && okEspera && okBusqueda;
  });

  const contenedor = document.getElementById("lista-puestos-trabajadores");

  if (!filtrados.length) {
    contenedor.innerHTML = `<p class="empty-msg">No se encontraron puestos con esos filtros. Prueba otra categoría.</p>`;
    return;
  }

  contenedor.innerHTML = filtrados
    .map((p) => {
      const claseEspera = p.esperaMin <= 3 ? "status-fast" : "status-medium";
      const textoEspera = p.esperaMin === 0 ? "Sin fila ahora" : `Espera: ${p.esperaMin} min`;
      const claseStock = p.stock <= 5 ? "status-low" : "status-fast";

      return `
        <article class="stall-card">
          <div class="stall-top">
            <div>
              <h3 class="stall-title">${p.producto}</h3>
              <p class="stall-meta">${p.nombre} • ${p.pasillo}</p>
            </div>
            <span class="status-chip ${claseEspera}">${textoEspera}</span>
          </div>

          <div>
            <span class="status-chip ${claseStock}">Stock en vivo: ${p.stock} disp.</span>
          </div>

          <!-- Revelación progresiva -->
          <details class="progressive-details">
            <summary>Ver qué incluye este pack</summary>
            <p>${p.detalle}</p>
          </details>

          <div class="price-row">
            <span class="price-tag">${formatoPrecio(p.precio)}</span>
            <button class="btn btn-primary btn-sm" type="button" data-add-id="${p.id}">
              + Agregar rápido
            </button>
          </div>
        </article>
      `;
    })
    .join("");
}

function simularActualizacionTiempoReal(manual = false) {
  PUESTOS_TRABAJADORES.forEach((puesto) => {
    const cambioEspera = Math.floor(Math.random() * 3) - 1; // -1, 0, +1
    puesto.esperaMin = Math.max(0, Math.min(10, puesto.esperaMin + cambioEspera));
    const cambioStock = Math.floor(Math.random() * 3) - 1;
    puesto.stock = Math.max(2, Math.min(25, puesto.stock + cambioStock));
  });

  estado.ultimaActualizacion = new Date();
  const horaStr = estado.ultimaActualizacion.toLocaleTimeString("es-ES", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
  document.getElementById("ultima-actualizacion").textContent = `Hoy a las ${horaStr}`;
  renderizarTrabajadores();

  if (manual) {
    mostrarToast("Datos de puestos y filas actualizados en tiempo real.");
  }
}

/* =========================================================
   PANTALLA 2: FERIAS Y RESTRICCIONES
   ========================================================= */
function renderizarFerias() {
  const feriaSel = document.getElementById("filtro-feria-lugar").value;
  const tipoSel = document.getElementById("filtro-feria-tipo").value;

  const filtrados = PRODUCTOS_FERIAS.filter((item) => {
    const okFeria = feriaSel === "todas" || item.feria === feriaSel;
    const okTipo = tipoSel === "todos" || item.tipo === tipoSel;
    return okFeria && okTipo;
  });

  const contenedor = document.getElementById("lista-ferias");
  if (!filtrados.length) {
    contenedor.innerHTML = `<p class="empty-msg">No hay puestos para esta combinación de filtros.</p>`;
    return;
  }

  contenedor.innerHTML = filtrados
    .map(
      (item) => `
      <article class="stall-card">
        <div class="stall-top">
          <div>
            <h3 class="stall-title">${item.producto}</h3>
            <p class="stall-meta">${item.puesto}</p>
          </div>
          <span class="status-chip status-fast">${item.tipo}</span>
        </div>

        <p class="stall-meta">📍 <strong>${item.feria}</strong> (${item.dia})</p>

        <details class="progressive-details">
          <summary>Más información del productor</summary>
          <p>${item.detalle}</p>
        </details>

        <div class="price-row">
          <span class="price-tag">${formatoPrecio(item.precio)}</span>
          <button class="btn btn-primary btn-sm" type="button" data-add-id="${item.id}">
            Reservar para feria
          </button>
        </div>
      </article>
    `
    )
    .join("");
}

function actualizarEstadoBotonFeria() {
  const { cantidad } = calcularTotales();
  const aceptoNormas = document.getElementById("check-lei-normas").checked;
  document.getElementById("btn-comprar-feria").disabled = !(cantidad > 0 && aceptoNormas);
}

/* =========================================================
   PANTALLA 3: ADULTOS MAYORES (PASO A PASO MINIMALISTA)
   ========================================================= */
function renderizarAdultos() {
  const contenedor = document.getElementById("lista-adultos");

  contenedor.innerHTML = PRODUCTOS_ADULTOS.map((prod) => {
    const enCarrito = estado.carrito.find((item) => item.id === prod.id);
    const qty = enCarrito ? enCarrito.cantidad : 0;

    return `
      <article class="senior-card">
        <div class="senior-card-icon" aria-hidden="true">${prod.icono}</div>
        <h4>${prod.nombre}</h4>
        <p>${prod.descripcion}</p>
        <div class="senior-price">${formatoPrecio(prod.precio)}</div>

        <div class="senior-qty-bar">
          ${
            qty === 0
              ? `<button class="btn btn-senior-primary btn-block" type="button" data-add-id="${prod.id}">
                   + Agregar a mi lista
                 </button>`
              : `<button class="btn btn-senior-secondary" type="button" data-qty-id="${prod.id}" data-delta="-1">− Quitar</button>
                 <strong>${qty} elegido(s)</strong>
                 <button class="btn btn-senior-primary" type="button" data-qty-id="${prod.id}" data-delta="1">+ Más</button>`
          }
        </div>
      </article>
    `;
  }).join("");
}

function renderizarRevisionAdultos() {
  const contenedor = document.getElementById("senior-revision-lista");
  if (!estado.carrito.length) {
    contenedor.innerHTML = `<p>No tiene productos en su lista. Vuelva al Paso 1 para elegir.</p>`;
    return;
  }

  contenedor.innerHTML = estado.carrito
    .map(
      (item) => `
      <div class="senior-review-item">
        <div>
          <strong>${item.nombre}</strong>
          <div>Cantidad: ${item.cantidad} — Subtotal: <strong>${formatoPrecio(item.precio * item.cantidad)}</strong></div>
        </div>
        <div class="qty-controls">
          <button class="btn btn-senior-secondary" type="button" data-qty-id="${item.id}" data-delta="-1">Quitar 1</button>
          <button class="btn btn-senior-primary" type="button" data-qty-id="${item.id}" data-delta="1">Sumar 1</button>
        </div>
      </div>
    `
    )
    .join("");
}

function irPasoAdulto(paso) {
  estado.pasoAdulto = paso;
  [1, 2, 3].forEach((n) => {
    document.getElementById(`senior-paso-${n}`).hidden = n !== paso;
    document.getElementById(`step-ind-${n}`).classList.toggle("active", n <= paso);
  });
  document.getElementById("panel-adultos").scrollIntoView({ behavior: "smooth", block: "start" });
}

/* =========================================================
   CAMBIO DE SEGMENTOS Y MODALES
   ========================================================= */
function cambiarSegmento(segmento) {
  estado.segmentoActivo = segmento;

  document.querySelectorAll(".segment-tab").forEach((tab) => {
    const activo = tab.dataset.segment === segmento;
    tab.classList.toggle("active", activo);
    tab.setAttribute("aria-selected", activo ? "true" : "false");
  });

  ["trabajadores", "ferias", "adultos"].forEach((seg) => {
    const panel = document.getElementById(`panel-${seg}`);
    const activo = seg === segmento;
    panel.hidden = !activo;
    panel.classList.toggle("active", activo);
  });
}

function abrirModal(id) {
  const modal = document.getElementById(id);
  modal.hidden = false;
  const primerBoton = modal.querySelector("button");
  if (primerBoton) primerBoton.focus();
}

function cerrarModal(id) {
  document.getElementById(id).hidden = true;
}

function abrirConfirmacionCompra(modo, detalleEntrega) {
  const { cantidad, total } = calcularTotales();
  if (cantidad === 0) return;

  estado.compraPendiente = { modo, detalleEntrega, cantidad, total };

  const resumenHtml = `
    <p>Por favor verifica que todo sea correcto antes de finalizar:</p>
    <ul>
      <li><strong>Modalidad:</strong> ${modo}</li>
      <li><strong>Entrega / Retiro:</strong> ${detalleEntrega}</li>
      <li><strong>Cantidad de productos:</strong> ${cantidad}</li>
      <li><strong>Total a pagar:</strong> ${formatoPrecio(total)}</li>
    </ul>
  `;

  document.getElementById("confirmacion-detalle").innerHTML = resumenHtml;
  abrirModal("modal-confirmacion");
}

/* =========================================================
   INICIALIZACIÓN DE EVENTOS
   ========================================================= */
document.addEventListener("DOMContentLoaded", () => {
  // Render inicial
  renderizarTrabajadores();
  renderizarFerias();
  actualizarInterfazCarrito();

  // Actualización automática simulada cada 20 segundos
  setInterval(() => simularActualizacionTiempoReal(false), 20000);

  // Cambio entre las 3 pantallas/segmentos
  document.querySelectorAll(".segment-tab").forEach((tab) => {
    tab.addEventListener("click", () => cambiarSegmento(tab.dataset.segment));
  });

  // Filtros Pantalla 1 (Trabajadores)
  document.getElementById("filtro-categoria-trab").addEventListener("change", renderizarTrabajadores);
  document.getElementById("filtro-espera-trab").addEventListener("change", renderizarTrabajadores);
  document.getElementById("buscar-trab").addEventListener("input", renderizarTrabajadores);
  document.getElementById("btn-refrescar-live").addEventListener("click", () => simularActualizacionTiempoReal(true));

  // Filtros Pantalla 2 (Ferias)
  document.getElementById("filtro-feria-lugar").addEventListener("change", renderizarFerias);
  document.getElementById("filtro-feria-tipo").addEventListener("change", renderizarFerias);
  document.getElementById("check-lei-normas").addEventListener("change", actualizarEstadoBotonFeria);

  // Botón resaltado de Restricciones y Normas
  document.getElementById("btn-abrir-normas").addEventListener("click", () => abrirModal("modal-normas"));
  document.getElementById("btn-aceptar-normas").addEventListener("click", () => {
    document.getElementById("check-lei-normas").checked = true;
    actualizarEstadoBotonFeria();
    cerrarModal("modal-normas");
    mostrarToast("Normas de la feria revisadas y aceptadas.");
  });

  // Controles Pantalla 3 (Adultos mayores)
  document.getElementById("btn-font-normal").addEventListener("click", (e) => {
    document.getElementById("panel-adultos").classList.remove("font-large");
    e.target.classList.add("active");
    document.getElementById("btn-font-grande").classList.remove("active");
  });

  document.getElementById("btn-font-grande").addEventListener("click", (e) => {
    document.getElementById("panel-adultos").classList.add("font-large");
    e.target.classList.add("active");
    document.getElementById("btn-font-normal").classList.remove("active");
  });

  document.getElementById("btn-senior-ir-paso-2").addEventListener("click", () => irPasoAdulto(2));
  document.getElementById("btn-senior-volver-1").addEventListener("click", () => irPasoAdulto(1));
  document.getElementById("btn-senior-ir-paso-3").addEventListener("click", () => irPasoAdulto(3));
  document.getElementById("btn-senior-volver-2").addEventListener("click", () => irPasoAdulto(2));

  // Botones de compra (1 por cada segmento)
  document.getElementById("btn-comprar-express").addEventListener("click", () => {
    const hora = document.getElementById("hora-retiro").value;
    abrirConfirmacionCompra("Compra Express (Trabajadores)", `Retiro rápido: ${hora}`);
  });

  document.getElementById("btn-comprar-feria").addEventListener("click", () => {
    const feria = document.getElementById("filtro-feria-lugar").value;
    const destino = feria === "todas" ? "Puestos seleccionados en ferias activas" : feria;
    abrirConfirmacionCompra("Reserva Presencial en Feria", destino);
  });

  document.getElementById("btn-senior-confirmar").addEventListener("click", () => {
    const opcion = document.querySelector('input[name="entrega-adulto"]:checked').value;
    abrirConfirmacionCompra("Compra Asistida (Modo Fácil)", opcion);
  });

  // Confirmación definitiva de compra
  document.getElementById("btn-finalizar-compra-definitivo").addEventListener("click", () => {
    const codigo = "MV-" + Math.floor(1000 + Math.random() * 9000);
    estado.carrito = [];
    actualizarInterfazCarrito();
    irPasoAdulto(1);
    cerrarModal("modal-confirmacion");
    mostrarToast(`¡Pedido confirmado! Código de seguimiento: ${codigo}`);
  });

  // Carrito global y vaciado seguro (Prevención de errores)
  document.getElementById("btn-abrir-carrito").addEventListener("click", () => abrirModal("modal-carrito"));
  document.getElementById("btn-vaciar-carrito").addEventListener("click", () => {
    if (!estado.carrito.length) return;
    if (window.confirm("¿Seguro que deseas vaciar toda tu lista de compras?")) {
      estado.carrito = [];
      actualizarInterfazCarrito();
      cerrarModal("modal-carrito");
      mostrarToast("Tu lista de compras fue vaciada.");
    }
  });

  // Delegación de eventos para agregar y modificar cantidades
  document.body.addEventListener("click", (e) => {
    const btnAdd = e.target.closest("[data-add-id]");
    if (btnAdd) {
      agregarAlCarrito(btnAdd.dataset.addId);
      return;
    }

    const btnQty = e.target.closest("[data-qty-id]");
    if (btnQty) {
      cambiarCantidad(btnQty.dataset.qtyId, Number(btnQty.dataset.delta));
      return;
    }

    const btnClose = e.target.closest("[data-close-modal]");
    if (btnClose) {
      cerrarModal(btnClose.dataset.closeModal);
    }
  });

  // Cerrar modales al hacer clic fuera o presionar Escape
  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) cerrarModal(backdrop.id);
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      document.querySelectorAll(".modal-backdrop:not([hidden])").forEach((m) => (m.hidden = true));
    }
  });
});