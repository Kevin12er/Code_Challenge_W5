import { useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import type { Catalog } from "../types";

export function useCatalogFilters(catalog: Catalog) {
  const [searchParams, setSearchParams] = useSearchParams();

  const selectedCategory = searchParams.get("category") ?? "";
  const selectedSubCategory = searchParams.get("subcategory") ?? "";
  const selectedBrand = searchParams.get("brand") ?? "";

  const availableSubCategories = useMemo(() => {
    if (!selectedCategory) return [];

    return catalog.subCategories.filter(
      (subCategory) => subCategory.categoryId === selectedCategory,
    );
  }, [catalog.subCategories, selectedCategory]);

  const availableBrands = useMemo(() => {
    if (!selectedSubCategory) return [];

    return catalog.brands.filter(
      (brand) => brand.subCategoryId === selectedSubCategory,
    );
  }, [catalog.brands, selectedSubCategory]);

  const filteredProducts = useMemo(() => {
    return catalog.products.filter((product) => {
      const brand = catalog.brands.find((item) => item.id === product.brandId);
      if (!brand) return false;

      const subCategory = catalog.subCategories.find(
        (item) => item.id === brand.subCategoryId,
      );
      if (!subCategory) return false;

      if (selectedBrand && product.brandId !== selectedBrand) return false;
      if (selectedSubCategory && brand.subCategoryId !== selectedSubCategory)
        return false;
      if (selectedCategory && subCategory.categoryId !== selectedCategory)
        return false;

      return true;
    });
  }, [catalog, selectedCategory, selectedSubCategory, selectedBrand]);

  const handleCategoryChange = (value: string) => {
    const nextParams = new URLSearchParams(searchParams);

    if (value) {
      nextParams.set("category", value);
    } else {
      nextParams.delete("category");
    }

    nextParams.delete("subcategory");
    nextParams.delete("brand");
    setSearchParams(nextParams);
  };

  const handleSubCategoryChange = (value: string) => {
    const nextParams = new URLSearchParams(searchParams);

    if (value) {
      nextParams.set("subcategory", value);
    } else {
      nextParams.delete("subcategory");
    }

    nextParams.delete("brand");
    setSearchParams(nextParams);
  };

  const handleBrandChange = (value: string) => {
    const nextParams = new URLSearchParams(searchParams);

    if (value) {
      nextParams.set("brand", value);
    } else {
      nextParams.delete("brand");
    }

    setSearchParams(nextParams);
  };

  const handleReset = () => setSearchParams({});

  return {
    selectedCategory,
    selectedSubCategory,
    selectedBrand,
    availableSubCategories,
    availableBrands,
    filteredProducts,
    handleCategoryChange,
    handleSubCategoryChange,
    handleBrandChange,
    handleReset,
  };
}
