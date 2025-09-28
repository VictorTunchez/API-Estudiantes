const form = document.getElementById("form-estudiante");
const tabla = document.getElementById("tabla-estudiantes");

document.addEventListener("DOMContentLoaded", async () => {
  await cargarOpcionesCarrera();
  await cargarOpcionesFacultad();
  await cargarEstudiantes();
});


form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const estudiante = obtenerDatosFormulario();
  await EstudianteService.guardar(estudiante);
  form.reset();
  cargarEstudiantes();
});


async function cargarEstudiantes() {
  const estudiantes = await EstudianteService.listar();
  tabla.innerHTML = "";

  estudiantes.forEach(est => {
    tabla.innerHTML += `
      <tr>
        <td>${est.idEstudiante}</td>
        <td>${est.carne}</td>
        <td>${est.nombre}</td>
        <td>${est.apellido}</td>
        <td>${est.correo}</td>
        <td>${est.carrera ? est.carrera.nombreCarrera : ""}</td>
        <td>${est.facultad ? est.facultad.nombreFacultad : ""}</td>
        <td>
          <button class="edit" onclick="editar(${est.idEstudiante})">Editar</button>
          <button class="delete" onclick="eliminar(${est.idEstudiante})">Eliminar</button>
        </td>
      </tr>
    `;
  });
}


async function cargarOpcionesCarrera() {
  const carreras = await fetch("http://localhost:8080/api/carreras").then(res => res.json());
  const select = document.getElementById("idCarrera");
  select.innerHTML = '<option value="">Seleccione una carrera</option>';
  carreras.forEach(c => {
    const option = document.createElement("option");
    option.value = c.idCarrera;
    option.textContent = c.nombreCarrera;
    select.appendChild(option);
  });
}


async function cargarOpcionesFacultad() {
  const facultades = await fetch("http://localhost:8080/api/facultades").then(res => res.json());
  const select = document.getElementById("idFacultad");
  select.innerHTML = '<option value="">Seleccione una facultad</option>';
  facultades.forEach(f => {
    const option = document.createElement("option");
    option.value = f.idFacultad;
    option.textContent = f.nombreFacultad;
    select.appendChild(option);
  });
}


async function editar(id) {
  const est = await EstudianteService.buscarPorId(id);
  document.getElementById("idEstudiante").value = est.idEstudiante;
  document.getElementById("carne").value = est.carne;
  document.getElementById("nombre").value = est.nombre;
  document.getElementById("apellido").value = est.apellido;
  document.getElementById("correo").value = est.correo;
  document.getElementById("idCarrera").value = est.carrera?.idCarrera || "";
  document.getElementById("idFacultad").value = est.facultad?.idFacultad || "";
}


async function eliminar(id) {
  if (confirm("¿Deseas eliminar este estudiante?")) {
    await EstudianteService.eliminar(id);
    cargarEstudiantes();
  }
}


function obtenerDatosFormulario() {
  const id = document.getElementById("idEstudiante").value;
  const estudiante = {
    carne: parseInt(document.getElementById("carne").value),
    nombre: document.getElementById("nombre").value,
    apellido: document.getElementById("apellido").value,
    correo: document.getElementById("correo").value,
    carrera: { idCarrera: parseInt(document.getElementById("idCarrera").value) },
    facultad: { idFacultad: parseInt(document.getElementById("idFacultad").value) }
  };
  if (id) estudiante.idEstudiante = parseInt(id);
  return estudiante;
}
