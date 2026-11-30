import { useState, useMemo } from 'react'
import { catalogLoader } from '../loaders/catalogLoader'
import type { Catalog } from '../types'

export async function CatalogPage() {
    //Initialize useState -> setting these three useState hooks here
        const [selectedCategory, setSelectedCategory] = useState(null)
        const [selectedSubCategory, setSelectedSubCategory] = useState(null)
        const [selectedBrand, setSelectedBrand] = useState(null)

    //Load data and useMemo
        const catalog = await catalogLoader();

        //filter category
        const filteredCategories = useMemo(
          () => catalog.categories.filter((sub) => sub.id === selectedCategory),
          [selectedCategory]
        )

        //filter sub category
        const filterSubCategories = useMemo(
            () => catalog.subCategories.filter((sub) => sub.categoryId === selectedSubCategory),
            [selectedSubCategory]
        )

        //filter brand
        const filterBrand = useMemo(
            () => catalog.brands.filter((sub) => sub.subCategoryId === selectedBrand),
            [selectedBrand]
        )


        return ('')
}
