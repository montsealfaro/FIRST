export function adaptProduct(apiProduct) {
  return {
    id: apiProduct.id,
    title: apiProduct.title,
    price: apiProduct.price,
    image: apiProduct.image,
    category: apiProduct.category,
  };
}
