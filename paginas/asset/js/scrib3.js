const contenedor = document.getElementById("contenido");

    
    const nuevoParrafo = document.createElement("p");

    
    nuevoParrafo.textContent = "Este es un nuevo párrafo agregado dinámicamente con JavaScript.";

    
    nuevoParrafo.classList.add("text-primary", "fw-bold");

    
    contenedor.appendChild(nuevoParrafo); 


    
    

class CambiarColor {
    constructor(selector) {
        this.elemento = document.querySelector(selector);
    }

    ponerRojo() {
        if (this.elemento) {
            this.elemento.style.color = "red";
        }
    }
}


const parrafo = new CambiarColor(".mi-titulo");
parrafo.ponerRojo();


let carrito = [];
let total = 0;

function agregar(nombre, precio){
carrito.push({nombre, precio});
total += precio;
render();
}

function render(){
let lista = document.getElementById("carrito");
lista.innerHTML = "";

carrito.forEach(p => {
let li = document.createElement("li");
li.className = "list-group-item d-flex justify-content-between";
li.innerHTML = `<span>${p.nombre}</span><strong>$${p.precio}</strong>`;
lista.appendChild(li);
});

document.getElementById("total").textContent = total;
}

function filtrar(cat){
let productos = document.querySelectorAll(".producto");

productos.forEach(p => {
p.style.display = (cat === "todos" || p.dataset.cat === cat) ? "block" : "none";
});
}

function enviarWhatsApp(){
if(carrito.length === 0){
alert("El carrito está vacío");
return;
}

let mensaje = "Hola, quiero comprar:%0A";

carrito.forEach(p => {
mensaje += "- " + p.nombre + " ($" + p.precio + ")%0A";
});

mensaje += "Total: $" + total;

window.open("https://wa.me/573000000000?text=" + mensaje);
}


