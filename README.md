# Product Catalog

Dynamic product catalog dengan cascading dropdown menggunakan React Router dan Tailwind CSS.

## Fitur

- Filter kategori, subkategori, dan brand bertingkat
- State filter tersimpan pada URL
- Breadcrumb dinamis
- Daftar produk hasil filter
- Tombol reset filter
- Data dimuat melalui React Router loader

## tools
- React 
- Typescript
- Vite
- React Router DOM
- Tailwind CSS
- ESLint
- JSON lokal (Mock data)
- Git dan Github untuk version control

## Struktur folder
```
src
├── components
│   └── catalog
│       ├── CatalogBreadcrumb.tsx
│       ├── CatalogFilters.tsx
│       └── ProductList.tsx
├── data
│   └── catalog.json
├── hooks
│   └── useCatalogFilters.ts
├── index.css
├── loaders
│   └── catalogLoader.ts
├── main.tsx
├── pages
│   └── CatalogPage.tsx
└── types.ts
```

## Screenshot

### Initial State

![Initial state](public/screenshoots/initial.png)

Saat aplikasi pertama dibuka, subcategory dan brand dalam keadaan disabled.

### Category Selected

![Category selected](public/screenshoots/category.png)

Memilih main category menampilkan subcategory yang relevan.

### Sub-Category Selected

![Sub-category selected](public/screenshoots/sub-category.png)

Memilih subcategory menampilkan daftar brand.

### Brand Selected

![Brand selected](public/screenshoots/brands.png)

Daftar produk diperbarui sesuai kategori, subcategory, dan brand.

### Reset Filter

![Reset filter](public/screenshoots/reset.png)

Reset menghapus seluruh parameter URL dan mengembalikan aplikasi ke initial state.

## Menjalankan Aplikasi

```bash
npm install
npm run dev