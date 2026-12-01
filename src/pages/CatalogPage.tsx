import { useMemo } from "react";
import { useLoaderData, useSearchParams } from "react-router-dom";
import type { Catalog } from "../types";
import { CatalogBreadcrumb } from "../components/catalog/CatalogBreadcrumb";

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
     
    </div>
  );
}
