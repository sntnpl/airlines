const API_URL = "http://localhost:5000/api";

export async function getCliente(id) {
  const res = await fetch(`${API_URL}/clientes/${id}`);
  if (!res.ok) throw new Error("Erro ao buscar cliente");
  return res.json();
}
