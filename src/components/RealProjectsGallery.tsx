import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { REAL_PROJECTS, RealProjectItem } from '../data/realProjects';
import { STORE_INFO } from '../data/storeInfo';
import {
  Camera,
  MapPin,
  CheckCircle2,
  PhoneCall,
  MessageCircle,
  X,
  Maximize2,
  Ruler,
  Sparkles,
  ShieldCheck,
  Truck,
  ArrowRight,
} from 'lucide-react';

interface RealProjectsGalleryProps {
  onRequestMeasurement?: (curtainType: string, note: string) => void;
  onOpenChat?: () => void;
}

export const RealProjectsGallery: React.FC<RealProjectsGalleryProps> = ({
  onRequestMeasurement,
  onOpenChat,
}) => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeModalProject, setActiveModalProject] = useState<RealProjectItem | null>(null);

  const categories = [
    { id: 'all', label: 'Tất Cả Công Trình', count: REAL_PROJECTS.length },
    {
      id: 'honeycomb',
      label: 'Rèm & Vách Tổ Ong',
      count: REAL_PROJECTS.filter((p) => p.category === 'honeycomb').length,
    },
    {
      id: 'curtain',
      label: 'Rèm Vải 2 Lớp',
      count: REAL_PROJECTS.filter((p) => p.category === 'curtain').length,
    },
    {
      id: 'zebra',
      label: 'Rèm Cầu Vồng',
      count: REAL_PROJECTS.filter((p) => p.category === 'zebra').length,
    },
    {
      id: 'full-house',
      label: 'Toàn Cảnh Nhà Phố',
      count: REAL_PROJECTS.filter((p) => p.category === 'full-house').length,
    },
    {
      id: 'story',
      label: 'Showroom & Gia Đình',
      count: REAL_PROJECTS.filter((p) => p.category === 'story').length,
    },
  ];

  const filtered = REAL_PROJECTS.filter((p) => {
    if (selectedCategory === 'all') return true;
    return p.category === selectedCategory;
  });

  return (
    <section className="space-y-6 sm:space-y-8">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#DFD6C7] pb-5">
        <div className="space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#842029]">
            <span className="w-6 h-[1px] bg-[#C59643]" aria-hidden="true" />
            <Camera className="w-3.5 h-3.5 text-[#8F6824]" />
            <span>Hình Ảnh Công Trình Thực Tế 100%</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-display font-bold text-[#11382B]">
            Thợ Tuyến Hoa Thi Công Tại Ứng Hòa
          </h2>
          <p className="text-xs sm:text-sm text-stone-600 max-w-2xl leading-relaxed">
            Toàn bộ hình ảnh dưới đây đều do đội thợ Tuyến Hoa trực tiếp đo đạc, may đo và bàn giao tận nhà khách hàng tại Chợ Cháy và các xã huyện Ứng Hòa.
          </p>
        </div>

        {/* Local Guarantee Surface */}
        <div className="shrink-0 flex items-center gap-3 bg-white border border-[#DFD6C7] px-3.5 py-2.5 rounded-xl shadow-[0_6px_18px_-10px_rgba(17,56,43,0.1)]">
          <div className="w-10 h-10 rounded-lg bg-[#11382B] text-[#FAF7F2] flex items-center justify-center shrink-0">
            <Truck className="w-5 h-5 text-[#DFB96E]" />
          </div>
          <div className="text-xs">
            <div className="font-bold text-[#11382B]">Xe chở &amp; Lắp đặt tận nhà</div>
            <div className="text-stone-500 text-[11px]">Toàn huyện Ứng Hòa &amp; lân cận</div>
          </div>
        </div>
      </div>

      {/* Segmented Filter Rail */}
      <div className="luxury-tab-rail overflow-x-auto scrollbar-none">
        <div className="flex items-center gap-1 min-w-max">
          {categories.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => setSelectedCategory(c.id)}
              className={`px-3.5 py-2 text-xs sm:text-[13px] font-semibold rounded-lg transition-all whitespace-nowrap flex items-center gap-1.5 cursor-pointer ${
                selectedCategory === c.id
                  ? 'bg-[#11382B] text-[#FAF7F2] shadow-xs'
                  : 'text-stone-700 hover:text-[#11382B] hover:bg-white/60'
              }`}
            >
              <span>{c.label}</span>
              <span
                className={`text-[10.5px] tabular-nums ${
                  selectedCategory === c.id ? 'text-[#DFB96E]' : 'text-stone-500'
                }`}
              >
                ({c.count})
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Gallery Elevated Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
        {filtered.map((item) => (
          <motion.article
            key={item.id}
            layout
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.25 }}
            className={`luxury-card group overflow-hidden flex flex-col justify-between ${
              item.category === 'story' ? 'md:col-span-2 lg:col-span-2' : ''
            }`}
          >
            {/* Image Container */}
            <div
              className={`relative overflow-hidden bg-[#EFE9DE] cursor-pointer ${
                item.category === 'story'
                  ? 'h-64 sm:h-80'
                  : item.aspect === 'portrait'
                  ? 'h-72 sm:h-80'
                  : 'h-56 sm:h-64'
              }`}
              onClick={() => setActiveModalProject(item)}
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A2018]/80 via-[#0A2018]/15 to-transparent" />

              {/* Discreet Photo Zoom Button */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveModalProject(item);
                }}
                className="absolute top-3 right-3 w-8 h-8 rounded-lg bg-[#0E2E23]/80 hover:bg-[#11382B] text-[#FAF7F2] flex items-center justify-center backdrop-blur-xs border border-white/15 transition-colors cursor-pointer"
                title="Xem ảnh phóng to"
              >
                <Maximize2 className="w-4 h-4" />
              </button>

              {/* Bottom Overlay Title & Location */}
              <div className="absolute bottom-3.5 left-4 right-4 text-white space-y-1">
                <div className="flex items-center gap-1.5 text-[11px] text-[#DFB96E] font-medium">
                  <MapPin className="w-3 h-3 shrink-0" />
                  <span className="truncate">{item.location}</span>
                </div>
                <h3 className="text-sm sm:text-base font-display font-bold leading-snug text-white line-clamp-2">
                  {item.title}
                </h3>
              </div>
            </div>

            {/* Content Details */}
            <div className="p-4 sm:p-5 space-y-3.5 flex-1 flex flex-col justify-between bg-white">
              <div className="space-y-2.5">
                <div className="text-[11px] font-semibold text-[#8F6824]">
                  {item.tag} · {item.date}
                </div>
                <p className="text-xs sm:text-[13px] text-stone-600 leading-relaxed line-clamp-2">
                  {item.description}
                </p>

                {/* Clean Bulleted Key Highlights */}
                <ul className="space-y-1 pt-2.5 border-t border-[#EFE9DC] text-[11.5px] text-stone-700">
                  {item.specs.slice(0, 2).map((spec, sIdx) => (
                    <li key={sIdx} className="flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#11382B] shrink-0 mt-0.5" />
                      <span className="line-clamp-1">{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Action Row */}
              <div className="pt-2 flex items-center justify-between gap-2">
                <button
                  type="button"
                  onClick={() => setActiveModalProject(item)}
                  className="text-xs font-semibold text-[#11382B] hover:text-[#842029] flex items-center gap-1 transition-colors cursor-pointer"
                >
                  <span>Xem chi tiết ảnh</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                {item.category !== 'story' ? (
                  <button
                    type="button"
                    onClick={() => {
                      if (onRequestMeasurement) {
                        onRequestMeasurement(
                          item.title,
                          `Hẹn tư vấn mẫu giống công trình: ${item.title}`
                        );
                      }
                    }}
                    className="px-3.5 py-2 bg-[#11382B] hover:bg-[#1B513E] text-[#FAF7F2] rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
                  >
                    <Ruler className="w-3.5 h-3.5 text-[#DFB96E]" />
                    <span>Hẹn thợ đo mẫu này</span>
                  </button>
                ) : (
                  <a
                    href={`tel:${STORE_INFO.hotline}`}
                    className="px-3.5 py-2 bg-[#842029] hover:bg-[#6E1A22] text-white rounded-lg text-xs font-semibold flex items-center gap-1.5 transition-colors"
                  >
                    <PhoneCall className="w-3.5 h-3.5" />
                    <span>Hotline Tuyến Hoa</span>
                  </a>
                )}
              </div>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Bottom Proof Strip */}
      <div className="bg-[#0E2E23] text-[#FAF7F2] p-5 sm:p-6 rounded-xl border border-[#C59643]/25 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-lg bg-[#11382B] border border-[#C59643]/40 flex items-center justify-center shrink-0">
            <Sparkles className="w-5 h-5 text-[#DFB96E]" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-display font-bold text-white">
              Bạn ưng ý mẫu rèm hoặc công trình nào ở trên?
            </h4>
            <p className="text-xs text-[#FAF7F2]/80 mt-0.5">
              Chỉ cần gọi hoặc gửi ảnh, thợ Tuyến Hoa sẽ mang đúng mẫu vải đến tận nhà tại Ứng Hòa để đo đạc miễn phí.
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2.5 shrink-0 w-full sm:w-auto">
          {onOpenChat && (
            <button
              type="button"
              onClick={onOpenChat}
              className="flex-1 sm:flex-none px-4 py-2.5 bg-white/10 hover:bg-white/20 text-[#FAF7F2] border border-white/20 rounded-lg text-xs font-semibold transition-colors flex items-center justify-center gap-1.5 min-h-[42px] cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 text-[#DFB96E]" />
              <span>Gửi ảnh qua Chat</span>
            </button>
          )}

          <a
            href={`tel:${STORE_INFO.hotline}`}
            className="flex-1 sm:flex-none px-5 py-2.5 bg-[#DFB96E] hover:bg-[#C59643] text-[#0E2E23] rounded-lg text-xs font-bold transition-colors flex items-center justify-center gap-1.5 min-h-[42px]"
          >
            <PhoneCall className="w-4 h-4" />
            <span className="tabular-nums">Gọi {STORE_INFO.hotlineDisplay}</span>
          </a>
        </div>
      </div>

      {/* High-Resolution Zoom Lightbox Modal */}
      <AnimatePresence>
        {activeModalProject && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#0A2018]/90 backdrop-blur-md"
            onClick={() => setActiveModalProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative w-full max-w-4xl bg-[#0E2E23] border border-[#C59643]/30 rounded-xl overflow-hidden shadow-2xl text-[#FAF7F2] flex flex-col max-h-[92vh]"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between p-3.5 sm:p-4 border-b border-white/10 bg-[#0A2018]/70">
                <div className="flex items-center gap-2 truncate text-xs">
                  <span className="font-semibold text-[#DFB96E] shrink-0">
                    {activeModalProject.tag}
                  </span>
                  <span className="text-white/30">·</span>
                  <span className="text-[#FAF7F2]/80 truncate flex items-center gap-1">
                    <MapPin className="w-3 h-3 text-[#DFB96E] shrink-0" />
                    {activeModalProject.location}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveModalProject(null)}
                  className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                  aria-label="Đóng xem ảnh"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Modal Image Display */}
              <div className="relative flex-1 bg-black flex items-center justify-center overflow-hidden min-h-[260px] sm:min-h-[400px]">
                <img
                  src={activeModalProject.image}
                  alt={activeModalProject.title}
                  className="max-h-[62vh] w-auto max-w-full object-contain"
                />
              </div>

              {/* Modal Information & CTAs */}
              <div className="p-4 sm:p-5 bg-[#0E2E23] border-t border-white/10 space-y-3">
                <div className="space-y-1">
                  <h3 className="text-base sm:text-lg font-bold font-display text-white">
                    {activeModalProject.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#FAF7F2]/80 leading-relaxed">
                    {activeModalProject.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-1 text-[11.5px]">
                  {activeModalProject.specs.map((spec, idx) => (
                    <div
                      key={idx}
                      className="bg-[#11382B] border border-white/10 p-2 rounded-lg text-[#FAF7F2]/90 flex items-center gap-1.5"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#DFB96E] shrink-0" />
                      <span className="truncate">{spec}</span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
                  <div className="text-xs text-[#FAF7F2]/75 flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-[#DFB96E]" />
                    <span>Bảo hành chính hãng tại chỗ · Miễn phí đo đạc Ứng Hòa</span>
                  </div>

                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    {activeModalProject.category !== 'story' && onRequestMeasurement && (
                      <button
                        type="button"
                        onClick={() => {
                          onRequestMeasurement(
                            activeModalProject.title,
                            `Khách yêu cầu hẹn thợ mang mẫu đo trực tiếp tại nhà mẫu: ${activeModalProject.title}`
                          );
                          setActiveModalProject(null);
                        }}
                        className="flex-1 sm:flex-none px-4 py-2.5 bg-[#DFB96E] hover:bg-[#C59643] text-[#0E2E23] font-bold rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Ruler className="w-4 h-4" />
                        <span>Đặt thợ mang mẫu đo tại nhà</span>
                      </button>
                    )}

                    <a
                      href={`tel:${STORE_INFO.hotline}`}
                      className="flex-1 sm:flex-none px-4 py-2.5 bg-[#842029] hover:bg-[#6E1A22] text-white font-semibold rounded-lg text-xs flex items-center justify-center gap-1.5 transition-colors"
                    >
                      <PhoneCall className="w-4 h-4" />
                      <span className="tabular-nums">Gọi {STORE_INFO.hotlineDisplay}</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
