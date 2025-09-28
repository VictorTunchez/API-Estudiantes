document.addEventListener("DOMContentLoaded", cargarFacultades);

const form = document.getElementById("form-facultad");
const tabla = document.getElementById("tabla-facultades");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const facultad = obtenerDatosFormulario();
  await FacultadService.guardar(facultad);
  form.reset();
  cargarFacultades();
});

async function cargarFacultades() {
  const facultades = await FacultadService.listar();
  tabla.innerHTML = "";

  facultades.forEach(f => {
    tabla.innerHTML += `
      <tr>
        <td>${f.idFacultad}</td>
        <td>${f.nombreFacultad}</td>
        <td>
          <button onclick="editar(${f.idFacultad})">Editar</button>
          <button onclick="eliminar(${f.idFacultad})">Eliminar</button>
        </td>
      </tr>
    `;
  });
}

async function editar(id) {
  const f = await FacultadService.buscarPorId(id);
  document.getElementById("idFacultad").value = f.idFacultad;
  document.getElementById("nombreFacultad").value = f.nombreFacultad;
}

async function eliminar(id) {
  if (confirm("¿Deseas eliminar esta facultad?")) {
    await FacultadService.eliminar(id);
    cargarFacultades();
  }
}

function obtenerDatosFormulario() {
  const id = document.getElementById("idFacultad").value;
  const facultad = {
    nombreFacultad: document.getElementById("nombreFacultad").value
  };
  if (id) facultad.idFacultad = parseInt(id); // solo para edición
  return facultad;
}
