export interface Category {
    id: string;
    name: string;   
}

export interface subCategory {
    id: string;
    categoryId: string;
    name: string;
}

export interface brandCategory {
    id: string;
    subCategoryId: string;
    name: string;
}

export interface productsCategory {
    id: string;
    brandId: string;
    name: string;
    price: number;
}

export interface Catalog {
    categories: Category[];
    subCategories: subCategory[];
    brands: brandCategory[];
    products: productsCategory[];
}