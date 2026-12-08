
const BASE_URL = "https://dummyjson.com/products";

let cachedTotal = null;

async function getTotalProducts() {
  if (cachedTotal !== null) {
    return cachedTotal;
  }

  const response = await fetch(`${BASE_URL}?limit=1`);

  if (!response.ok) {
    throw new Error("Unable to fetch products. Please try again.");
  }

  const data = await response.json();
  cachedTotal = data.total;

  return cachedTotal;
}

export async function getProducts({ limit = 12, skip = 0 } = {}) {
  const total = await getTotalProducts();

  if (skip >= total) {
    return { products: [], total, skip, limit: 0 };
  }

  const actualLimit = Math.min(limit, total - skip);
  const middle = Math.floor(total / 2);
  const start = (middle + skip) % total;

  const firstLimit = Math.min(actualLimit, total - start);

  const firstResponse = await fetch(
    `${BASE_URL}?limit=${firstLimit}&skip=${start}`
  );

  if (!firstResponse.ok) {
    throw new Error("Unable to fetch products. Please try again.");
  }

  const firstData = await firstResponse.json();
  let products = firstData.products;

  const remaining = actualLimit - products.length;

  if (remaining > 0) {
    const secondResponse = await fetch(
      `${BASE_URL}?limit=${remaining}&skip=0`
    );

    if (!secondResponse.ok) {
      throw new Error("Unable to fetch products. Please try again.");
    }

    const secondData = await secondResponse.json();
    products = [...products, ...secondData.products];
  }

  return {
    products,
    total,
    skip,
    limit: products.length,
  };
}
