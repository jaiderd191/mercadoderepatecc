 
 const formulario = document.getElementById("formulario");

  formulario.addEventListener("submit", function(e) {
    e.preventDefault();

    const nombre = document.getElementById("nombre").value;

    if (nombre === "") {
      alert("Error: el campo nombre está vacío");
    } else {
      alert("Hola " + nombre + ", bienvenido a nuestro sitio");
    }
  });
  
