const API_URL = "http://localhost:8080/api/estudiantes";

const EstudianteService = {
  listar: async () => {
    const res = await fetch(API_URL);
    return res.json();
  },

  buscarPorId: async (id) => {
    const res = await fetch(`${API_URL}/${id}`);
    return res.json();
  },

  guardar: async (estudiante) => {
    const method = estudiante.idEstudiante ? "PUT" : "POST";
    await fetch(API_URL, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(estudiante)
    });
  },

  eliminar: async (id) => {
    await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  }
};
