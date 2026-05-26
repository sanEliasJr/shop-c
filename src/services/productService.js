export const productService = {
    getProducts: async () => {
        return fetch("https://fakestoreapi.com/products")
            .then((res) => res.json())
            .catch((err) => {
                console.error("Error fetching products:", err);
                return [];
            });
    }
}

