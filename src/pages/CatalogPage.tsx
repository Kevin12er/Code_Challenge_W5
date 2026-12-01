import { useMemo } from "react";
import { useLoaderData, useSearchParams } from "react-router-dom";
import type { Catalog } from "../types";

export function CatalogPage() {
  const catalog = useLoaderData() as Catalog;
  const [searchParams, setSearchParams] = useSearchParams();

  // URL-based state management
  const selectedCategory = searchParams.get("category") || "";
  const selectedSubCategory = searchParams.get("subcategory") || "";
  const selectedBrand = searchParams.get("brand") || "";

  // Logic to populate cascading dropdowns
  const availableSubCategories = useMemo(() => {
    if (!selectedCategory) return [];
    return catalog.subCategories.filter((sub) => sub.categoryId === selectedCategory);
  }, [selectedCategory, catalog.subCategories]);

  const availableBrands = useMemo(() => {
    if (!selectedSubCategory) return [];
    return catalog.brands.filter((brand) => brand.subCategoryId === selectedSubCategory);
  }, [selectedSubCategory, catalog.brands]);

  // Filter products based on active URL params
  const filteredProducts = useMemo(() => {
    return catalog.products.filter((product) => {
      const brand = catalog.brands.find((b) => b.id === product.brandId);
      if (!brand) return false;
      const subCategory = catalog.subCategories.find((s) => s.id === brand.subCategoryId);
      if (!subCategory) return false;

      if (selectedBrand && product.brandId !== selectedBrand) return false;
      if (selectedSubCategory && brand.subCategoryId !== selectedSubCategory) return false;
      if (selectedCategory && subCategory.categoryId !== selectedCategory) return false;
      return true;
    });
  }, [selectedCategory, selectedSubCategory, selectedBrand, catalog]);

  const handleCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    const newParams = new URLSearchParams();
    if (val) newParams.set("category", val);
    setSearchParams(newParams);
  };

  const handleSubCategoryChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    const newParams = new URLSearchParams(searchParams);
    if (val) {
      newParams.set("subcategory", val);
    } else {
      newParams.delete("subcategory");
    }
    newParams.delete("brand");
    setSearchParams(newParams);
  };

  const handleBrandChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const val = e.target.value;
    const newParams = new URLSearchParams(searchParams);
    if (val) {
      newParams.set("brand", val);
    } else {
      newParams.delete("brand");
    }
    setSearchParams(newParams);
  };

  const handleReset = () => setSearchParams({});

  return (
    <div className="p-8 font-sans max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Product Catalog</h1>

      {/* Breadcrumb */}
      <nav className="product-breadcrumb mb-6 text-sm text-gray-600" aria-label="breadcrumb">
        <ol className="flex items-center space-x-2">
          <li>Home</li>
          {selectedCategory && <li>/ {catalog.categories.find(c => c.id === selectedCategory)?.name}</li>}
          {selectedSubCategory && <li>/ {catalog.subCategories.find(s => s.id === selectedSubCategory)?.name}</li>}
          {selectedBrand && <li>/ {catalog.brands.find(b => b.id === selectedBrand)?.name}</li>}
        </ol>
      </nav>

      {/* Filters Section */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 bg-gray-50 p-4 rounded-lg border">
        <div>
          <label className="block text-sm font-semibold mb-1">Main Category</label>
          <select name="category" value={selectedCategory} onChange={handleCategoryChange} className="w-full p-2 border rounded bg-white">
            <option value="">Select Category...</option>
            {catalog.categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">Sub-Category</label>
          <select name="subcategory" value={selectedSubCategory} onChange={handleSubCategoryChange} disabled={!selectedCategory} className="w-full p-2 border rounded bg-white disabled:bg-gray-200">
            <option value="">Select Sub-Category...</option>
            {availableSubCategories.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
          </select>
        </div>
        <div>
          <label className="block text-sm font-semibold mb-1">Brand</label>
          <select name="brand" value={selectedBrand} onChange={handleBrandChange} disabled={!selectedSubCategory} className="w-full p-2 border rounded bg-white disabled:bg-gray-200">
            <option value="">Select Brand...</option>
            {availableBrands.map(b => <option key={b.id} value={b.id}>{b.name}</option>)}
          </select>
        </div>
      </div>

      <button onClick={handleReset} className="mb-8 px-4 py-2 bg-red-500 text-white rounded">Reset Filter</button>

      {/* Main Content Area */}
      <section className="bg-white p-6 rounded-lg shadow border">
        <h2 className="text-xl font-bold border-b pb-3 mb-4">Products ({filteredProducts.length})</h2>
        {filteredProducts.map(p => (
            <div key={p.id} className="p-3 border-b">{p.name} - Rp {p.price.toLocaleString()}</div>
        ))}
      </section>
    </div>
  );
}
