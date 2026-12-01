import { useMemo } from "react";
import { useLoaderData, useSearchParams } from "react-router-dom";
import type { Catalog } from "../types";
import { CatalogBreadcrumb } from "../components/catalog/CatalogBreadcrumb";
import { ProductList } from "../components/catalog/ProductList";

export function CatalogPage() {
  const catalog = useLoaderData() as Catalog;
  const [searchParams, setSearchParams] = useSearchParams();

  // URL-based state management
  const selectedCategory = searchParams.get("category") || "";
  const selectedSubCategory = searchParams.get("subcategory") || "";
  const selectedBrand = searchParams.get("brand") || "";

 
  return (
    <div className="p-8 font-sans max-w-5xl mx-auto">
      <CatalogBreadcrumb 
        catalog={catalog}
        selectedCategory={selectedCategory}
        selectedSubCategory={selectedSubCategory}
        selectedBrand={selectedBrand}
      />
      {/* <ProductList 
      products={}
      /> */}


    </div>
  );
}
