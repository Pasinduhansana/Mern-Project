import axios from 'axios';

// base url.
const API_BASE_URL = 'http://localhost:5001/api/landscape';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

/**
 * Fetches a single landscape project by its ID.
 * @param {string} id - The ID of the landscape project.
 */
export const getLandscapeById = async (id) => {
  try {
    const response = await apiClient.get(`/${id}`);
    return response.data;
  } catch (error) {
    console.error(`Error fetching landscape with id ${id}:`, error);
    throw error;
  }
};