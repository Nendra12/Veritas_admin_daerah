// src/utils/api.js
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8989';
const API_KEY = import.meta.env.VITE_API_KEY;
const LEMBAGA_ID = import.meta.env.VITE_LEMBAGA_ID || 'PNJBJN';

// Base API path
const BASE_PATH = `/api/v1/${LEMBAGA_ID}`;

/**
 * Get headers with API key and optional JWT token
 */
const getHeaders = (includeAuth = false) => {
  const headers = {
    'Content-Type': 'application/json',
    'x-api-key': API_KEY,
  };

  if (includeAuth) {
    const token = localStorage.getItem('token');
    if (token) {
      headers['Authorization'] = `Bearer ${token}`;
    }
  }

  return headers;
};

/**
 * Generic fetch wrapper
 */
const fetchAPI = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${BASE_PATH}${endpoint}`;
  
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        ...getHeaders(options.auth),
        ...options.headers,
      },
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'API request failed');
    }

    return data;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// ==================== AUTH ENDPOINTS ====================

export const authAPI = {
  /**
   * Login admin
   * @param {string} email 
   * @param {string} password 
   * @returns {Promise<{error: boolean, message: string, data: {token: string}}>}
   */
  login: async (email, password) => {
    return fetchAPI('/admin/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
  },
};

// ==================== ADMIN ENDPOINTS ====================

export const adminAPI = {
  /**
   * Get all admins with pagination
   * @param {object} params - {page, limit, search}
   */
  getAll: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return fetchAPI(`/admin?${queryString}`, { auth: true });
  },

  /**
   * Get admin by ID
   * @param {string} id 
   */
  getById: async (id) => {
    return fetchAPI(`/admin/${id}`, { auth: true });
  },

  /**
   * Create new admin
   * @param {object} adminData - {email, password, nama_lengkap, role}
   */
  create: async (adminData) => {
    return fetchAPI('/admin', {
      method: 'POST',
      auth: true,
      body: JSON.stringify(adminData),
    });
  },

  /**
   * Update admin
   * @param {string} id 
   * @param {object} adminData 
   */
  update: async (id, adminData) => {
    return fetchAPI(`/admin/${id}`, {
      method: 'PUT',
      auth: true,
      body: JSON.stringify(adminData),
    });
  },

  /**
   * Delete admin
   * @param {string} id 
   */
  delete: async (id) => {
    return fetchAPI(`/admin/${id}`, {
      method: 'DELETE',
      auth: true,
    });
  },
};

// ==================== PUTUSAN ENDPOINTS ====================

export const putusanAPI = {
  /**
   * Get all putusan with pagination and filters
   * @param {object} params - {page, limit, search, start_date, end_date}
   */
  getAll: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return fetchAPI(`/putusan?${queryString}`, { auth: true });
  },

  /**
   * Get putusan by ID with full details
   * @param {string} id 
   */
  getById: async (id) => {
    return fetchAPI(`/putusan/${id}`, { auth: true });
  },

  /**
   * Create new putusan
   * @param {object} putusanData 
   */
  create: async (putusanData) => {
    return fetchAPI('/putusan', {
      method: 'POST',
      auth: true,
      body: JSON.stringify(putusanData),
    });
  },

  /**
   * Update putusan
   * @param {string} id 
   * @param {object} putusanData 
   */
  update: async (id, putusanData) => {
    return fetchAPI(`/putusan/${id}`, {
      method: 'PUT',
      auth: true,
      body: JSON.stringify(putusanData),
    });
  },

  /**
   * Delete putusan
   * @param {string} id 
   */
  delete: async (id) => {
    return fetchAPI(`/putusan/${id}`, {
      method: 'DELETE',
      auth: true,
    });
  },
};

// ==================== TERDAKWA ENDPOINTS ====================

export const terdakwaAPI = {
  getAll: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return fetchAPI(`/terdakwa?${queryString}`, { auth: true });
  },

  getById: async (id) => {
    return fetchAPI(`/terdakwa/${id}`, { auth: true });
  },

  create: async (terdakwaData) => {
    return fetchAPI('/terdakwa', {
      method: 'POST',
      auth: true,
      body: JSON.stringify(terdakwaData),
    });
  },

  update: async (id, terdakwaData) => {
    return fetchAPI(`/terdakwa/${id}`, {
      method: 'PUT',
      auth: true,
      body: JSON.stringify(terdakwaData),
    });
  },

  delete: async (id) => {
    return fetchAPI(`/terdakwa/${id}`, {
      method: 'DELETE',
      auth: true,
    });
  },
};

// ==================== HAKIM ENDPOINTS ====================

export const hakimAPI = {
  getAll: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return fetchAPI(`/hakim?${queryString}`, { auth: true });
  },

  getById: async (id) => {
    return fetchAPI(`/hakim/${id}`, { auth: true });
  },

  create: async (hakimData) => {
    return fetchAPI('/hakim', {
      method: 'POST',
      auth: true,
      body: JSON.stringify(hakimData),
    });
  },

  update: async (id, hakimData) => {
    return fetchAPI(`/hakim/${id}`, {
      method: 'PUT',
      auth: true,
      body: JSON.stringify(hakimData),
    });
  },

  delete: async (id) => {
    return fetchAPI(`/hakim/${id}`, {
      method: 'DELETE',
      auth: true,
    });
  },
};

// ==================== PANITERA ENDPOINTS ====================

export const paniteraAPI = {
  getAll: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return fetchAPI(`/panitera?${queryString}`, { auth: true });
  },

  getById: async (id) => {
    return fetchAPI(`/panitera/${id}`, { auth: true });
  },

  create: async (paniteraData) => {
    return fetchAPI('/panitera', {
      method: 'POST',
      auth: true,
      body: JSON.stringify(paniteraData),
    });
  },

  update: async (id, paniteraData) => {
    return fetchAPI(`/panitera/${id}`, {
      method: 'PUT',
      auth: true,
      body: JSON.stringify(paniteraData),
    });
  },

  delete: async (id) => {
    return fetchAPI(`/panitera/${id}`, {
      method: 'DELETE',
      auth: true,
    });
  },
};

// ==================== PENUNTUT UMUM ENDPOINTS ====================

export const penuntutUmumAPI = {
  getAll: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return fetchAPI(`/penuntut-umum?${queryString}`, { auth: true });
  },

  getById: async (id) => {
    return fetchAPI(`/penuntut-umum/${id}`, { auth: true });
  },

  create: async (penuntutData) => {
    return fetchAPI('/penuntut-umum', {
      method: 'POST',
      auth: true,
      body: JSON.stringify(penuntutData),
    });
  },

  update: async (id, penuntutData) => {
    return fetchAPI(`/penuntut-umum/${id}`, {
      method: 'PUT',
      auth: true,
      body: JSON.stringify(penuntutData),
    });
  },

  delete: async (id) => {
    return fetchAPI(`/penuntut-umum/${id}`, {
      method: 'DELETE',
      auth: true,
    });
  },
};

// ==================== KATA KUNCI ENDPOINTS ====================

export const kataKunciAPI = {
  getAll: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return fetchAPI(`/kata-kunci?${queryString}`, { auth: true });
  },

  getById: async (id) => {
    return fetchAPI(`/kata-kunci/${id}`, { auth: true });
  },

  create: async (kataKunciData) => {
    return fetchAPI('/kata-kunci', {
      method: 'POST',
      auth: true,
      body: JSON.stringify(kataKunciData),
    });
  },

  update: async (id, kataKunciData) => {
    return fetchAPI(`/kata-kunci/${id}`, {
      method: 'PUT',
      auth: true,
      body: JSON.stringify(kataKunciData),
    });
  },

  delete: async (id) => {
    return fetchAPI(`/kata-kunci/${id}`, {
      method: 'DELETE',
      auth: true,
    });
  },
};

export default {
  auth: authAPI,
  admin: adminAPI,
  putusan: putusanAPI,
  terdakwa: terdakwaAPI,
  hakim: hakimAPI,
  panitera: paniteraAPI,
  penuntutUmum: penuntutUmumAPI,
  kataKunci: kataKunciAPI,
};
