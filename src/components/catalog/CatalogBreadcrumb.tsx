import type { Catalog } from "../../types";

interface CatalogBreadcrumbProps {
    catalog: Catalog;
    selectedCategory: string;
    selectedSubCategory: string;
    selectedBrand: string;
}

export function CatalogBreadcrumb({
    catalog,
    selectedCategory,
    selectedSubCategory,
    selectedBrand,
}: CatalogBreadcrumbProps) {
    const categoryName = catalog.categories.find((category) => category.id === selectedCategory)?.name;

    const subCategoryName = catalog.subCategories.find((subCategory) => subCategory.id === selectedSubCategory)?.name;

    const brandName = catalog.brands.find((brand) => brand.id === selectedBrand)?.name;



    return (
        <nav className="product-breadcrumb mb-6 text-sm text-gray-600" aria-label="breadcrumb">
            <ol className="flex items-center space-x-2">
                <li>Home</li>
                {categoryName && <li>/ {categoryName}</li>}
                {subCategoryName && <li>/ {subCategoryName}</li>}
                {brandName && <li>/ {brandName}</li>}
            </ol>
        </nav>
    )
}