
import { useState, useMemo } from "react";
import { useLoaderData } from "react-router-dom";
import type { Catalog } from "../types";

export function CatalogPage() {
  const catalog = useLoaderData() as Catalog;


  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedSubCategory, setSelectedSubCategory] = useState<string | null>(null);
  const [selectedBrand, setSelectedBrand] = useState<string | null>(null);

  const filteredSubCategories = useMemo(() => {
    if (!selectedCategory) return catalog.subCategories;
    return catalog.subCategories.filter((sub) => sub.categoryId === selectedCategory);
  }, [selectedCategory, catalog.subCategories]);

  const filteredBrands = useMemo(() => {
    if (!selectedSubCategory) {
      if (!selectedCategory) return catalog.brands;
      const validSubCatIds = filteredSubCategories.map((s) => s.id);
      return catalog.brands.filter((b) => validSubCatIds.includes(b.subCategoryId));
    }
    return catalog.brands.filter((brand) => brand.subCategoryId === selectedSubCategory);
  }, [selectedSubCategory, selectedCategory, filteredSubCategories, catalog.brands]);

  const filteredProducts = useMemo(() => {
    if (!selectedBrand) {
      const validBrandIds = filteredBrands.map((b) => b.id);
      return catalog.products.filter((p) => validBrandIds.includes(p.brandId));
    }
    return catalog.products.filter((product) => product.brandId === selectedBrand);
  }, [selectedBrand, filteredBrands, catalog.products]);

  return (
    <div className="p-8 font-sans max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6">Product Catalog</h1>

      {/* Bagian Dropdown */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8 bg-gray-50 p-4 rounded-lg border">
        
        {/* Dropdown Kategori */}
        <div>
          <label className="block text-sm font-semibold mb-1">Category:</label>
          <select
            value={selectedCategory || ""}
            onChange={(e) => {
              setSelectedCategory(e.target.value || null);
              setSelectedSubCategory(null); 
              setSelectedBrand(null);
            }}
            className="w-full p-2 border rounded bg-white"
          >
            <option value="">All Categories</option>
            {catalog.categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
        </div>

        {/* Dropdown Sub-Kategori */}
        <div>
          <label className="block text-sm font-semibold mb-1">Sub-Category:</label>
          <select
            value={selectedSubCategory || ""}
            onChange={(e) => {
              setSelectedSubCategory(e.target.value || null);
              setSelectedBrand(null);
            }}
            className="w-full p-2 border rounded bg-white"
          >
            <option value="">All Sub-Categories</option>
            {filteredSubCategories.map((sub) => (
              <option key={sub.id} value={sub.id}>
                {sub.name}
              </option>
            ))}
          </select>
        </div>

        {/* Dropdown Brand */}
        <div>
          <label className="block text-sm font-semibold mb-1">Brand:</label>
          <select
            value={selectedBrand || ""}
            onChange={(e) => setSelectedBrand(e.target.value || null)}
            className="w-full p-2 border rounded bg-white"
          >
            <option value="">All Brands</option>
            {filteredBrands.map((brand) => (
              <option key={brand.id} value={brand.id}>
                {brand.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Bagian List Produk */}
      <div className="bg-white p-6 rounded-lg shadow border">
        <h2 className="text-lg font-bold border-b pb-3 mb-4">
          Products ({filteredProducts.length})
        </h2>
        {filteredProducts.length === 0 ? (
          <p className="text-gray-500 italic">No products found for this filter.</p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {filteredProducts.map((product) => (
              <div key={product.id} className="p-3 border rounded hover:shadow-sm transition">
                <div className="font-medium text-gray-900">{product.name}</div>
                <div className="text-sm font-semibold text-blue-600 mt-1">
                  Rp {product.price.toLocaleString()}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
