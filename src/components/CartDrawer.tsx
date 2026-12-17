import { useEffect, useMemo, useState } from 'react';
import {
  ArrowUpLeft,
  Check,
  Copy,
  Edit3,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import type { PageTabId } from '../App';
import {
  DEADLINE_OPTIONS,
  ORDER_SERVICE_OPTIONS,
  ORDER_VISUAL_STYLES,
  STUDIO_CONTACT,
  type OrderServiceType,
} from '../data/studioData';
import {
  formatPriceMillion,
  getCartItemTotalMillion,
  toPersianDigits,
  useOrderCart,
} from '../data/orderCart';

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  activeTab: PageTabId;
}

export function CartDrawer({ open, onClose, activeTab }: CartDrawerProps) {
  const {
    items,
    totalCount,
    totalMillion,
    addItem,
    updateItem,
    removeItem,
    duplicateItem,
    clearCart,
  } = useOrderCart();

  const [editingId, setEditingId] = useState<string | null>(null);
  const [quickService, setQuickService] = useState<OrderServiceType>('طراحی لوگو');

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const whatsappCartHref = useMemo(() => {
    if (items.length === 0) return '#';
    const itemLines = items.map((item, idx) => {
      const priceStr = formatPriceMillion(getCartItemTotalMillion(item));
      return `${toPersianDigits(idx + 1)}. ${item.title} (${item.serviceType}) — تعداد: ${toPersianDigits(item.quantity)} — سبک: ${item.visualStyle} — تحویل: ${item.deadline} — برآورد: ${priceStr}${item.notes ? ` — یادداشت: ${item.notes}` : ''}`;
    });
    const text = [
      `سلام وقت بخیر، سبد سفارش من در ${STUDIO_CONTACT.brandName}:`,
      '',
      ...itemLines,
      '',
      `جمع کل برآوردی: ${formatPriceMillion(totalMillion)}`,
    ].join('\n');
    return `https://wa.me/${STUDIO_CONTACT.whatsappNumberInternational}?text=${encodeURIComponent(text)}`;
  }, [items, totalMillion]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[70] flex justify-end bg-[#181948]/65 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="سبد سفارش ادمان گرافیک"
      onClick={onClose}
    >
      <aside
        className="paper-grain flex h-full w-full max-w-lg flex-col border-r border-[#27286A]/20 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drawer Header */}
        <div className="flex items-center justify-between border-b border-[#27286A]/15 bg-[#FBF7F4]/95 px-5 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#27286A] text-[#D5D7F8]">
              <ShoppingBag className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2 className="text-base font-black text-[#27286A]">
                سبد سفارش و ویرایش محصولات
              </h2>
              <p className="text-xs text-[#27286A]/70 tabular-nums">
                {totalCount > 0
                  ? `${toPersianDigits(totalCount)} محصول انتخاب‌شده · همگام در همه تب‌ها`
                  : 'هنوز محصولی به سبد اضافه نکرده‌اید'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#27286A]/20 text-[#27286A] transition-colors hover:bg-[#27286A] hover:text-[#FBF7F4]"
            aria-label="بستن سبد سفارش"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Quick Add Bar */}
        <div className="flex items-center gap-2 border-b border-[#27286A]/12 bg-[#F3ECE7]/85 px-5 py-3">
          <select
            value={quickService}
            onChange={(e) => setQuickService(e.target.value as OrderServiceType)}
            className="studio-input min-h-[38px] flex-1 cursor-pointer rounded-xl px-3 text-xs font-bold"
            aria-label="انتخاب سریع خدمت برای افزودن به سبد"
          >
            {ORDER_SERVICE_OPTIONS.map((opt) => (
              <option key={opt} value={opt} className="bg-[#FBF7F4] text-[#27286A]">
                {opt}
              </option>
            ))}
          </select>
          <button
            type="button"
            onClick={() => {
              const created = addItem({
                title: quickService,
                serviceType: quickService,
              });
              if (created.length > 0) setEditingId(created[0].id);
            }}
            className="btn-ink inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-xl px-3.5 text-xs font-bold"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            <span>افزودن به سبد</span>
          </button>
        </div>

        {/* Cart Items List */}
        <div className="flex-1 space-y-3.5 overflow-y-auto p-5">
          {items.length === 0 ? (
            <div className="editorial-card flex flex-col items-center justify-center rounded-2xl px-6 py-12 text-center">
              <img
                src="/assets/aistudio/logo_edman_dd12eab9.png"
                alt=""
                aria-hidden="true"
                className="h-14 w-14 object-contain opacity-65"
              />
              <p className="mt-4 text-sm font-extrabold text-[#27286A]">
                سبد سفارش شما در حال حاضر خالی است
              </p>
              <p className="mt-1.5 text-xs leading-6 text-[#27286A]/70">
                از بخش خدمات یا نمونه‌کارها روی دکمه «افزودن به سبد سفارش» بزنید یا از منوی بالای
                همین پنجره یک خدمت اضافه کنید.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-2.5">
                <a
                  href="#services"
                  target={activeTab !== 'services' ? '_blank' : undefined}
                  rel={activeTab !== 'services' ? 'noopener noreferrer' : undefined}
                  onClick={onClose}
                  className="btn-ink inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 text-xs font-bold"
                >
                  <span>مشاهده خدمات و پکیج‌ها</span>
                </a>
                <a
                  href="#portfolio"
                  target={activeTab !== 'portfolio' ? '_blank' : undefined}
                  rel={activeTab !== 'portfolio' ? 'noopener noreferrer' : undefined}
                  onClick={onClose}
                  className="btn-sand-outline inline-flex min-h-[40px] items-center gap-1.5 rounded-xl px-4 text-xs font-bold"
                >
                  <span>نمونه‌کارها</span>
                </a>
              </div>
            </div>
          ) : (
            items.map((item) => {
              const isEditing = editingId === item.id;
              const itemTotal = getCartItemTotalMillion(item);

              return (
                <div
                  key={item.id}
                  className="editorial-card overflow-hidden rounded-2xl p-4 transition-all"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[11px] font-bold text-[#27286A]/65">
                        <span className="text-[#27286A]">{item.serviceType}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.visualStyle}</span>
                        {item.brandName && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{item.brandName}</span>
                          </>
                        )}
                      </div>
                      <h3 className="mt-1 text-sm font-extrabold text-[#27286A]">{item.title}</h3>
                      <p className="mt-1 text-xs text-[#27286A]/70">
                        تحویل: {item.deadline}
                      </p>
                      {item.notes && !isEditing && (
                        <p className="mt-1.5 line-clamp-2 rounded-lg bg-[#27286A]/[0.05] px-2.5 py-1.5 text-[11px] text-[#27286A]/80">
                          {item.notes}
                        </p>
                      )}
                    </div>

                    <div className="shrink-0 text-left">
                      <div className="text-xs font-black text-[#27286A] tabular-nums">
                        {formatPriceMillion(itemTotal)}
                      </div>
                      <div className="mt-0.5 text-[10px] text-[#27286A]/60 tabular-nums">
                        پایه: {formatPriceMillion(item.unitPriceMillion)}
                      </div>
                    </div>
                  </div>

                  {/* Quantity & Item Action Bar */}
                  <div className="mt-3.5 flex flex-wrap items-center justify-between gap-2 border-t border-[#27286A]/10 pt-3">
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => updateItem(item.id, { quantity: item.quantity - 1 })}
                        disabled={item.quantity <= 1}
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#27286A]/20 bg-[#FBF7F4] text-[#27286A] transition-colors hover:bg-[#D5D7F8]/60 disabled:cursor-not-allowed disabled:opacity-40"
                        aria-label="کاهش تعداد"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-[28px] text-center text-xs font-extrabold text-[#27286A] tabular-nums">
                        {toPersianDigits(item.quantity)}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateItem(item.id, { quantity: item.quantity + 1 })}
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#27286A]/20 bg-[#FBF7F4] text-[#27286A] transition-colors hover:bg-[#D5D7F8]/60"
                        aria-label="افزایش تعداد"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => setEditingId(isEditing ? null : item.id)}
                        className={`inline-flex min-h-[32px] cursor-pointer items-center gap-1 rounded-lg border px-2.5 text-[11px] font-bold transition-colors ${
                          isEditing
                            ? 'border-[#27286A] bg-[#27286A] text-[#FBF7F4]'
                            : 'border-[#27286A]/25 bg-[#FBF7F4] text-[#27286A] hover:bg-[#D5D7F8]/55'
                        }`}
                      >
                        {isEditing ? (
                          <>
                            <Check className="h-3.5 w-3.5" />
                            <span>تایید ویرایش</span>
                          </>
                        ) : (
                          <>
                            <Edit3 className="h-3.5 w-3.5" />
                            <span>ویرایش محصول</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => duplicateItem(item.id)}
                        title="کپی محصول"
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#27286A]/20 bg-[#FBF7F4] text-[#27286A] transition-colors hover:bg-[#D5D7F8]/55"
                        aria-label="کپی این محصول"
                      >
                        <Copy className="h-3.5 w-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => removeItem(item.id)}
                        title="حذف محصول"
                        className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-rose-700/20 bg-rose-50/70 text-rose-700 transition-colors hover:bg-rose-700 hover:text-white"
                        aria-label="حذف این محصول"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>

                  {/* Inline Product Editor Panel */}
                  {isEditing && (
                    <div className="mt-3.5 space-y-3 rounded-xl border border-[#27286A]/18 bg-[#F3ECE7]/75 p-3.5">
                      <div>
                        <label className="mb-1 block text-[11px] font-bold text-[#27286A]">
                          عنوان سفارش / محصول
                        </label>
                        <input
                          type="text"
                          value={item.title}
                          onChange={(e) => updateItem(item.id, { title: e.target.value })}
                          className="studio-input min-h-[36px] w-full rounded-lg px-3 text-xs font-semibold"
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-[11px] font-bold text-[#27286A]">
                            نوع خدمت
                          </label>
                          <select
                            value={item.serviceType}
                            onChange={(e) =>
                              updateItem(item.id, {
                                serviceType: e.target.value as OrderServiceType,
                              })
                            }
                            className="studio-input min-h-[36px] w-full rounded-lg px-2.5 text-xs"
                          >
                            {ORDER_SERVICE_OPTIONS.map((opt) => (
                              <option key={opt} value={opt}>
                                {opt}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="mb-1 block text-[11px] font-bold text-[#27286A]">
                            سبک بصری
                          </label>
                          <select
                            value={item.visualStyle}
                            onChange={(e) => updateItem(item.id, { visualStyle: e.target.value })}
                            className="studio-input min-h-[36px] w-full rounded-lg px-2.5 text-xs"
                          >
                            {ORDER_VISUAL_STYLES.map((style) => (
                              <option key={style} value={style}>
                                {style}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                        <div>
                          <label className="mb-1 block text-[11px] font-bold text-[#27286A]">
                            زمان تحویل
                          </label>
                          <select
                            value={item.deadline}
                            onChange={(e) => updateItem(item.id, { deadline: e.target.value })}
                            className="studio-input min-h-[36px] w-full rounded-lg px-2.5 text-xs"
                          >
                            {DEADLINE_OPTIONS.map((opt) => (
                              <option key={opt.value} value={opt.value}>
                                {opt.value}
                              </option>
                            ))}
                          </select>
                        </div>

                        <div>
                          <label className="mb-1 block text-[11px] font-bold text-[#27286A]">
                            نام برند این آیتم
                          </label>
                          <input
                            type="text"
                            value={item.brandName}
                            onChange={(e) => updateItem(item.id, { brandName: e.target.value })}
                            placeholder="مثلاً: برند کایروس"
                            className="studio-input min-h-[36px] w-full rounded-lg px-3 text-xs"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="mb-1 block text-[11px] font-bold text-[#27286A]">
                          یادداشت و جزئیات اختصاصی این محصول
                        </label>
                        <textarea
                          rows={2}
                          value={item.notes}
                          onChange={(e) => updateItem(item.id, { notes: e.target.value })}
                          placeholder="ابعاد، رنگ‌بندی، متون روی طرح یا نکات چاپ..."
                          className="studio-input w-full rounded-lg p-2.5 text-xs leading-5"
                        />
                      </div>
                    </div>
                  )}
                </div>
              );
            })
          )}
        </div>

        {/* Drawer Footer */}
        {items.length > 0 && (
          <div className="border-t border-[#27286A]/15 bg-[#27286A] p-5 text-[#FBF7F4]">
            <div className="flex items-center justify-between text-xs text-[#FBF7F4]/80">
              <span>جمع کل برآوردی ({toPersianDigits(totalCount)} محصول):</span>
              <span className="text-base font-black text-[#D5D7F8] tabular-nums">
                {formatPriceMillion(totalMillion)}
              </span>
            </div>
            <div className="mt-1 flex items-center justify-between text-[11px] text-[#FBF7F4]/70">
              <span>پیش‌پرداخت شروع کار (۵۰٪):</span>
              <span className="font-bold text-[#FBF7F4] tabular-nums">
                {formatPriceMillion(totalMillion / 2)}
              </span>
            </div>

            <div className="mt-4 flex flex-col gap-2.5 sm:flex-row">
              <a
                href="#order"
                target={activeTab !== 'order' ? '_blank' : undefined}
                rel={activeTab !== 'order' ? 'noopener noreferrer' : undefined}
                onClick={onClose}
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#FBF7F4] px-4 text-xs font-extrabold text-[#27286A] transition-colors hover:bg-[#D5D7F8]"
              >
                <span>ادامه و ثبت نهایی سبد</span>
                <ArrowUpLeft className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={whatsappCartHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-[#FBF7F4]/35 px-4 text-xs font-bold text-[#FBF7F4] transition-colors hover:border-[#D5D7F8] hover:text-[#D5D7F8]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>ارسال سبد به واتس‌اپ</span>
              </a>
            </div>

            <button
              type="button"
              onClick={clearCart}
              className="mt-3 w-full cursor-pointer text-center text-[11px] text-[#FBF7F4]/60 underline underline-offset-4 transition-colors hover:text-[#FBF7F4]"
            >
              خالی کردن کل سبد سفارش
            </button>
          </div>
        )}
      </aside>
    </div>
  );
}
