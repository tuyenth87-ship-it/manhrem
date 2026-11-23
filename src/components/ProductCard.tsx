import React, { useState } from 'react';
import { Product, ProductVariant, CartItem } from '../types/store';
import { ProductIllustration } from './ProductIllustration';
import { ShoppingBag, Eye, Star, Check } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (item: CartItem) => void;
  onOpenDetails: (product: Product) => void;
  onQuickBuy: (product: Product, variant: ProductVariant) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onAddToCart,
  onOpenDetails,
  onQuickBuy,
}) => {
  const [selectedVariantIndex, setSelectedVariantIndex] = useState(product.defaultVariantIndex);
  const [isAdded, setIsAdded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const activeVariant = product.variants[selectedVariantIndex] || product.variants[0];

  const handleAddToCart = (e: React.MouseEvent) => {
    e.stopPropagation();
    const item: CartItem = {
      productId: product.id,
      productName: product.name,
      variantId: activeVariant.id,
      variantName: activeVariant.name,
      size: activeVariant.size,
      price: activeVariant.price,
      quantity: 1,
      category: product.category,
    };
    onAddToCart(item);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  const handleQuickBuy = (e: React.MouseEvent) => {
    e.stopPropagation();
    onQuickBuy(product, activeVariant);
  };

  return (
    <div
      onClick={() => onOpenDetails(product)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="luxury-card group cursor-pointer bg-white flex flex-col justify-between overflow-hidden active:scale-[0.995]"
    >
      {/* Photo Frame */}
      <div className="luxury-sheen-hover relative overflow-hidden bg-[#F6F3EC] border-b border-[#EFE9DC]">
        <ProductIllustration
          product={product}
          size="md"
          showSecondary={isHovered && !!product.secondaryImage}
          className="h-56 sm:h-64"
        />

        {/* Quick View Eye Button on Hover */}
        <div className="absolute top-3 right-3 hidden sm:block opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenDetails(product);
            }}
            className="w-8 h-8 rounded-full bg-white/95 backdrop-blur-xs text-[#181615] hover:bg-[#FAF5EB] border border-[#DFD2BA] shadow-xs flex items-center justify-center transition-all"
            title="Xem chi tiết"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Tailored Card Body with Clean Unboxed Metadata */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-3.5">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-stone-500">
            <div className="flex items-center gap-1.5 min-w-0 truncate">
              <span className="uppercase tracking-[0.08em] font-medium text-[#8C6224] truncate">
                {product.brand}
              </span>
              {product.badge && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-stone-500 truncate">{product.badge}</span>
                </>
              )}
            </div>
            <span className="flex items-center gap-1 text-[#8C6224] shrink-0">
              <Star className="w-3.5 h-3.5 fill-[#C5A059] text-[#C5A059]" />
              <span className="font-mono font-semibold text-[#181615] tabular-nums text-xs">
                {product.rating}
              </span>
            </span>
          </div>

          <h3 className="text-base font-semibold text-[#181615] mt-1.5 line-clamp-2 leading-snug group-hover:text-[#8C6224] transition-colors font-display">
            {product.name}
          </h3>
        </div>

        {/* Size / Variant Picker */}
        {product.variants.length > 1 && (
          <div onClick={(e) => e.stopPropagation()}>
            <select
              value={selectedVariantIndex}
              onChange={(e) => setSelectedVariantIndex(Number(e.target.value))}
              aria-label={`Chọn kích thước cho ${product.name}`}
              className="w-full text-xs bg-[#FAF8F5] hover:bg-[#F4EFE6] border border-[#E5DEC9] rounded-xl px-3 py-2 text-[#181615] font-medium focus:outline-hidden focus:border-[#9A7232] transition-colors cursor-pointer truncate"
            >
              {product.variants.map((v, i) => (
                <option key={v.id} value={i}>
                  {v.name}
                </option>
              ))}
            </select>
          </div>
        )}

        {/* Price & Action Buttons */}
        <div className="pt-3 border-t border-[#F0EAE0] flex flex-col gap-3">
          <div className="flex items-baseline justify-between gap-2">
            <div className="text-lg font-semibold text-[#181615] font-mono tabular-nums leading-none">
              {activeVariant.price.toLocaleString('vi-VN')}{' '}
              <span className="text-xs font-sans font-medium text-[#8C6224]">đ</span>
            </div>
            {activeVariant.originalPrice && (
              <div className="text-xs text-stone-400 line-through font-mono tabular-nums">
                {activeVariant.originalPrice.toLocaleString('vi-VN')} đ
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 w-full" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={handleAddToCart}
              className={`min-h-[40px] w-10 rounded-xl border text-xs font-medium transition-colors flex items-center justify-center shrink-0 cursor-pointer ${
                isAdded
                  ? 'bg-emerald-700 border-emerald-700 text-white'
                  : 'bg-[#FAF8F5] border-[#E4DAC7] hover:border-[#9A7232] text-[#181615] hover:bg-[#F3EDE2]'
              }`}
              title="Thêm vào giỏ hàng"
            >
              {isAdded ? <Check className="w-4 h-4 text-white" /> : <ShoppingBag className="w-4 h-4 text-[#8C6224]" />}
            </button>

            <button
              type="button"
              onClick={handleQuickBuy}
              className="btn-luxury-primary flex-1 min-h-[40px] px-3 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap text-center flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <span>Đặt Mua Ngay</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
