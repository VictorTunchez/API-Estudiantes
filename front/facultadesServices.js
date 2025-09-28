const API_URL_FACULTADES = "http://localhost:8080/api/facultades";

const FacultadService = {
  listar: async () => {
    const res = await fetch(API_URL_FACULTADES);
    return res.json();
  },

  buscarPorId: async (id) => {
    const res = await fetch(`${API_URL_FACULTADES}/${id}`);
    return res.json();
  },

  guardar: async (facultad) => {
    const method = facultad.idFacultad ? "PUT" : "POST";
    await fetch(API_URL_FACULTADES, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(facultad)
    });
  },

  eliminar: async (id) => {
    await fetch(`${API_URL_FACULTADES}/${id}`, { method: "DELETE" });
  }
};
