import React, { useMemo, useState } from 'react';
import { Search, ChevronRight } from 'lucide-react';
import { PRODUCTS } from '../data/products';
import { CartItem, Product, ProductCategory, ProductVariant } from '../types/store';
import { ProductCard } from './ProductCard';

interface ProductWarehouseViewProps {
  activeCategory: ProductCategory;
  selectedBrand: string;
  onSelectCategory: (cat: ProductCategory) => void;
  onSelectBrand: (brand: string) => void;
  onBackToShowcase: () => void;
  onAddToCart: (item: CartItem) => void;
  onOpenDetails: (p: Product) => void;
  onQuickBuy: (p: Product, variant: ProductVariant) => void;
}

const CATEGORIES: { id: ProductCategory; label: string; count: number }[] = [
  { id: 'all', label: 'Tất Cả', count: PRODUCTS.length },
  {
    id: 'dem',
    label: 'Đệm Chính Hãng',
    count: PRODUCTS.filter((p) => p.category === 'dem').length,
  },
  {
    id: 'rem-cua',
    label: 'Mành Rèm & Tổ Ong',
    count: PRODUCTS.filter((p) => p.category === 'rem-cua').length,
  },
  {
    id: 'manh-chieu',
    label: 'Chiếu & Mành Tre',
    count: PRODUCTS.filter((p) => p.category === 'manh-chieu').length,
  },
  {
    id: 'chan-ga-goi',
    label: 'Chăn Ga Gối',
    count: PRODUCTS.filter((p) => p.category === 'chan-ga-goi').length,
  },
];

export const ProductWarehouseView: React.FC<ProductWarehouseViewProps> = ({
  activeCategory,
  selectedBrand,
  onSelectCategory,
  onSelectBrand,
  onBackToShowcase,
  onAddToCart,
  onOpenDetails,
  onQuickBuy,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (activeCategory !== 'all' && p.category !== activeCategory) {
        return false;
      }
      if (selectedBrand !== 'all') {
        const matchesBrand = p.brand.toLowerCase().includes(selectedBrand.toLowerCase());
        if (!matchesBrand) return false;
      }
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matchesName = p.name.toLowerCase().includes(q);
        const matchesBrand = p.brand.toLowerCase().includes(q);
        const matchesSub = p.subCategory.toLowerCase().includes(q);
        const matchesSummary = p.summary.toLowerCase().includes(q);
        if (!matchesName && !matchesBrand && !matchesSub && !matchesSummary) {
          return false;
        }
      }
      return true;
    });
  }, [activeCategory, selectedBrand, searchQuery]);

  return (
    <div className="space-y-8">
      {/* Editorial Breadcrumb Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#DCD3C2] pb-5">
        <div className="space-y-1.5">
          <div className="flex items-center gap-1.5 text-xs text-stone-500">
            <button
              type="button"
              onClick={onBackToShowcase}
              className="hover:text-[#11382B] transition-colors cursor-pointer"
            >
              Trang Chủ
            </button>
            <ChevronRight className="w-3.5 h-3.5 text-stone-400" />
            <span className="text-[#842029] font-semibold">Kho Sản Phẩm Niêm Yết</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-display font-bold text-[#11382B]">
            Kho Đệm &amp; Nội Thất Chính Hãng
          </h1>
        </div>

        <button
          type="button"
          onClick={onBackToShowcase}
          className="px-4 py-2 rounded-lg bg-white border border-[#DFD6C7] text-xs font-semibold text-[#11382B] hover:border-[#C59643] hover:text-[#842029] transition-colors cursor-pointer self-start sm:self-auto shadow-2xs"
        >
          ← Quay lại 80 Bộ Sưu Tập Thực Tế
        </button>
      </div>

      {/* Tactile Segmented Tabs & Search/Brand Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="luxury-tab-rail flex items-center gap-1 overflow-x-auto scrollbar-none max-w-full">
          {CATEGORIES.map((cat) => {
            const active = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  onSelectCategory(cat.id);
                  onSelectBrand('all');
                }}
                className={`px-3.5 py-2 rounded-lg text-xs sm:text-[13px] font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer flex items-center gap-1.5 ${
                  active
                    ? 'bg-white text-[#11382B] shadow-xs'
                    : 'text-[#4A5E56] hover:text-[#11382B]'
                }`}
              >
                <span>{cat.label}</span>
                <span
                  className={`font-mono text-[11px] tabular-nums ${
                    active ? 'text-[#842029]' : 'text-stone-400'
                  }`}
                >
                  {cat.count}
                </span>
              </button>
            );
          })}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 lg:w-[440px]">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#11382B] absolute left-3 top-2.5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Tìm đệm, rèm, chiếu trúc..."
              className="w-full pl-9 pr-8 py-2 text-sm text-[#11382B] placeholder:text-stone-400 bg-white rounded-md border border-[#D8D0C3] focus:outline-hidden focus:border-[#11382B]"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-2 text-sm text-stone-500 hover:text-[#11382B]"
              >
                ×
              </button>
            )}
          </div>

          <select
            value={selectedBrand}
            onChange={(e) => onSelectBrand(e.target.value)}
            className="text-sm bg-white border border-[#D8D0C3] rounded-md px-3 py-2 text-[#11382B] font-medium focus:outline-hidden focus:border-[#11382B] cursor-pointer"
          >
            <option value="all">Tất cả thương hiệu</option>
            <option value="everhome">Đệm Everhome</option>
            <option value="vikosan">Đệm Vikosan</option>
            <option value="song-hong">Đệm Sông Hồng</option>
            <option value="everon">Đệm Everon</option>
            <option value="kymdan">Cao su Kymdan</option>
            <option value="tuyến hoa">Tuyến Hoa Decor</option>
          </select>
        </div>
      </div>

      {/* Product Cards Grid */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white rounded-lg border border-[#E3DDD2] p-12 text-center space-y-3">
          <p className="text-stone-600 text-base">
            Không tìm thấy sản phẩm nào khớp với từ khóa tìm kiếm của Quý khách.
          </p>
          <button
            type="button"
            onClick={() => {
              onSelectCategory('all');
              onSelectBrand('all');
              setSearchQuery('');
            }}
            className="btn-luxury-primary px-5 py-2.5 rounded-md text-sm font-medium cursor-pointer"
          >
            Đặt lại bộ lọc
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={onAddToCart}
              onOpenDetails={onOpenDetails}
              onQuickBuy={onQuickBuy}
            />
          ))}
        </div>
      )}
    </div>
  );
};
