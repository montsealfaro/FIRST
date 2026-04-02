export async function fetchProducts() {
  const res = await fetch("https://fakestoreapi.com/products");

  if (!res.ok) {
    throw new Error("Error al cargar productos");
  }

  const data = await res.json();

  // Normalizamos datos (CLAVE para escalar)
  return data.map((p) => ({
    id: p.id,
    name: p.title,
    price: p.price,
    image: p.image,
    description: p.description,
  }));
}
