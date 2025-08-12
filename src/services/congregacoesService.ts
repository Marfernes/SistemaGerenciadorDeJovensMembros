import axios from 'axios';

export async function listarCongregacoes() {
  const response = await axios.get('https://localhost:7130/Congregacoes');
  return response.data;
}
