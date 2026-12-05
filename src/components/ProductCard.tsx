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
    <article
      onClick={() => onOpenDetails(product)}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="luxury-card group cursor-pointer flex flex-col justify-between overflow-hidden"
    >
      {/* Clean 4:3 Media Frame */}
      <div className="relative overflow-hidden bg-[#EFE9DE] border-b border-[#EFE9DC]">
        <ProductIllustration
          product={product}
          size="md"
          showSecondary={isHovered && !!product.secondaryImage}
          className="h-56 sm:h-60"
        />

        <div className="absolute top-3 right-3 hidden sm:block opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onOpenDetails(product);
            }}
            className="w-8 h-8 rounded-lg bg-white/95 text-[#11382B] hover:text-[#842029] border border-[#DFD6C7] shadow-xs flex items-center justify-center transition-colors cursor-pointer"
            title="Xem chi tiết"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Streamlined Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-[11.5px] text-stone-500">
            <span className="font-semibold text-[#8F6824] truncate">{product.brand}</span>
            <span className="flex items-center gap-1 shrink-0 text-[#11382B] font-semibold tabular-nums">
              <Star className="w-3.5 h-3.5 fill-[#C59643] text-[#C59643]" />
              {product.rating}
            </span>
          </div>

          <h3 className="text-[16px] font-display font-semibold text-[#11382B] line-clamp-2 leading-snug group-hover:text-[#842029] transition-colors">
            {product.name}
          </h3>

          {product.badge && (
            <p className="text-xs text-stone-500 line-clamp-1">{product.badge}</p>
          )}
        </div>

        {/* Variant Picker & Price + Primary Action */}
        <div className="space-y-3 pt-2 border-t border-[#F0EAE0]">
          {product.variants.length > 1 && (
            <div onClick={(e) => e.stopPropagation()}>
              <select
                value={selectedVariantIndex}
                onChange={(e) => setSelectedVariantIndex(Number(e.target.value))}
                aria-label={`Chọn kích thước cho ${product.name}`}
                className="w-full text-xs bg-[#FAF7F2] hover:bg-[#F3EDE3] border border-[#DDD4C4] rounded-lg px-3 py-2 text-[#11382B] font-medium focus:outline-hidden focus:border-[#11382B] transition-colors cursor-pointer truncate"
              >
                {product.variants.map((v, i) => (
                  <option key={v.id} value={i}>
                    {v.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="flex items-baseline justify-between gap-2">
            <div className="text-[17px] font-bold text-[#842029] font-mono tabular-nums leading-none">
              {activeVariant.price.toLocaleString('vi-VN')}đ
            </div>
            {activeVariant.originalPrice && (
              <div className="text-xs text-stone-400 line-through font-mono tabular-nums">
                {activeVariant.originalPrice.toLocaleString('vi-VN')}đ
              </div>
            )}
          </div>

          <div className="flex items-center gap-2 w-full" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              onClick={handleAddToCart}
              className={`min-h-[42px] w-11 rounded-lg border text-xs font-medium transition-colors flex items-center justify-center shrink-0 cursor-pointer ${
                isAdded
                  ? 'bg-[#11382B] border-[#11382B] text-white'
                  : 'bg-[#FAF7F2] border-[#DCD3C2] hover:border-[#11382B] text-[#11382B]'
              }`}
              title="Thêm vào giỏ hàng"
            >
              {isAdded ? <Check className="w-4 h-4 text-[#DFB96E]" /> : <ShoppingBag className="w-4 h-4 text-[#842029]" />}
            </button>

            <button
              type="button"
              onClick={handleQuickBuy}
              className="btn-luxury-primary flex-1 min-h-[42px] px-4 py-2 rounded-lg text-xs sm:text-[13px] font-semibold whitespace-nowrap text-center flex items-center justify-center cursor-pointer"
            >
              Đặt Mua Ngay
            </button>
          </div>
        </div>
      </div>
    </article>
  );
};
