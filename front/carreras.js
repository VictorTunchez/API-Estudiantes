document.addEventListener("DOMContentLoaded", cargarCarreras);

const form = document.getElementById("form-carrera");
const tabla = document.getElementById("tabla-carreras");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const carrera = obtenerDatosFormulario();
  await CarreraService.guardar(carrera);
  form.reset();
  cargarCarreras();
});

async function cargarCarreras() {
  const carreras = await CarreraService.listar();
  tabla.innerHTML = "";

  carreras.forEach(c => {
    tabla.innerHTML += `
      <tr>
        <td>${c.idCarrera}</td>
        <td>${c.nombreCarrera}</td>
        <td>
          <button onclick="editar(${c.idCarrera})">Editar</button>
          <button onclick="eliminar(${c.idCarrera})">Eliminar</button>
        </td>
      </tr>
    `;
  });
}

async function editar(id) {
  const c = await CarreraService.buscarPorId(id);
  document.getElementById("idCarrera").value = c.idCarrera;
  document.getElementById("nombreCarrera").value = c.nombreCarrera;
}

async function eliminar(id) {
  if (confirm("¿Deseas eliminar esta carrera?")) {
    await CarreraService.eliminar(id);
    cargarCarreras();
  }
}

function obtenerDatosFormulario() {
  const id = document.getElementById("idCarrera").value;
  const carrera = {
    nombreCarrera: document.getElementById("nombreCarrera").value
  };
  if (id) carrera.idCarrera = parseInt(id); // solo para edición
  return carrera;
}
