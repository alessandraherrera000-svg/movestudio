let carrito = [];

// AGREGAR PRODUCTO
function agregar(nombre, precio) {

  // IF
  if (precio > 700) {
    alert("Producto premium agregado ");
  } else {
    alert("Producto agregado ");
  }

  carrito.push({nombre, precio});
  actualizarCarrito();
}

// ACTUALIZAR CONTADOR
function actualizarCarrito() {
  let contador = document.getElementById("contador");

  // FOR
  let total = 0;
  for (let i = 0; i < carrito.length; i++) {
    total++;
  }

  contador.textContent = total;
}

// FILTRAR
function filtrar(categoria) {
  let productos = document.querySelectorAll(".card");

  // SWITCH
  switch(categoria) {
    case "mats":
    case "pesas":
    case "ropa":
      productos.forEach(p => {
        if (p.dataset.cat === categoria) {
          p.style.display = "block";
        } else {
          p.style.display = "none";
        }
      });
      break;

    default:
      productos.forEach(p => p.style.display = "block");
  }
}