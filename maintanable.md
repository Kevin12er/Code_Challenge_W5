# Panduan Membuat Kode Lebih Maintainable

Dokumen ini membahas pemisahan tugas pada proyek Product Catalog. Kerjakan **satu komponen atau langkah dalam satu waktu**, jalankan aplikasi setelah setiap langkah, lalu lanjutkan jika tidak ada error.

## Tujuan Struktur

Tujuan pemisahan tugas adalah:

- Setiap file memiliki satu tanggung jawab yang jelas.
- Komponen halaman tidak terlalu panjang.
- Logika pencarian/filter mudah diuji dan digunakan ulang.
- Perubahan tampilan tidak langsung memengaruhi logika data.

Target struktur akhir:

```text
src/
├── pages/
│   └── CatalogPage.tsx
├── hooks/
│   └── useCatalogFilters.ts
├── components/
│   └── catalog/
│       ├── CatalogBreadcrumb.tsx
│       ├── CatalogFilters.tsx
│       └── ProductList.tsx
├── loaders/
│   └── catalogLoader.ts
└── types.ts
```

Struktur ini belum perlu dibuat sekaligus. Mulai dari satu langkah kecil.

---

## Langkah 1: Rapikan Nama Tipe

### Tugas

Ubah nama tipe supaya setiap nama menunjukkan satu entitas dengan jelas:

- `subCategory` menjadi `SubCategory`
- `brandCategory` menjadi `Brand`
- `productsCategory` menjadi `Product`

Nama tipe sebaiknya ditulis dalam PascalCase.

### Sebelum

```tsx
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
```

### Sesudah

```tsx
export interface SubCategory {
  id: string;
  categoryId: string;
  name: string;
}

export interface Brand {
  id: string;
  subCategoryId: string;
  name: string;
}

export interface Product {
  id: string;
  brandId: string;
  name: string;
  price: number;
}

export interface Catalog {
  categories: Category[];
  subCategories: SubCategory[];
  brands: Brand[];
  products: Product[];
}
```

### Cara Melakukannya

1. Buka `src/types.ts`.
2. Ganti nama setiap tipe lama.
3. Buka `CatalogPage.tsx` dan pastikan tidak ada tipe lama yang perlu diperbarui.
4. Jalankan aplikasi.
5. Jika muncul error, periksa dulu nama tipe yang belum diperbarui.

### Contoh Penggunaannya

```tsx
const catalog = useLoaderData() as Catalog;

const firstProduct: Product | undefined = catalog.products[0];
const firstBrand: Brand | undefined = catalog.brands[0];
```

### Periksa Hasil

- Tidak ada interface bernama `subCategory`, `brandCategory`, atau `productsCategory`.
- Komponen maupun loader tetap dapat digunakan oleh TypeScript.
- Tidak ada error TypeScript.

Hentikan di langkah ini jika semua sudah berhasil. Jangan langsung melanjutkan langkah berikutnya.

---

## Langkah 2: Pisahkan Komponen Breadcrumb

### Tugas

Buat komponen yang hanya bertanggung jawab menampilkan breadcrumb. Komponen ini tidak boleh memuat filter atau memengaruhi URL.

### Buat File

Buat `src/components/catalog/CatalogBreadcrumb.tsx`.

### Contoh

```tsx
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
  const categoryName = catalog.categories.find(
    (category) => category.id === selectedCategory,
  )?.name;

  const subCategoryName = catalog.subCategories.find(
    (subCategory) => subCategory.id === selectedSubCategory,
  )?.name;

  const brandName = catalog.brands.find(
    (brand) => brand.id === selectedBrand,
  )?.name;

  return (
    <nav
      className="product-breadcrumb mb-6 text-sm text-gray-600"
      aria-label="breadcrumb"
    >
      <ol className="flex items-center space-x-2">
        <li>Home</li>
        {categoryName && <li>/ {categoryName}</li>}
        {subCategoryName && <li>/ {subCategoryName}</li>}
        {brandName && <li>/ {brandName}</li>}
      </ol>
    </nav>
  );
}
```

### Cara Melakukannya

1. Buat folder `src/components/catalog`.
2. Buat file `CatalogBreadcrumb.tsx`.
3. Pindahkan markup `<nav>...</nav>` dari `CatalogPage.tsx` ke file baru.
4. Tambahkan import komponen ke `CatalogPage.tsx`.
5. Ganti bagian breadcrumb lama dengan komponen baru.

### Penggunaan di `CatalogPage.tsx`

```tsx
<CatalogBreadcrumb
  catalog={catalog}
  selectedCategory={selectedCategory}
  selectedSubCategory={selectedSubCategory}
  selectedBrand={selectedBrand}
/>
```

### Periksa Hasil

- Breadcrumb sudah tidak ada di dalam `CatalogPage.tsx`.
- `CatalogBreadcrumb` menerima data melalui props.
- Breadcrumb tetap menampilkan category, subcategory, dan brand yang dipilih.

---

## Langkah 3: Pisahkan Komponen Daftar Produk

### Tugas

Buat komponen yang hanya menampilkan daftar produk. Komponen ini tidak perlu membaca URL atau memuat catalog.

### Buat File

Buat `src/components/catalog/ProductList.tsx`.

### Contoh

```tsx
import type { Product } from "../../types";

interface ProductListProps {
  products: Product[];
}

export function ProductList({ products }: ProductListProps) {
  return (
    <section className="bg-white p-6 rounded-lg shadow border">
      <h2 className="text-xl font-bold border-b pb-3 mb-4">
        Products ({products.length})
      </h2>

      {products.map((product) => (
        <div key={product.id} className="p-3 border-b">
          {product.name} - Rp {product.price.toLocaleString("id-ID")}
        </div>
      ))}
    </section>
  );
}
```

### Cara Melakukannya

1. Buat file `ProductList.tsx`.
2. Pindahkan markup `<section>...</section>` dari `CatalogPage.tsx`.
3. Kirim hasil `filteredProducts` sebagai prop.
4. Pastikan `CatalogPage.tsx` hanya menyediakan data hasil filter.

### Penggunaan

```tsx
<ProductList products={filteredProducts} />
```

### Periksa Hasil

- `CatalogPage.tsx` tidak lagi berisi markup list produk.
- `ProductList` dapat menerima array produk apa pun.
- Jika state filter berubah, daftar produk tetap diperbarui.

---

## Langkah 4: Pisahkan Komponen Filter

### Tugas

Buat komponen yang hanya menampilkan tiga dropdown. Komponen ini dapat menerima nilai dan handler melalui props.

### Buat File

Buat `src/components/catalog/CatalogFilters.tsx`.

### Contoh Props

```tsx
import type { Brand, Category, SubCategory } from "../../types";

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
```

### Contoh Komponen

```tsx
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
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6 bg-gray-50 p-4 rounded-lg border">
        <div>
          <label className="block text-sm font-semibold mb-1">
            Main Category
          </label>
          <select
            value={selectedCategory}
            onChange={(event) => onCategoryChange(event.target.value)}
            className="w-full p-2 border rounded bg-white"
          >
            <option value="">Select Category...</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1">
            Sub-Category
          </label>
          <select
            value={selectedSubCategory}
            onChange={(event) => onSubCategoryChange(event.target.value)}
            disabled={!selectedCategory}
            className="w-full p-2 border rounded bg-white disabled:bg-gray-200"
          >
            <option value="">Select Sub-Category...</option>
            {subCategories.map((subCategory) => (
              <option key={subCategory.id} value={subCategory.id}>
                {subCategory.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold mb-1">Brand</label>
          <select
            value={selectedBrand}
            onChange={(event) => onBrandChange(event.target.value)}
            disabled={!selectedSubCategory}
            className="w-full p-2 border rounded bg-white disabled:bg-gray-200"
          >
            <option value="">Select Brand...</option>
            {brands.map((brand) => (
              <option key={brand.id} value={brand.id}>
                {brand.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button
        type="button"
        onClick={onReset}
        className="mb-8 px-4 py-2 bg-red-500 text-white rounded"
      >
        Reset Filter
      </button>
    </>
  );
}
```

### Cara Melakukannya

1. Buat file `CatalogFilters.tsx`.
2. Pindahkan markup filter dari `CatalogPage.tsx`.
3. Ganti penggunaan `event.target.value` pada komponen induk menjadi callback yang menerima string.
4. Kirim daftar dropdown yang sudah difilter dari halaman atau custom hook.

### Penggunaan

```tsx
<CatalogFilters
  categories={catalog.categories}
  subCategories={availableSubCategories}
  brands={availableBrands}
  selectedCategory={selectedCategory}
  selectedSubCategory={selectedSubCategory}
  selectedBrand={selectedBrand}
  onCategoryChange={handleCategoryChange}
  onSubCategoryChange={handleSubCategoryChange}
  onBrandChange={handleBrandChange}
  onReset={handleReset}
/>
```

### Periksa Hasil

- `CatalogFilters` tidak melakukan pencarian produk.
- Dropdown menerima daftar yang sudah disiapkan oleh logika aplikasi.
- Handler dari URL tetap tetap bekerja.

---

## Langkah 5: Buat Custom Hook untuk Filter URL

### Tugas

Pindahkan logika berikut dari `CatalogPage.tsx`:

- Membaca parameter URL.
- Mengubah parameter URL.
- Menghasilkan daftar subcategory yang tersedia.
- Menghasilkan daftar brand yang tersedia.
- Memfilter produk.
- Menangani reset filter.

Komponen halaman tidak boleh memiliki detail pencocokan brand dan subcategory.

### Buat File

Buat `src/hooks/useCatalogFilters.ts`.

### Contoh Awal

```tsx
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
  }, [catalog, selectedBrand, selectedSubCategory, selectedCategory]);

  const handleCategoryChange = (value: string) => {
    const nextParams = new URLSearchParams(searchParams);

    if (value) nextParams.set("category", value);
    else nextParams.delete("category");

    nextParams.delete("subcategory");
    nextParams.delete("brand");
    setSearchParams(nextParams);
  };

  const handleSubCategoryChange = (value: string) => {
    const nextParams = new URLSearchParams(searchParams);

    if (value) nextParams.set("subcategory", value);
    else nextParams.delete("subcategory");

    nextParams.delete("brand");
    setSearchParams(nextParams);
  };

  const handleBrandChange = (value: string) => {
    const nextParams = new URLSearchParams(searchParams);

    if (value) nextParams.set("brand", value);
    else nextParams.delete("brand");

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
```

### Cara Melakukannya

1. Buat folder `src/hooks` jika belum ada.
2. Pindahkan semua penggunaan `useSearchParams`, `useMemo`, dan handler filter ke file custom hook.
3. `CatalogPage.tsx` hanya memanggil hook dan meneruskan hasilnya ke komponen.
4. Jangan menyalin kembali logika filter lama ke halaman.

### Penggunaan di `CatalogPage.tsx`

```tsx
const catalog = useLoaderData() as Catalog;

const {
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
} = useCatalogFilters(catalog);
```

### Periksa Hasil

- `CatalogPage.tsx` tidak lagi memuat detail logika filter.
- Parameter URL bekerja sama seperti sebelumnya.
- Mengubah category akan menghapus subcategory dan brand.
- Mengubah subcategory akan menghapus brand.

---

## Langkah 6: Rapikan Loader

### Tugas

Loader perlu menjadi fungsi yang jelas: mengambil atau menyediakan data untuk route.

Untuk JSON lokal saat ini, loader tidak perlu async dan tidak perlu artificial delay.

### Sebelum

```tsx
export async function catalogLoader(): Promise<Catalog> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return catalogdata;
}
```

### Sesudah

```tsx
export function catalogLoader(): Catalog {
  return catalogdata;
}
```

### Cara Melakukannya

1. Buka `src/loaders/catalogLoader.ts`.
2. Hapus `async` dan `Promise<Catalog>` jika kamu tidak memanggil API.
3. Jangan gunakan `setTimeout` sebagai mekanisme loading sungguhan.
4. Jalankan aplikasi setelah perubahan selesai.

### Pertimbangan Berikutnya

Jika nanti data diambil dari API, loader dapat kembali async:

```tsx
export async function catalogLoader(): Promise<Catalog> {
  const response = await fetch("/api/catalog");

  if (!response.ok) {
    throw new Response("Gagal memuat catalog", { status: 500 });
  }

  return response.json();
}
```

---

## Langkah 7: Jadikan `CatalogPage.tsx` Sebagai Komposisi Halaman

Setelah komponen dan hook dipisah, `CatalogPage.tsx` idealnya hanya melakukan hal berikut:

1. Mengambil catalog dari loader.
2. Memanggil custom hook filter.
3. Menampilkan komponen breadcrumb, filter, dan produk.

### Contoh Bentuk Akhir

```tsx
import { useLoaderData } from "react-router-dom";
import type { Catalog } from "../types";
import { useCatalogFilters } from "../hooks/useCatalogFilters";
import { CatalogBreadcrumb } from "../components/catalog/CatalogBreadcrumb";
import { CatalogFilters } from "../components/catalog/CatalogFilters";
import { ProductList } from "../components/catalog/ProductList";

export function CatalogPage() {
  const catalog = useLoaderData() as Catalog;

  const filters = useCatalogFilters(catalog);

  return (
    <div className="p-8 font-sans max-w-5xl mx-auto">
      <h1 className="text-3xl font-bold mb-6">Product Catalog</h1>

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
  );
}
```

Pada tahap ini, `CatalogPage.tsx` tidak lagi menampilkan detail dropdown, filter, atau pencarian produk secara langsung.

---

## Urutan Pengerjaan yang Disarankan

Kerjakan urutan berikut dan jangan melompat ke langkah berikutnya sebelum langkah sebelumnya selesai:

1. Rapikan nama tipe di `src/types.ts`.
2. Pindahkan breadcrumb ke `CatalogBreadcrumb.tsx`.
3. Pindahkan daftar produk ke `ProductList.tsx`.
4. Pindahkan markup filter ke `CatalogFilters.tsx`.
5. Pindahkan logika URL dan produk ke `useCatalogFilters.ts`.
6. Rapikan `catalogLoader.ts`.
7. Sederhanakan `CatalogPage.tsx` menjadi komposisi komponen.

---

## Checklist Setelah Semua Selesai

- `CatalogPage.tsx` pendek dan mudah dibaca.
- Komponen memiliki satu tanggung jawab utama.
- Tidak ada logika pencarian produk yang berulang di markup.
- Nama tipe konsisten dan memakai PascalCase.
- `useCatalogFilters` menyiapkan state URL dan hasil filter.
- Komponen UI menerima data dan callback melalui props.
- Loader hanya menyediakan data untuk route.
- Tidak ada variabel atau fungsi lama yang tidak digunakan.
- Tidak ada error TypeScript atau ESLint.
- Fitur filtering dan breadcrumb masih bekerja seperti semula.
