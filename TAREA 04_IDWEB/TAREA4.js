// Autora: Brigitte Karolay Velasquez Puma

// EJERCICIO 1 
document.getElementById("btn-aleatorio").addEventListener("click", function () {
 
  const randomColor = "#" + Math.floor(Math.random() * 16777215).toString(16);
  document.body.style.backgroundColor = randomColor;
});


// EJERCICIO 2 

const formTarea = document.getElementById("form-agregar-tarea");
const inputTarea = document.getElementById("input-tarea");
const listaTareas = document.getElementById("lista-tareas");

formTarea.addEventListener("submit", function (e) {
  e.preventDefault();

  const texto = inputTarea.value.trim();
  if (texto === "") return;

  // CREAR LI
  const li = document.createElement("li");
  li.textContent = texto;

  // BOTON ELIMINAR
  const btnEliminar = document.createElement("button");
  btnEliminar.textContent = "X";
  btnEliminar.style.marginLeft = "8px";
  btnEliminar.addEventListener("click", function () {
    li.remove();
  });

  li.appendChild(btnEliminar);
  listaTareas.appendChild(li);

  formTarea.reset();
});


// EJERCICIO 3 

const formDeleg = document.getElementById("form-agregar-tarea-deleg");
const inputDeleg = document.getElementById("input-tarea-deleg");
const listaDeleg = document.getElementById("lista-tareas-deleg");

formDeleg.addEventListener("submit", function (e) {
  e.preventDefault();

  const texto = inputDeleg.value.trim();
  if (texto === "") return;

  const li = document.createElement("li");
  li.textContent = texto + " (borrar con click)";
  listaDeleg.appendChild(li);

  formDeleg.reset();
});


listaDeleg.addEventListener("click", function (event) {
  if (event.target.tagName === "LI") {
    event.target.remove();
  }
});


// EJERCICIO 4

const btnSort = document.getElementById("btn-toggle-sort");
const tabla = document.getElementById("tabla-personas").querySelector("tbody");

let ascendente = true;

btnSort.addEventListener("click", function () {
  const filas = Array.from(tabla.querySelectorAll("tr"));

  filas.sort(function (a, b) {
    const edadA = parseInt(a.querySelector("td[data-edad]").dataset.edad);
    const edadB = parseInt(b.querySelector("td[data-edad]").dataset.edad);

    return ascendente ? edadA - edadB : edadB - edadA;
  });

  ascendente = !ascendente;

  filas.forEach(fila => tabla.appendChild(fila));
});


// EJERCICIO 5

const cajas = document.querySelectorAll(".caja");

cajas.forEach(caja => {
  caja.addEventListener("click", function () {

    // REMOVER CLASE ACTIVA DE TODAS
    cajas.forEach(c => c.classList.remove("activa"));

    // AGREGAR CLASE ACTIVA A LA CLICKEADA
    this.classList.add("activa");

    // CAMBIAR COLOR ALEATORIO A LA CAJA
    const color = "#" + Math.floor(Math.random() * 16777215).toString(16);
    this.style.backgroundColor = color;
  });
});



// EJERCICIO 6 

const btnUsuarios = document.getElementById("btn-fetch-usuarios");
const consolaUsuarios = document.getElementById("usuarios-consola");
const htmlUsuarios = document.getElementById("usuarios-html");

btnUsuarios.addEventListener("click", function () {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then(res => res.json())
    .then(data => {

      // CONSOLA
      consolaUsuarios.textContent = "USUARIOS CARGADOS (" + data.length + ")";

      // HTML
      htmlUsuarios.innerHTML = "";
      data.forEach(u => {
        const p = document.createElement("p");
        p.textContent = u.name;
        htmlUsuarios.appendChild(p);
      });
    });
});


// EJERCICIO 7 

const btnListaUsuarios = document.getElementById("btn-usuarios-lista");
const listaUsuarios = document.getElementById("lista-usuarios");

btnListaUsuarios.addEventListener("click", function () {
  fetch("https://jsonplaceholder.typicode.com/users")
    .then(res => res.json())
    .then(data => {

      listaUsuarios.innerHTML = "";

      data.forEach(u => {
        const li = document.createElement("li");
        li.textContent = u.name + " - " + u.email;
        listaUsuarios.appendChild(li);
      });
    });
});


// EJERCICIO 8 

const formPost = document.getElementById("form-nuevo-post");
const respuestaPost = document.getElementById("respuesta-post");

formPost.addEventListener("submit", function (e) {
  e.preventDefault();

  const nuevoPost = {
    title: document.getElementById("post-title").value,
    body: document.getElementById("post-body").value,
    userId: document.getElementById("post-userid").value
  };

  fetch("https://jsonplaceholder.typicode.com/posts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(nuevoPost)
  })
    .then(res => res.json())
    .then(data => {
      respuestaPost.textContent = JSON.stringify(data, null, 2);
      formPost.reset();
    });
});


// EJERCICIO 9
const salidaAsync = document.getElementById("salida-asincrona");

async function obtenerDatos(url) {
  try {
    const res = await fetch(url);
    const data = await res.json();
    salidaAsync.textContent = JSON.stringify(data, null, 2);
  } catch (error) {
    salidaAsync.textContent = "ERROR AL OBTENER DATOS";
  }
}

document.getElementById("btn-fetch-valido")
  .addEventListener("click", () => obtenerDatos("https://jsonplaceholder.typicode.com/posts/1"));

document.getElementById("btn-fetch-invalido")
  .addEventListener("click", () => obtenerDatos("https://url-invalida.com"));



// EJERCICIO 10

const formEnvio = document.getElementById("form-envio-usuario");
const resultadoEnvio = document.getElementById("resultado-envio");

formEnvio.addEventListener("submit", function (e) {
  e.preventDefault();

  const datos = {
    nombre: document.getElementById("nombre-usuario").value,
    email: document.getElementById("email-usuario").value
  };

  fetch("https://jsonplaceholder.typicode.com/users", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(datos)
  })
    .then(res => res.json())
    .then(() => {
      resultadoEnvio.textContent = "DATOS ENVIADOS CORRECTAMENTE";
      formEnvio.reset();
    });


});
