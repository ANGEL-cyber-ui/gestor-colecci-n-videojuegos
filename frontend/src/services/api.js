const API_URL = 'http://localhost:4000/api';

const request = async (path, options = {}, token) => {
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_URL}${path}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => null);

  if (!response.ok) {
    const error = data?.mensaje || 'Error en la petición';
    throw new Error(error);
  }

  return data;
};

export default {
  login: (body) => request('/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  registro: (body) => request('/auth/registro', { method: 'POST', body: JSON.stringify(body) }),
  obtenerVideojuegos: (token) => request('/videojuegos', { method: 'GET' }, token),
  crearVideojuego: (body, token) => request('/videojuegos', { method: 'POST', body: JSON.stringify(body) }, token),
  actualizarVideojuego: (id, body, token) => request(`/videojuegos/${id}`, { method: 'PUT', body: JSON.stringify(body) }, token),
  borrarVideojuego: (id, token) => request(`/videojuegos/${id}`, { method: 'DELETE' }, token),
};
