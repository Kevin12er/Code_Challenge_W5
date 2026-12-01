import { useLoaderData } from "react-router-dom";
import type { Catalog } from "../types";
import { CatalogBreadcrumb } from "../components/catalog/CatalogBreadcrumb";
import { ProductList } from "../components/catalog/ProductList";
import { CatalogFilters } from "../components/catalog/CatalogFilters";
import { useCatalogFilters } from "../hooks/useCatalogFilters";

export function CatalogPage() {
  const catalog = useLoaderData() as Catalog;
  const filters = useCatalogFilters(catalog);

  return (
    <>
    <h1 className="text-5xl font-extrabold text-white text-center px-6 py-6 bg-amber-900  shadow-xl w-full mb-10">
      Product Catalog
    </h1>
      <div className="p-8 font-sans max-w-5xl mx-auto">
        <CatalogBreadcrumb
          catalog={catalog}
          selectedCategory={filters.selectedCategory}
          selectedSubCategory={filters.selectedSubCategory}
          selectedBrand={filters.selectedBrand}
        />

        <CatalogFilters
          categories={catalog.categories}
          subCategories={filters.availableSubCategories}
          brands={filters.availableBrands}
          selectedCategory={filters.selectedCategory}
          selectedSubCategory={filters.selectedSubCategory}
          selectedBrand={filters.selectedBrand}
          onCategoryChange={filters.handleCategoryChange}
          onSubCategoryChange={filters.handleSubCategoryChange}
          onBrandChange={filters.handleBrandChange}
          onReset={filters.handleReset}
        />

        <ProductList products={filters.filteredProducts} />
      </div>
    </>
  );
}
