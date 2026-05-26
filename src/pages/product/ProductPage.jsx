import { useEffect, useState } from "react";
import { Header } from "../../components/header/Header";
import { Sidebar } from "../../components/sidebar/Sidebar";
import { CardProduct } from "../../components/card-product/CardProduct";
import { productService } from "../../services/productService";

export const ProductPage = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let isMounted = true;

        const loadProducts = async () => {
            const response = await productService.getProducts();
            if (isMounted) {
                setProducts(response);
                setLoading(false);
            }
        };

        loadProducts();

        return () => {
            isMounted = false;
        };
    }, [])

    return (
    <>
        <Header />
        <Sidebar />
        <main className="main-content">
            {loading ? (
                <p>Carregando produtos...</p>
            ) : (
                <>
                    {products.map(product => (
                        <CardProduct key={product.id} product={product} />
                    ))}
                </>
            )}
        </main>
    </>
    )
}