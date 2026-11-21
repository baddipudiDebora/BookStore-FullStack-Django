import { getJson, postJson, updateJson, deleteRequest } from './ApiHelpers';

export const VaultObjectApi = {
  books: {
    list: (params = {}) => getJson('/api/v1/books/', params),
    get: (id) => getJson(`/api/v1/books/${id}/`),
    create: (body) => postJson('/api/v1/books/', body, { failOnStatusCode: false }),
  },
  categories: {
    list: () => getJson('/api/v1/categories/'),
  },
  bag: {
    get: () => getJson('/api/v1/bag/'),
  },
  auth: {
    register: (body) => postJson('/api/v1/auth/register/', body, { failOnStatusCode: false }),
    login: (body) => postJson('/api/v1/auth/login/', body, { failOnStatusCode: false }),
    logout: () => postJson('/api/v1/auth/logout/', {}, { failOnStatusCode: false }),
  },
  checkout: {
    get: () => getJson('/api/v1/checkout/'),
  },
};

export { updateJson, deleteRequest };
