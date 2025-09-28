const API_URL_CARRERAS = "http://localhost:8080/api/carreras";

const CarreraService = {
  listar: async () => {
    const res = await fetch(API_URL_CARRERAS);
    return res.json();
  },

  buscarPorId: async (id) => {
    const res = await fetch(`${API_URL_CARRERAS}/${id}`);
    return res.json();
  },

  guardar: async (carrera) => {
    const method = carrera.idCarrera ? "PUT" : "POST";
    await fetch(API_URL_CARRERAS, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(carrera)
    });
  },

  eliminar: async (id) => {
    await fetch(`${API_URL_CARRERAS}/${id}`, { method: "DELETE" });
  }
};
