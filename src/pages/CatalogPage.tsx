import { useState, useMemo } from "react";
import { useLoaderData } from "react-router-dom";
import type { Catalog } from "../types";

export function CatalogPage() {
  // Get data from React Router loader
  const catalog = useLoaderData() as Catalog;

  // Initialize useState
  const [selectedCategory, setSelectedCategory] = useState("C1");
  const [selectedSubCategory, setSelectedSubCategory] = useState("S1");
  const [selectedBrand, setSelectedBrand] = useState("B1");

  // filter category
  const filteredCategories = useMemo(
    () => catalog.categories.filter((cat) => cat.id === selectedCategory),
    [selectedCategory, catalog.categories],
  );

  // filter sub-categories based on selected category
  const filteredSubCategories = useMemo(
    () => catalog.subCategories.filter((sub) => sub.categoryId === selectedCategory),
    [selectedCategory, catalog.subCategories],
  );

  // filter brands based on selected sub-category
  const filteredBrands = useMemo(
    () => catalog.brands.filter((brand) => brand.subCategoryId === selectedSubCategory),
    [selectedSubCategory, catalog.brands],
  );

  // filter products based on selected brand
  const filteredProducts = useMemo(
    () => catalog.products.filter((product) => product.brandId === selectedBrand),
    [selectedBrand, catalog.products],
  );

  return (
    
    <div className="p-8 font-sans">
        <h1 className="text-2xl font-bold mb-6">Product Catalog</h1>

        <section className="mb-6">
            <h2>Choose the Category:</h2>
            <div className="flex gap-2">
                 {catalog.categories.map((cat) =>(
                <button key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2 rounded transition-colors ${
                    selectedCategory === cat.id ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-800"
                }`}
                >{cat.name}</button>
            ))}
            </div>       
        </section>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t pt-6">

            {/* Categories */}
            <div className="bg-white p-4 rounded shadow">
                <h3 className="font-bold border-b mb-3">Sub-Category</h3>
                {filteredSubCategories.map((sub) => (
                    <div key={sub.id} 
                    className="py-1 text-blue-500 font-medium"
                    >{sub.name}</div>
                ))}
            </div>

            {/* Brand */}
            <div className="bg-white p-4 rounded shadow">
                <h3 className="font-bold border-b mb-3">Brands</h3>
                {filteredBrands.map((brand) => (
                    <div key={brand.id} 
                    className="py-1 text-green-600"
                    >{brand.name}</div>
                ))}
            </div>

            {/* Products */}
            <div className="bg-white p-4 rounded shadow">
                <h3 className="font-bold border-b mb-3">Product</h3>
                {filteredProducts.map((product) => (
                    <div key={product.id}
                    className="py-2 border-b last:border-0"
                    >
                        <div className="font-medium">{product.name}</div>
                        <div className="text-sm text-gray-500">Rp{product.price.toLocaleString()}</div>
                    </div>
                ))}
            </div>

        </div>














    </div>
    
  );
}
