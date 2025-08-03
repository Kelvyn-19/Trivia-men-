const productos = [
  { id: 1, nombre: "Camiseta", precio: 30, imagen: "img/camiseta.jpg" },
  { id: 2, nombre: "Pantalones", precio: 50, imagen: "img/pantalones.jpg" },
  { id: 3, nombre: "Zapatos", precio: 80, imagen: "img/zapatos.jpg" },
  { id: 4, nombre: "Gorra", precio: 20, imagen: "img/gorra.jpg" },
  { id: 5, nombre: "Mochila", precio: 60, imagen: "img/mochila.jpg" },
  { id: 6, nombre: "Audífonos", precio: 40, imagen: "img/audifonos.jpg" },
];

let carrito = JSON.parse(localStorage.getItem('carrito')) || [];

function guardarCarrito() {
  localStorage.setItem('carrito', JSON.stringify(carrito));
}

function agregarAlCarrito(id) {
  const producto = productos.find(p => p.id === id);
  carrito.push(producto);
  guardarCarrito();
  mostrarCarrito();
}

function eliminarDelCarrito(index) {
  carrito.splice(index, 1);
  guardarCarrito();
  mostrarCarrito();
}

function mostrarProductos() {
  const contenedor = document.getElementById("productos");
  productos.forEach(p => {
    const div = document.createElement("div");
    div.className = "producto";
    div.innerHTML = `
      <img src="${p.imagen}" alt="${p.nombre}">
      <div>
        <h3>${p.nombre}</h3>
        <p>Precio: $${p.precio}</p>
        <button onclick="agregarAlCarrito(${p.id})">Agregar al carrito</button>
      </div>
    `;
    contenedor.appendChild(div);
  });
}

function mostrarCarrito() {
  const contenedor = document.getElementById("carrito");
  contenedor.innerHTML = "";
  let total = 0;

  carrito.forEach((item, index) => {
    total += item.precio;
    const div = document.createElement("div");
    div.className = "carrito-item";
    div.innerHTML = `
      <strong>${item.nombre}</strong> - $${item.precio}
      <button onclick="eliminarDelCarrito(${index})">Eliminar</button>
    `;
    contenedor.appendChild(div);
  });

  let descuentoTexto = "";
  if (total > 100) {
    const descuento = total * 0.10;
    total -= descuento;
    descuentoTexto = `<p class="descuento">¡10% de descuento aplicado!</p>`;
  }

  document.getElementById("total").innerHTML = `${descuentoTexto}<p>Total: $${total.toFixed(2)}</p>`;
}

function mostrarFormularioPago() {
  if (carrito.length === 0) {
    alert("Tu carrito está vacío.");
    return;
  }
  document.getElementById("formularioPago").style.display = "block";
}

function procesarPago() {
  document.getElementById("confirmacionPago").innerHTML = "<h3>✅ Pago procesado exitosamente. ¡Gracias por tu compra!</h3>";
  carrito = [];
  guardarCarrito();
  mostrarCarrito();
  document.getElementById("formularioPago").style.display = "none";
}

mostrarProductos();
mostrarCarrito();
