import axios from 'axios';

const API_URL = 'https://localhost:7130/Jovens';

export async function listarMembros() {
  const response = await axios.get(API_URL);
  return response.data;
}

export async function buscarPorNome(nome: string) {
  const response = await axios.get(`${API_URL}/${encodeURIComponent(nome)}`);
  return response.data;
}

export async function criarMembro(membro: any) {
  const response = await axios.post(API_URL, membro);
  return response.data;
}

export async function deletarMembro(id: number) {
  const response = await axios.delete(`${API_URL}/${id}`);
  return response.data;
}

export async function atualizarMembro(membro: any) {
  // Supondo que o objeto membro tem um campo id para identificar o registro
  if (!membro.id) throw new Error('ID do membro é obrigatório para atualizar');
  const response = await axios.put(`${API_URL}`, membro);
  return response.data;
}
