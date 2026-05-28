const API_URL = "http://localhost:3001/users";

export async function getUsers() {
  const response = await fetch(API_URL);
  return response.json();
}

export async function createUser(user) {
  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(user)
  });
  return response.json();
}
