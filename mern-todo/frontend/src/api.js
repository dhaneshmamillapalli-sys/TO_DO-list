const BASE_URL = '/api/tasks';

async function handleResponse(res) {
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || `Request failed with status ${res.status}`);
  }
  return data;
}

export const api = {
  getTasks: () => fetch(BASE_URL).then(handleResponse),

  createTask: (task) =>
    fetch(BASE_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(task),
    }).then(handleResponse),

  updateTask: (id, updates) =>
    fetch(`${BASE_URL}/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates),
    }).then(handleResponse),

  toggleTask: (id) =>
    fetch(`${BASE_URL}/${id}/toggle`, { method: 'PATCH' }).then(handleResponse),

  deleteTask: (id) =>
    fetch(`${BASE_URL}/${id}`, { method: 'DELETE' }).then(handleResponse),
};
