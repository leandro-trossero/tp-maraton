
const API_URL = 'http://localhost:3000';

const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.json();
    throw new Error(error.error || 'Error en la solicitud');
  }
  if (response.status === 204) {
    return null;
  }
  return response.json();
};

export const ciudadesAPI = {
  getAll: () => fetch(`${API_URL}/ciudades`).then(handleResponse),
  
  create: (ciudad) => 
    fetch(`${API_URL}/ciudades`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(ciudad)
    }).then(handleResponse),
  
  update: (id, ciudad) => 
    fetch(`${API_URL}/ciudades/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(ciudad)
    }).then(handleResponse),
  
  delete: (id) => 
    fetch(`${API_URL}/ciudades/${id}`, {
      method: 'DELETE'
    }).then(handleResponse)
};

export const atletasAPI = {
  getAll: () => fetch(`${API_URL}/atletas`).then(handleResponse),
  
  create: (atleta) => 
    fetch(`${API_URL}/atletas`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(atleta)
    }).then(handleResponse),
  
  update: (id, atleta) => 
    fetch(`${API_URL}/atletas/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(atleta)
    }).then(handleResponse),
  
  delete: (id) => 
    fetch(`${API_URL}/atletas/${id}`, {
      method: 'DELETE'
    }).then(handleResponse)
};