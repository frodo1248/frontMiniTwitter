// Configuración de la API
const API_BASE_URL = 'http://localhost:8080'; // URL del backend

// Función auxiliar para manejar respuestas
const handleResponse = async (response) => {
  if (!response.ok) {
    const errorText = await response.text();
    console.error(`Error ${response.status}:`, errorText);
    throw new Error(errorText || `Error ${response.status} en la petición`);
  }
  // Algunas respuestas pueden ser texto plano o vacías (POST retorna 201 sin body)
  const contentType = response.headers.get('content-type');
  if (contentType && contentType.includes('application/json')) {
    return response.json();
  }
  return null; // Para respuestas 201 sin body
};

// Obtener todos los tweets (GET /tweets)
export const getAllTweets = async () => {
  const response = await fetch(`${API_BASE_URL}/tweets`);
  return handleResponse(response);
};

// Obtener tweets de un usuario específico (GET /tweets/usuario/{userName})
export const getUserTweets = async (userName) => {
  const response = await fetch(`${API_BASE_URL}/tweets/usuario/${userName}`);
  return handleResponse(response);
};

// Crear un nuevo tweet (POST /tweets)
export const createTweet = async (userName, texto) => {
  const response = await fetch(`${API_BASE_URL}/tweets`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ userName, texto }),
  });
  return handleResponse(response);
};

// Obtener todos los usuarios (GET /usuarios)
export const getAllUsers = async () => {
  const response = await fetch(`${API_BASE_URL}/usuarios`);
  return handleResponse(response);
};

// Registrar un nuevo usuario (POST /usuarios)
export const registerUser = async (userName, clave) => {
  const response = await fetch(`${API_BASE_URL}/usuarios`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ userName, clave }),
  });
  return handleResponse(response);
};

// Hacer un retweet (POST /tweets/retweet)
export const createRetweet = async (userName, tweetOriginalId) => {
  const response = await fetch(`${API_BASE_URL}/tweets/retweet`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ userName, tweetOriginalId }),
  });
  return handleResponse(response);
};
