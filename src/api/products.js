
const BASE_URL = "https://dummyjson.com/products";

export async function getProducts({ limit = 12, skip = 0 } = {}) {
  const response = await fetch(
    `${BASE_URL}?limit=${limit}&skip=${skip}`
  );

  if (!response.ok) {
    throw new Error("Unable to fetch products. Please try again.");
  }

  return response.json();
}
