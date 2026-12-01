import type { Product } from "../../types";
interface ProductListProps {
    products: Product[],
}

export function ProductList({ products }: ProductListProps) {
    return (
        <section>
            <h2>
                Products ({products.length})
            </h2>

            {products.map((product) => (
                <div key={product.id} className="p-3 border-b">
                    {product.name} - Rp {product.price.toLocaleString("id-ID")}
                </div>
            ))}
        </section>
    )
}