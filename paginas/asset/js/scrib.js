const direccion = document.getElementById("direccion");

    
    direccion.style.color = "yellow";

    
    direccion.innerText += " | Tel: 123-456-789";


    const verProductos = document.querySelector(".btn-light");

    verProductos.addEventListener("click", () => {
        alert("Mostrando productos disponibles 🛍️");
    });

const titulo = document.querySelector("h1");

    titulo.addEventListener("mouseover", () => {
        titulo.textContent = "🔥 Ofertas especiales hoy 🔥";
    });

    titulo.addEventListener("mouseout", () => {
        titulo.textContent = "Bienvenido a Mi Negocio";
    });
     