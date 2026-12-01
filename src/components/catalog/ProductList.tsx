import type { Product } from "../../types";
interface ProductListProps {
    products: Product[],
}

export function ProductList({ products }: ProductListProps) {
    return (
        <section>
            <h2 className="font-bold text-sm md:text-xl">
                Products ({products.length})
            </h2>


            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {products.map((product) => (
                <div key={product.id} className="p-3 border">
                    {product.name} - Rp {product.price.toLocaleString("id-ID")}
                </div>
            ))}
            </div>
        </section>
    )
}