import { useEffect, useMemo, useState, type FormEvent } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Copy,
  Edit3,
  MessageCircle,
  Minus,
  Plus,
  RotateCcw,
  Send,
  ShieldCheck,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import {
  BUDGET_OPTIONS,
  DEADLINE_OPTIONS,
  ORDER_SERVICE_OPTIONS,
  ORDER_VISUAL_STYLES,
  STUDIO_CONTACT,
  type OrderServiceType,
} from '../data/studioData';
import {
  createCartItem,
  formatPriceMillion,
  getCartItemTotalMillion,
  toPersianDigits,
  useOrderCart,
  type CartItem,
} from '../data/orderCart';

export interface OrderPrefill {
  serviceType: OrderServiceType;
  budget?: string;
  referenceNote?: string;
  timestamp: number;
}

interface SubmittedOrderRecord {
  trackingCode: string;
  fullName: string;
  brandName?: string;
  industry?: string;
  contact: string;
  serviceType: OrderServiceType;
  visualStyle: string;
  budget: string;
  deadline: string;
  referenceUrl?: string;
  brief: string;
  items?: CartItem[];
  totalMillion?: number;
  createdAt: string;
}

interface OrderFormSectionProps {
  prefill: OrderPrefill | null;
  onClearPrefill: () => void;
}

const STORAGE_KEY = 'edman_graphic_orders_v1';

function generateTrackingCode(): string {
  const digits = Math.floor(1000 + Math.random() * 9000);
  const persianDigits = String(digits).replace(/\d/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
  return `EDMAN-${persianDigits}`;
}

export function OrderFormSection({ prefill, onClearPrefill }: OrderFormSectionProps) {
  const {
    items: cartItems,
    totalCount: cartCount,
    totalMillion: cartTotalMillion,
    addItem,
    updateItem,
    removeItem,
    duplicateItem,
    replaceCart,
    clearCart,
  } = useOrderCart();

  const [fullName, setFullName] = useState('');
  const [brandName, setBrandName] = useState('');
  const [industry, setIndustry] = useState('');
  const [contact, setContact] = useState('');
  const [serviceType, setServiceType] = useState<OrderServiceType>('طراحی لوگو');
  const [visualStyle, setVisualStyle] = useState<string>(ORDER_VISUAL_STYLES[0]);
  const [budget, setBudget] = useState<string>(BUDGET_OPTIONS[1]);
  const [deadline, setDeadline] = useState<string>(DEADLINE_OPTIONS[1].value);
  const [referenceUrl, setReferenceUrl] = useState('');
  const [brief, setBrief] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [editingCartItemId, setEditingCartItemId] = useState<string | null>(null);
  const [addedToCartNotice, setAddedToCartNotice] = useState(false);
  const [confirmationOrder, setConfirmationOrder] = useState<SubmittedOrderRecord | null>(null);
  const [copiedKey, setCopiedKey] = useState<string | null>(null);
  const [recentOrders, setRecentOrders] = useState<SubmittedOrderRecord[]>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? (JSON.parse(raw) as SubmittedOrderRecord[]) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    if (!prefill) return;
    setServiceType(prefill.serviceType);
    if (prefill.budget && BUDGET_OPTIONS.includes(prefill.budget)) {
      setBudget(prefill.budget);
    }
    if (prefill.referenceNote) {
      setBrief((prev) => {
        const prefix = `الهام‌گرفته از: ${prefill.referenceNote}`;
        if (prev.includes(prefix)) return prev;
        return prev.trim() ? `${prefix}\n${prev}` : `${prefix}\n`;
      });
    }
  }, [prefill]);

  const whatsappMessage = useMemo(() => {
    const cartSummaryLines =
      cartItems.length > 0
        ? [
            '',
            `اقلام داخل سبد سفارش (${toPersianDigits(cartCount)} محصول):`,
            ...cartItems.map(
              (item, idx) =>
                `${toPersianDigits(idx + 1)}. ${item.title} (${item.serviceType}) — تعداد: ${toPersianDigits(item.quantity)} — سبک: ${item.visualStyle} — تحویل: ${item.deadline} — برآورد: ${formatPriceMillion(getCartItemTotalMillion(item))}${item.notes ? ` — یادداشت: ${item.notes}` : ''}`
            ),
            `جمع کل برآوردی سبد: ${formatPriceMillion(cartTotalMillion)}`,
          ]
        : [
            `نوع خدمت: ${serviceType}`,
            `سبک بصری مدنظر: ${visualStyle}`,
            `بودجه پیشنهادی: ${budget}`,
            `زمان تحویل مدنظر: ${deadline}`,
          ];

    const lines = [
      `سلام وقت بخیر، درخواست ثبت سفارش طراحی در ${STUDIO_CONTACT.brandName} را دارم:`,
      '',
      `نام و نام خانوادگی: ${fullName.trim() || 'مشخص نشده'}`,
      `نام برند / کسب‌وکار: ${brandName.trim() || 'مشخص نشده'}`,
      `حوزه فعالیت: ${industry.trim() || 'مشخص نشده'}`,
      `راه ارتباطی: ${contact.trim() || 'مشخص نشده'}`,
      ...cartSummaryLines,
      ...(referenceUrl.trim() ? [`لینک پیج / نمونه الهام‌بخش: ${referenceUrl.trim()}`] : []),
      `توضیحات کلی پروژه: ${brief.trim() || 'مطابق جزئیات ثبت‌شده در سبد سفارش.'}`,
    ];
    return lines.join('\n');
  }, [
    cartItems,
    cartCount,
    cartTotalMillion,
    fullName,
    brandName,
    industry,
    contact,
    serviceType,
    visualStyle,
    budget,
    deadline,
    referenceUrl,
    brief,
  ]);

  const whatsappHref = useMemo(() => {
    return `https://wa.me/${STUDIO_CONTACT.whatsappNumberInternational}?text=${encodeURIComponent(
      whatsappMessage
    )}`;
  }, [whatsappMessage]);

  const handleCopyText = async (text: string, key: string) => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopiedKey(key);
    window.setTimeout(() => {
      setCopiedKey((current) => (current === key ? null : current));
    }, 2200);
  };

  const handleAddFormItemToCart = () => {
    const createdList = addItem({
      title: brandName.trim() ? `${serviceType} — ${brandName.trim()}` : serviceType,
      serviceType,
      visualStyle,
      deadline,
      brandName: brandName.trim(),
      notes: brief.trim(),
      referenceProject: prefill?.referenceNote,
    });
    if (createdList.length > 0) {
      setEditingCartItemId(createdList[0].id);
    }
    setAddedToCartNotice(true);
    setBrief('');
    if (errors.brief) setErrors((prev) => ({ ...prev, brief: '' }));
    window.setTimeout(() => setAddedToCartNotice(false), 2400);
  };

  const handleRestoreOrderToCart = (ord: SubmittedOrderRecord) => {
    const itemsToRestore =
      ord.items && ord.items.length > 0
        ? ord.items.map((it) => ({ ...it }))
        : [
            createCartItem({
              title: ord.brandName ? `${ord.serviceType} — ${ord.brandName}` : ord.serviceType,
              serviceType: ord.serviceType,
              visualStyle: ord.visualStyle,
              deadline: ord.deadline,
              brandName: ord.brandName || '',
              notes: ord.brief,
            }),
          ];

    replaceCart(itemsToRestore);
    if (itemsToRestore.length > 0) {
      setEditingCartItemId(itemsToRestore[0].id);
    }
    if (!fullName.trim()) setFullName(ord.fullName);
    if (!contact.trim()) setContact(ord.contact);
    if (!brandName.trim() && ord.brandName) setBrandName(ord.brandName);
    if (!industry.trim() && ord.industry) setIndustry(ord.industry);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const validateForm = () => {
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) {
      nextErrors.fullName = 'لطفاً نام و نام خانوادگی خود را وارد کنید.';
    }
    if (contact.trim().length < 4) {
      nextErrors.contact = 'لطفاً شماره تماس یا آیدی تلگرام/واتس‌اپ معتبر وارد کنید.';
    }
    if (cartItems.length === 0 && brief.trim().length < 10) {
      nextErrors.brief =
        'لطفاً توضیح کوتاهی (۱۰ کاراکتر) درباره پروژه بنویسید یا ابتدا محصولی به سبد سفارش اضافه کنید.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    const finalItems: CartItem[] =
      cartItems.length > 0
        ? cartItems
        : [
            createCartItem({
              title: brandName.trim() ? `${serviceType} — ${brandName.trim()}` : serviceType,
              serviceType,
              visualStyle,
              deadline,
              brandName: brandName.trim(),
              notes: brief.trim(),
              referenceProject: prefill?.referenceNote,
            }),
          ];

    const finalTotal =
      Math.round(
        finalItems.reduce((acc, item) => acc + getCartItemTotalMillion(item), 0) * 10
      ) / 10;

    const newRecord: SubmittedOrderRecord = {
      trackingCode: generateTrackingCode(),
      fullName: fullName.trim(),
      brandName: brandName.trim() || undefined,
      industry: industry.trim() || undefined,
      contact: contact.trim(),
      serviceType: finalItems[0].serviceType,
      visualStyle: finalItems[0].visualStyle,
      budget:
        cartItems.length > 0 ? `${formatPriceMillion(finalTotal)} (برآورد سبد)` : budget,
      deadline: finalItems[0].deadline,
      referenceUrl: referenceUrl.trim() || undefined,
      brief:
        brief.trim() ||
        finalItems.map((i) => `${i.title}${i.notes ? `: ${i.notes}` : ''}`).join(' | '),
      items: finalItems,
      totalMillion: finalTotal,
      createdAt: new Date().toLocaleDateString('fa-IR', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
    };

    const updatedOrders = [newRecord, ...recentOrders].slice(0, 5);
    setRecentOrders(updatedOrders);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedOrders));
    } catch {
      // Ignore storage errors gracefully
    }

    setConfirmationOrder(newRecord);
    clearCart();
    setFullName('');
    setBrandName('');
    setIndustry('');
    setContact('');
    setReferenceUrl('');
    setBrief('');
    setErrors({});
    setEditingCartItemId(null);
    onClearPrefill();
  };

  const confirmationWhatsappHref = confirmationOrder
    ? `https://wa.me/${STUDIO_CONTACT.whatsappNumberInternational}?text=${encodeURIComponent(
        `سلام وقت بخیر، سفارش خود را با کد پیگیری ${confirmationOrder.trackingCode} در سایت ${STUDIO_CONTACT.brandName} ثبت کردم.\nتعداد اقلام: ${toPersianDigits(confirmationOrder.items?.reduce((s, i) => s + i.quantity, 0) || 1)}\nمبلغ برآوردی: ${confirmationOrder.budget}\nنام: ${confirmationOrder.fullName}`
      )}`
    : whatsappHref;

  return (
    <section id="order" className="mx-auto max-w-7xl px-5 py-12 sm:px-8 lg:py-16">
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-10">
        {/* Right Column: Interactive Editable Shopping Cart + Recent Orders */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          <div>
            <p className="text-sm font-bold text-[#27286A]/65">سبد سفارش و شروع همکاری</p>
            <h2 className="mt-2 text-2xl font-black tracking-tight text-[#27286A] sm:text-4xl">
              سبد خرید و بریف آنلاین پروژه
            </h2>
            <p className="mt-3 text-sm leading-7 text-[#27286A]/75">
              تمامی خدمات و پکیج‌های انتخاب‌شده در این سبد نمایش داده می‌شوند. می‌توانید نوع خدمت،
              سبک بصری، زمان تحویل، تعداد و توضیحات هر محصول را همین‌جا ویرایش کنید.
            </p>
          </div>

          {/* Interactive Editable Order Cart Panel */}
          <div className="editorial-card overflow-hidden rounded-2xl shadow-[0_18px_40px_-24px_rgba(39,40,106,0.22)]">
            <div className="flex items-center justify-between border-b border-[#27286A]/15 bg-[#27286A] px-5 py-4 text-[#FBF7F4]">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#D5D7F8]" aria-hidden="true" />
                <div>
                  <h3 className="text-sm font-black text-[#FBF7F4]">
                    سبد سفارش شما ({toPersianDigits(cartCount)} محصول)
                  </h3>
                  <p className="text-[11px] text-[#D5D7F8]/85">
                    امکان ویرایش تک‌تک محصولات پیش از ثبت نهایی
                  </p>
                </div>
              </div>

              {cartItems.length > 0 && (
                <button
                  type="button"
                  onClick={clearCart}
                  className="cursor-pointer rounded-lg border border-[#FBF7F4]/25 px-2.5 py-1 text-[11px] font-bold text-[#FBF7F4]/85 transition-colors hover:border-[#D5D7F8] hover:text-[#D5D7F8]"
                >
                  حذف همه
                </button>
              )}
            </div>

            <div className="space-y-3 p-4 sm:p-5">
              {cartItems.length === 0 ? (
                <div className="rounded-xl border border-dashed border-[#27286A]/25 bg-[#F3ECE7]/60 p-5 text-center">
                  <p className="text-xs font-extrabold text-[#27286A]">
                    سبد سفارش شما در حال حاضر خالی است
                  </p>
                  <p className="mt-1.5 text-[11px] leading-6 text-[#27286A]/70">
                    از فرم کنار می‌توانید خدمات را یکی‌یکی با دکمه «افزودن این مورد به سبد» اضافه
                    کنید یا یک‌جا سفارش تکی ثبت نمایید.
                  </p>
                </div>
              ) : (
                cartItems.map((item) => {
                  const isEditing = editingCartItemId === item.id;
                  const itemTotal = getCartItemTotalMillion(item);
                  return (
                    <div
                      key={item.id}
                      className="rounded-xl border border-[#27286A]/18 bg-[#FBF7F4] p-3.5"
                    >
                      <div className="flex items-start justify-between gap-2.5">
                        <div className="min-w-0 flex-1">
                          <div className="text-[11px] font-bold text-[#27286A]/65">
                            {item.serviceType} · {item.visualStyle}
                          </div>
                          <h4 className="mt-0.5 text-sm font-extrabold text-[#27286A]">
                            {item.title}
                          </h4>
                          <div className="mt-1 text-[11px] text-[#27286A]/70">
                            تحویل: {item.deadline}
                            {item.brandName ? ` · برند: ${item.brandName}` : ''}
                          </div>
                          {item.notes && !isEditing && (
                            <p className="mt-1.5 rounded-lg bg-[#27286A]/[0.05] px-2.5 py-1 text-[11px] text-[#27286A]/80">
                              {item.notes}
                            </p>
                          )}
                        </div>

                        <div className="shrink-0 text-left">
                          <div className="text-xs font-black text-[#27286A] tabular-nums">
                            {formatPriceMillion(itemTotal)}
                          </div>
                        </div>
                      </div>

                      {/* Item Controls: Quantity + Edit + Duplicate + Remove */}
                      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#27286A]/10 pt-2.5">
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => updateItem(item.id, { quantity: item.quantity - 1 })}
                            disabled={item.quantity <= 1}
                            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-[#27286A]/20 bg-white text-[#27286A] hover:bg-[#D5D7F8]/60 disabled:cursor-not-allowed disabled:opacity-40"
                            aria-label="کاهش تعداد"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="min-w-[24px] text-center text-xs font-extrabold text-[#27286A] tabular-nums">
                            {toPersianDigits(item.quantity)}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateItem(item.id, { quantity: item.quantity + 1 })}
                            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-[#27286A]/20 bg-white text-[#27286A] hover:bg-[#D5D7F8]/60"
                            aria-label="افزایش تعداد"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => setEditingCartItemId(isEditing ? null : item.id)}
                            className={`inline-flex min-h-[30px] cursor-pointer items-center gap-1 rounded-lg border px-2.5 text-[11px] font-bold transition-colors ${
                              isEditing
                                ? 'border-[#27286A] bg-[#27286A] text-[#FBF7F4]'
                                : 'border-[#27286A]/25 bg-white text-[#27286A] hover:bg-[#D5D7F8]/60'
                            }`}
                          >
                            {isEditing ? (
                              <>
                                <Check className="h-3.5 w-3.5" />
                                <span>ذخیره</span>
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
                            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-[#27286A]/20 bg-white text-[#27286A] hover:bg-[#D5D7F8]/60"
                            aria-label="کپی محصول"
                          >
                            <Copy className="h-3.5 w-3.5" />
                          </button>

                          <button
                            type="button"
                            onClick={() => removeItem(item.id)}
                            title="حذف محصول"
                            className="inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg border border-rose-700/20 bg-rose-50 text-rose-700 hover:bg-rose-700 hover:text-white"
                            aria-label="حذف محصول"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>

                      {/* Expanded Inline Product Editor */}
                      {isEditing && (
                        <div className="mt-3 space-y-2.5 rounded-xl border border-[#27286A]/20 bg-[#F3ECE7]/85 p-3">
                          <div>
                            <label className="mb-1 block text-[11px] font-bold text-[#27286A]">
                              عنوان محصول / سفارش
                            </label>
                            <input
                              type="text"
                              value={item.title}
                              onChange={(e) => updateItem(item.id, { title: e.target.value })}
                              className="studio-input min-h-[36px] w-full rounded-lg px-3 text-xs font-semibold"
                            />
                          </div>

                          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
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
                                onChange={(e) =>
                                  updateItem(item.id, { visualStyle: e.target.value })
                                }
                                className="studio-input min-h-[36px] w-full rounded-lg px-2.5 text-xs"
                              >
                                {ORDER_VISUAL_STYLES.map((st) => (
                                  <option key={st} value={st}>
                                    {st}
                                  </option>
                                ))}
                              </select>
                            </div>
                          </div>

                          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                            <div>
                              <label className="mb-1 block text-[11px] font-bold text-[#27286A]">
                                زمان تحویل
                              </label>
                              <select
                                value={item.deadline}
                                onChange={(e) =>
                                  updateItem(item.id, { deadline: e.target.value })
                                }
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
                                نام برند
                              </label>
                              <input
                                type="text"
                                value={item.brandName}
                                onChange={(e) =>
                                  updateItem(item.id, { brandName: e.target.value })
                                }
                                placeholder="نام برند..."
                                className="studio-input min-h-[36px] w-full rounded-lg px-3 text-xs"
                              />
                            </div>
                          </div>

                          <div>
                            <label className="mb-1 block text-[11px] font-bold text-[#27286A]">
                              توضیحات اختصاصی این محصول
                            </label>
                            <textarea
                              rows={2}
                              value={item.notes}
                              onChange={(e) => updateItem(item.id, { notes: e.target.value })}
                              placeholder="نکات رنگ‌بندی، ابعاد چاپ یا پیام دلخواه..."
                              className="studio-input w-full rounded-lg p-2 text-xs leading-5"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })
              )}

              {/* Cart Totals & Payment Milestone Summary */}
              <div className="rounded-xl bg-[#27286A] p-4 text-[#FBF7F4]">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-[#FBF7F4]/75">
                    {cartItems.length > 0 ? 'جمع کل برآوردی سبد:' : 'خدمت فعلی فرم:'}
                  </span>
                  <span className="text-sm font-black text-[#D5D7F8] tabular-nums">
                    {cartItems.length > 0 ? formatPriceMillion(cartTotalMillion) : budget}
                  </span>
                </div>
                {cartItems.length > 0 && (
                  <div className="mt-1.5 flex items-center justify-between border-t border-[#FBF7F4]/15 pt-2 text-[11px] text-[#FBF7F4]/80">
                    <span>پیش‌پرداخت شروع کار (۵۰٪):</span>
                    <span className="font-bold text-[#FBF7F4] tabular-nums">
                      {formatPriceMillion(cartTotalMillion / 2)}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Studio Guarantee Note */}
          <div className="editorial-card flex items-start gap-3 rounded-2xl p-4">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#27286A]" aria-hidden="true" />
            <div className="text-xs leading-6 text-[#27286A]/80">
              <span className="font-extrabold text-[#27286A]">تضمین محرمانگی و مالکیت: </span>
              تمامی فایل‌های بریف و ایده‌های تجاری شما محرمانه باقی می‌ماند و کل فایل‌های لایه‌باز و
              چاپی به نام شما تحویل داده می‌شود.
            </div>
          </div>

          {/* Local Saved Recent Orders with Restore-to-Cart Edit Button */}
          {recentOrders.length > 0 && (
            <div className="editorial-card rounded-2xl p-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="text-xs font-extrabold text-[#27286A]">
                  سفارش‌های ثبت‌شده اخیر شما
                </h3>
                <span className="text-xs font-semibold text-[#27286A]/60 tabular-nums">
                  {toPersianDigits(recentOrders.length)} مورد
                </span>
              </div>
              <div className="mt-3 space-y-3">
                {recentOrders.slice(0, 3).map((ord) => (
                  <div
                    key={ord.trackingCode}
                    className="space-y-2 border-t border-[#27286A]/12 pt-3 text-xs"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <p className="truncate font-bold text-[#27286A]">
                          {ord.items && ord.items.length > 1
                            ? `${ord.items[0].title} و ${toPersianDigits(ord.items.length - 1)} محصول دیگر`
                            : ord.items?.[0]?.title || ord.serviceType}
                        </p>
                        <p className="text-[#27286A]/65">
                          <span className="font-mono-abyssal tabular-nums">{ord.trackingCode}</span>{' '}
                          · {ord.createdAt}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleCopyText(ord.trackingCode, ord.trackingCode)}
                        className="inline-flex min-h-[30px] shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg border border-[#27286A]/20 bg-[#FBF7F4] px-2.5 text-[11px] font-bold text-[#27286A] transition-colors hover:bg-[#27286A] hover:text-[#FBF7F4]"
                      >
                        {copiedKey === ord.trackingCode ? (
                          <>
                            <Check className="h-3 w-3" />
                            <span>کپی شد</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3 w-3" />
                            <span>کپی کد</span>
                          </>
                        )}
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleRestoreOrderToCart(ord)}
                      className="inline-flex min-h-[32px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg border border-[#27286A]/25 bg-[#D5D7F8]/40 px-3 text-[11px] font-bold text-[#27286A] transition-colors hover:bg-[#D5D7F8]"
                    >
                      <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>بازگردانی به سبد و ویرایش محصولات</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Left Column: Editorial Order Dossier Form with Official Studio Crest */}
        <div className="lg:col-span-7">
          <form
            onSubmit={handleSubmit}
            noValidate
            className="editorial-card rounded-2xl p-6 shadow-[0_18px_40px_-24px_rgba(39,40,106,0.2)] sm:p-8"
          >
            {/* Official Studio Order Dossier Header with Logo */}
            <div className="mb-6 flex items-center justify-between gap-4 border-b border-[#27286A]/12 pb-5">
              <div className="flex items-center gap-3.5">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#27286A] p-2">
                  <img
                    src="/assets/aistudio/logo_edman_dd12eab9.png"
                    alt="لوگو ادمان گرافیک"
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <h3 className="text-base font-bold text-[#27286A]">
                    مشخصات کارفرما و افزودن محصول به سبد
                  </h3>
                  <p className="text-xs text-[#27286A]/65">
                    استودیو طراحی {STUDIO_CONTACT.brandName} · پاسخ‌گویی در کمتر از ۲ ساعت
                  </p>
                </div>
              </div>
            </div>

            {/* Active Prefill Notice */}
            {(prefill?.referenceNote || prefill?.budget) && (
              <div className="mb-6 flex items-center justify-between gap-3 rounded-xl border border-[#27286A]/25 bg-[#D5D7F8]/45 px-4 py-3 text-xs text-[#27286A]">
                <div className="min-w-0">
                  <span className="font-extrabold">پیش‌تنظیم از صفحه قبلی: </span>
                  <span className="font-medium">
                    {prefill.referenceNote || prefill.serviceType}
                    {prefill.budget ? ` (${prefill.budget})` : ''}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={onClearPrefill}
                  className="inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap rounded-lg px-2 py-1 font-bold text-[#27286A] transition-colors hover:bg-[#27286A]/10"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>پاک کردن</span>
                </button>
              </div>
            )}

            {addedToCartNotice && (
              <div className="mb-5 flex items-center gap-2 rounded-xl border border-[#27286A] bg-[#27286A] px-4 py-3 text-xs font-bold text-[#FBF7F4]">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#D5D7F8]" aria-hidden="true" />
                <span>
                  محصول جدید به سبد سفارش شما اضافه شد! می‌توانید آن را در ستون سبد خرید ویرایش
                  کنید یا مورد دیگری بیفزایید.
                </span>
              </div>
            )}

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              {/* Full Name */}
              <div>
                <label
                  htmlFor="order-fullname"
                  className="mb-2 block text-xs font-bold text-[#27286A] sm:text-sm"
                >
                  نام و نام خانوادگی <span className="text-rose-700">*</span>
                </label>
                <input
                  id="order-fullname"
                  type="text"
                  value={fullName}
                  onChange={(e) => {
                    setFullName(e.target.value);
                    if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: '' }));
                  }}
                  placeholder="مثلاً: سارا محمدی"
                  className="studio-input min-h-[46px] w-full rounded-xl px-4 text-sm placeholder:text-[#27286A]/40"
                  aria-invalid={Boolean(errors.fullName)}
                />
                {errors.fullName && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-rose-700">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.fullName}</span>
                  </p>
                )}
              </div>

              {/* Phone / Telegram / WhatsApp ID */}
              <div>
                <label
                  htmlFor="order-contact"
                  className="mb-2 block text-xs font-bold text-[#27286A] sm:text-sm"
                >
                  شماره تماس یا آیدی تلگرام / واتس‌اپ <span className="text-rose-700">*</span>
                </label>
                <input
                  id="order-contact"
                  type="text"
                  dir="auto"
                  value={contact}
                  onChange={(e) => {
                    setContact(e.target.value);
                    if (errors.contact) setErrors((prev) => ({ ...prev, contact: '' }));
                  }}
                  placeholder="۰۹۱۲۳۴۵۶۷۸۹ یا @username"
                  className="studio-input min-h-[46px] w-full rounded-xl px-4 text-sm placeholder:text-[#27286A]/40"
                  aria-invalid={Boolean(errors.contact)}
                />
                {errors.contact && (
                  <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-rose-700">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.contact}</span>
                  </p>
                )}
              </div>

              {/* Brand Name */}
              <div>
                <label
                  htmlFor="order-brand"
                  className="mb-2 block text-xs font-bold text-[#27286A] sm:text-sm"
                >
                  نام برند یا شرکت
                </label>
                <input
                  id="order-brand"
                  type="text"
                  value={brandName}
                  onChange={(e) => setBrandName(e.target.value)}
                  placeholder="مثلاً: برشته‌کاری کایروس"
                  className="studio-input min-h-[46px] w-full rounded-xl px-4 text-sm placeholder:text-[#27286A]/40"
                />
              </div>

              {/* Industry */}
              <div>
                <label
                  htmlFor="order-industry"
                  className="mb-2 block text-xs font-bold text-[#27286A] sm:text-sm"
                >
                  حوزه فعالیت کسب‌وکار
                </label>
                <input
                  id="order-industry"
                  type="text"
                  value={industry}
                  onChange={(e) => setIndustry(e.target.value)}
                  placeholder="مثلاً: پوشاک، کافه، معماری، آرایشی..."
                  className="studio-input min-h-[46px] w-full rounded-xl px-4 text-sm placeholder:text-[#27286A]/40"
                />
              </div>
            </div>

            {/* Project Type Dropdown */}
            <div className="mt-5">
              <label
                htmlFor="order-service"
                className="mb-2 block text-xs font-bold text-[#27286A] sm:text-sm"
              >
                نوع خدمت مورد نظر
              </label>
              <select
                id="order-service"
                value={serviceType}
                onChange={(e) => setServiceType(e.target.value as OrderServiceType)}
                className="studio-input min-h-[46px] w-full cursor-pointer rounded-xl px-4 text-sm font-medium"
              >
                {ORDER_SERVICE_OPTIONS.map((option) => (
                  <option key={option} value={option} className="bg-[#FBF7F4] text-[#27286A]">
                    {option}
                  </option>
                ))}
              </select>
            </div>

            {/* Visual Style Selector */}
            <div className="mt-5">
              <span className="mb-2 block text-xs font-bold text-[#27286A] sm:text-sm">
                سبک بصری دلخواه برند
              </span>
              <div
                className="flex flex-wrap gap-2"
                role="radiogroup"
                aria-label="انتخاب سبک بصری دلخواه"
              >
                {ORDER_VISUAL_STYLES.map((styleName) => {
                  const isSelected = visualStyle === styleName;
                  return (
                    <button
                      key={styleName}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setVisualStyle(styleName)}
                      className={`min-h-[38px] shrink-0 cursor-pointer whitespace-nowrap rounded-xl border-[1.5px] px-3.5 py-1.5 text-xs font-bold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#27286A] ${
                        isSelected
                          ? 'border-[#27286A] bg-[#D5D7F8]/75 text-[#27286A]'
                          : 'border-[#27286A]/20 bg-[#FBF7F4]/80 text-[#27286A] hover:border-[#27286A]/50'
                      }`}
                    >
                      {styleName}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Estimated Budget Selector */}
            <div className="mt-5">
              <span className="mb-2 block text-xs font-bold text-[#27286A] sm:text-sm">
                بودجه پیشنهادی
              </span>
              <div
                className="flex flex-wrap gap-2"
                role="radiogroup"
                aria-label="انتخاب بودجه پیشنهادی"
              >
                {BUDGET_OPTIONS.map((option) => {
                  const isSelected = budget === option;
                  return (
                    <button
                      key={option}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setBudget(option)}
                      className={`min-h-[40px] shrink-0 cursor-pointer whitespace-nowrap rounded-xl border-[1.5px] px-3.5 py-2 text-xs font-bold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#27286A] ${
                        isSelected
                          ? 'border-[#27286A] bg-[#27286A] text-[#FBF7F4]'
                          : 'border-[#27286A]/20 bg-[#FBF7F4]/80 text-[#27286A] hover:border-[#27286A]/50 hover:bg-[#D5D7F8]/45'
                      }`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Deadline / Urgency Selector */}
            <div className="mt-5">
              <span className="mb-2 block text-xs font-bold text-[#27286A] sm:text-sm">
                زمان تحویل مدنظر
              </span>
              <div
                className="grid grid-cols-1 gap-2.5 sm:grid-cols-3"
                role="radiogroup"
                aria-label="انتخاب زمان تحویل مدنظر"
              >
                {DEADLINE_OPTIONS.map((opt) => {
                  const isSelected = deadline === opt.value;
                  return (
                    <button
                      key={opt.value}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      onClick={() => setDeadline(opt.value)}
                      className={`flex min-h-[54px] cursor-pointer flex-col items-start justify-center rounded-xl border-[1.5px] px-4 py-2.5 text-right transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-[#27286A] ${
                        isSelected
                          ? 'border-[#27286A] bg-[#D5D7F8]/65 text-[#27286A]'
                          : 'border-[#27286A]/20 bg-[#FBF7F4]/80 text-[#27286A] hover:border-[#27286A]/50'
                      }`}
                    >
                      <span className="text-xs font-extrabold">{opt.label}</span>
                      <span className="mt-0.5 text-[11px] text-[#27286A]/70">{opt.hint}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Reference Link */}
            <div className="mt-5">
              <label
                htmlFor="order-reference-url"
                className="mb-2 block text-xs font-bold text-[#27286A] sm:text-sm"
              >
                لینک وب‌سایت، پیج اینستاگرام یا نمونه الهام‌بخش (اختیاری)
              </label>
              <input
                id="order-reference-url"
                type="text"
                dir="ltr"
                value={referenceUrl}
                onChange={(e) => setReferenceUrl(e.target.value)}
                placeholder="https://instagram.com/yourbrand"
                className="studio-input min-h-[44px] w-full rounded-xl px-4 text-left text-xs placeholder:text-[#27286A]/40 sm:text-sm"
              />
            </div>

            {/* Project Brief Textarea */}
            <div className="mt-5">
              <label
                htmlFor="order-brief"
                className="mb-2 block text-xs font-bold text-[#27286A] sm:text-sm"
              >
                توضیحات پروژه و خواسته‌های کلیدی{' '}
                {cartItems.length === 0 && <span className="text-rose-700">*</span>}
              </label>
              <textarea
                id="order-brief"
                rows={4}
                value={brief}
                onChange={(e) => {
                  setBrief(e.target.value);
                  if (errors.brief) setErrors((prev) => ({ ...prev, brief: '' }));
                }}
                placeholder="درباره مخاطبان هدف، رنگ‌های پیشنهادی، پیام اصلی برند یا جزئیات فنی پروژه بنویسید..."
                className="studio-input w-full resize-y rounded-xl p-4 text-sm leading-7 placeholder:text-[#27286A]/40"
                aria-invalid={Boolean(errors.brief)}
              />
              {errors.brief && (
                <p className="mt-1.5 flex items-center gap-1.5 text-xs font-semibold text-rose-700">
                  <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{errors.brief}</span>
                </p>
              )}
            </div>

            {/* Add-to-Cart + Checkout Actions */}
            <div className="mt-7 flex flex-col gap-3">
              <button
                type="button"
                onClick={handleAddFormItemToCart}
                className="btn-sand-outline inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl px-5 py-2.5 text-xs font-extrabold sm:text-sm"
              >
                <Plus className="h-4 w-4" aria-hidden="true" />
                <span>افزودن این مورد به سبد سفارش (برای ثبت چند محصول هم‌زمان)</span>
              </button>

              <div className="flex flex-col gap-3 sm:flex-row">
                <button
                  type="submit"
                  className="btn-ink inline-flex min-h-[48px] flex-1 cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-xl px-6 py-3 text-sm font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#27286A]"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>
                    {cartItems.length > 0
                      ? `ثبت نهایی سبد سفارش (${toPersianDigits(cartCount)} محصول)`
                      : 'ثبت نهایی سفارش'}
                  </span>
                </button>

                <a
                  href={whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl border-[1.5px] border-[#27286A] bg-[#D5D7F8]/75 px-5 py-3 text-sm font-extrabold text-[#27286A] transition-colors duration-200 hover:bg-[#D5D7F8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#27286A]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>ارسال مستقیم به واتس‌اپ</span>
                </a>
              </div>
            </div>

            <div className="mt-3 flex items-center justify-between gap-2 text-xs text-[#27286A]/65">
              <span>اطلاعات شما به‌صورت محرمانه صرفاً جهت برآورد پروژه استفاده می‌شود.</span>
              <button
                type="button"
                onClick={() => handleCopyText(whatsappMessage, 'wa-brief')}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1 whitespace-nowrap font-bold text-[#27286A] transition-opacity hover:opacity-70"
              >
                {copiedKey === 'wa-brief' ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>متن پیام کپی شد!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>کپی متن پیام</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Royal Indigo (#27286A) Confirmation Modal with Itemized Products & Edit-Back Option */}
      {confirmationOrder && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#181948]/80 p-4 backdrop-blur-md"
          role="dialog"
          aria-modal="true"
          aria-labelledby="order-success-title"
          onClick={() => setConfirmationOrder(null)}
        >
          <div
            className="ink-panel relative max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl p-6 shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setConfirmationOrder(null)}
              className="absolute left-4 top-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#FBF7F4]/20 text-[#FBF7F4]/75 transition-colors hover:border-[#D5D7F8] hover:text-[#D5D7F8]"
              aria-label="بستن پنجره تایید"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D5D7F8]/35 bg-[#D5D7F8]/15 text-[#D5D7F8]">
                <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
              </div>
              <img
                src="/assets/aistudio/logo_edman_dd12eab9.png"
                alt="لوگو ادمان گرافیک"
                className="h-11 w-11 object-contain"
              />
            </div>

            <h3 id="order-success-title" className="mt-4 text-xl font-black text-[#FBF7F4]">
              سفارش شما با موفقیت ثبت شد
            </h3>
            <p className="mt-2 text-sm leading-7 text-[#FBF7F4]/80">
              ممنون {confirmationOrder.fullName} عزیز! سفارش شما ثبت شد و به‌زودی با شما تماس
              می‌گیریم.
            </p>

            {/* Tracking Code Box */}
            <div className="mt-5 flex items-center justify-between gap-3 rounded-xl border border-[#D5D7F8]/35 bg-[#FBF7F4]/10 px-4 py-3.5">
              <div>
                <div className="text-[11px] text-[#FBF7F4]/70">کد پیگیری اختصاصی شما</div>
                <div
                  dir="ltr"
                  className="font-mono-abyssal mt-0.5 text-lg font-extrabold tracking-wider text-[#FBF7F4] tabular-nums"
                >
                  {confirmationOrder.trackingCode}
                </div>
              </div>
              <button
                type="button"
                onClick={() =>
                  handleCopyText(confirmationOrder.trackingCode, 'modal-tracking')
                }
                className="inline-flex min-h-[38px] shrink-0 cursor-pointer items-center gap-1.5 whitespace-nowrap rounded-lg bg-[#FBF7F4] px-3 text-xs font-extrabold text-[#27286A] transition-colors hover:bg-[#D5D7F8]"
              >
                {copiedKey === 'modal-tracking' ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    <span>کپی شد!</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>کپی کد</span>
                  </>
                )}
              </button>
            </div>

            {/* Ordered Items List */}
            {confirmationOrder.items && confirmationOrder.items.length > 0 && (
              <div className="mt-5 space-y-2 border-t border-[#FBF7F4]/15 pt-4">
                <div className="text-xs font-bold text-[#D5D7F8]">محصولات ثبت‌شده در این سفارش:</div>
                {confirmationOrder.items.map((it) => (
                  <div
                    key={it.id}
                    className="flex items-center justify-between gap-2 rounded-lg bg-[#FBF7F4]/[0.07] px-3 py-2 text-xs"
                  >
                    <div className="min-w-0">
                      <div className="truncate font-bold text-[#FBF7F4]">
                        {it.title} × {toPersianDigits(it.quantity)}
                      </div>
                      <div className="text-[11px] text-[#FBF7F4]/70">
                        {it.serviceType} · {it.visualStyle}
                      </div>
                    </div>
                    <span className="shrink-0 font-bold text-[#D5D7F8] tabular-nums">
                      {formatPriceMillion(getCartItemTotalMillion(it))}
                    </span>
                  </div>
                ))}
              </div>
            )}

            <div className="mt-5 flex flex-col gap-2.5 sm:flex-row">
              <a
                href={confirmationWhatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#D5D7F8] px-4 text-xs font-extrabold text-[#27286A] transition-colors hover:bg-[#FBF7F4]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>پیگیری در واتس‌اپ</span>
              </a>

              <button
                type="button"
                onClick={() => {
                  const target = confirmationOrder;
                  setConfirmationOrder(null);
                  handleRestoreOrderToCart(target);
                }}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-xl border border-[#FBF7F4]/30 px-4 text-xs font-bold text-[#FBF7F4] transition-colors hover:bg-[#FBF7F4]/10"
              >
                <Edit3 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>ویرایش محصولات سفارش</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
