import type { Brand, Category, SubCategory } from "../../types"

interface CatalogFiltersProps {
    categories: Category[];
    subCategories: SubCategory[];
    brands: Brand[];
    selectedCategory: string;
    selectedSubCategory: string;
    selectedBrand: string;
    onCategoryChange: (value: string) => void;
    onSubCategoryChange: (value: string) => void;
    onBrandChange: (value: string) => void;
    onReset: () => void;
}

export function CatalogFilters({
    categories,
    subCategories,
    brands,
    selectedCategory,
    selectedSubCategory,
    selectedBrand,
    onCategoryChange,
    onSubCategoryChange,
    onBrandChange,
    onReset,
}: CatalogFiltersProps) {
    return (
        <>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-2">
        {/* Main Category */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 bg-gray-50 p-4 rounded-lg border">
                <div>
                    <label className="block text-sm font-semibold mb-1">Main Category</label>
                </div>
                <select 
                    value={selectedCategory}
                    onChange={(e) => onCategoryChange(e.target.value)}
                    className="w-full p-2 border rounded bg-white"
                >
                    <option value="">Select Category...</option>
                    {categories.map((category) => (
                        <option key={category.id} value={category.id}>{category.name}</option>
                    ))}
                </select>
            </div>

        {/* Sub Category */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 bg-gray-100 p-4 rounded-lg border">
                <div>
                    <label className="block text-sm font-semibold mb-1">Sub-Category</label>
                </div>
                <select
                    value={selectedSubCategory}
                    onChange={(e) => onSubCategoryChange(e.target.value)}
                    className="w-full p-2 border rounded bg-gray-400"
                    disabled={!selectedCategory}
                >
                    <option value="">Select Sub-Category</option>
                    {subCategories.map((subCat) => (
                        <option key={subCat.id} value={subCat.id}>{subCat.name}</option>
                    ))}
                </select>
            </div>

        {/* Brand */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 bg-gray-200 p-4 rounded-lg border">
                <div>
                    <label className="block text-sm font-semibold mb-1">Brands</label>
                </div>
                <select 
                    value={selectedBrand}
                    onChange={(e) => onBrandChange(e.target.value)}
                    className="w-full p-2 border rounded bg-gray-400"
                    disabled={!selectedSubCategory}
                >
                    <option value="">Select Brand</option>
                    {brands.map((brand) => (
                        <option key={brand.id} value={brand.id}>{brand.name}</option>
                    ))}
                </select>
            </div>

            <button type="button" onClick={onReset} className="mb-8 px-4 py-2 bg-red-400 text-white rounded-xl w-30 cursor-pointer hover:bg-red-600">
                    Reset Filter
            </button>

        </div>
        </>
    )
}