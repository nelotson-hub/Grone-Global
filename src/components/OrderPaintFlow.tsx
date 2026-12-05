import React, { useState } from 'react';
import {
  PaintBucket,
  MessageCircle,
  Trash2,
  Plus,
  Minus,
  Calendar,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import {
  PAINT_FINISHES,
  PAINT_ORDER_KEYS,
  CURATED_SWATCHES,
  SCREEDING_GRADES,
  PaintTypeKey,
  BucketSizeKey,
  OrderCartItem,
  formatNaira,
  BRAND_LOGO_URL,
} from '../data/groneData';
import { buildWhatsAppUrl } from '../config/contactConfig';

interface OrderPaintFlowProps {
  initialPaintType?: PaintTypeKey;
  onOpenInstallmentModal: () => void;
  onOpenContactModal: (subject?: string) => void;
}

export const OrderPaintFlow: React.FC<OrderPaintFlowProps> = ({
  initialPaintType = 'emulsion',
  onOpenInstallmentModal,
  onOpenContactModal,
}) => {
  const todayStr = new Date().toISOString().split('T')[0];

  // Step 1 form states (preserved across Back navigation)
  const [paintType, setPaintType] = useState<PaintTypeKey>(initialPaintType);
  const [colorSpec, setColorSpec] = useState<string>(
    initialPaintType === 'screeding'
      ? 'Ultra-White Interior Acrylic Screeding Putty (GP-INT)'
      : 'Warm Alabaster (GR-101)'
  );
  const [selectedHex, setSelectedHex] = useState<string>(
    initialPaintType === 'screeding' ? '#F9F9F7' : '#F3EFE6'
  );
  const [bucketSize, setBucketSize] = useState<BucketSizeKey>('20L');
  const [quantity, setQuantity] = useState<number>(4);
  const [additionalItems, setAdditionalItems] = useState<OrderCartItem[]>([]);
  const [deliveryAddress, setDeliveryAddress] = useState<string>('');
  const [neededDate, setNeededDate] = useState<string>(todayStr);
  const [step1Error, setStep1Error] = useState<string>('');
  const [customerName, setCustomerName] = useState<string>('');
  const [customerPhone, setCustomerPhone] = useState<string>('');
  const [sent, setSent] = useState<boolean>(false);

  const currentPaintSpec = PAINT_FINISHES[paintType];
  const currentUnitPrice = currentPaintSpec.prices[bucketSize];
  const currentItemSubtotal = currentUnitPrice * quantity;

  const additionalSubtotal = additionalItems.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );

  const totalPaintCost = currentItemSubtotal + additionalSubtotal;
  const grandTotal = totalPaintCost; // no delivery fee is charged

  const handleSelectPaintType = (key: PaintTypeKey) => {
    setPaintType(key);
    if (key === 'screeding') {
      setColorSpec('Ultra-White Interior Acrylic Screeding Putty (GP-INT)');
      setSelectedHex('#F9F9F7');
    } else if (paintType === 'screeding') {
      setColorSpec('Warm Alabaster (GR-101)');
      setSelectedHex('#F3EFE6');
    }
  };

  const handleSelectSwatch = (code: string, name: string, hex: string) => {
    setColorSpec(`${name} (${code})`);
    setSelectedHex(hex);
  };

  const handleAddLineItem = () => {
    if (!colorSpec.trim()) {
      setStep1Error('Please specify a Color & Shade before adding to your multi-item list.');
      return;
    }
    const newItem: OrderCartItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      paintType,
      paintTypeName: currentPaintSpec.name,
      colorSpec: colorSpec.trim(),
      colorHex: selectedHex,
      bucketSize,
      quantity,
      unitPrice: currentUnitPrice,
    };
    setAdditionalItems((prev) => [...prev, newItem]);
    setQuantity(2);
    setStep1Error('');
  };

  const handleRemoveLineItem = (id: string) => {
    setAdditionalItems((prev) => prev.filter((item) => item.id !== id));
  };

  const handleSendOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!colorSpec.trim()) {
      setStep1Error('Please enter your required Color & Shade specification.');
      return;
    }
    if (!deliveryAddress.trim()) {
      setStep1Error('Please provide your full Delivery Location / Street Address.');
      return;
    }
    if (!neededDate) {
      setStep1Error('Please select when you need the paint delivered.');
      return;
    }
    if (!customerName.trim() || customerPhone.replace(/\D/g, '').length < 7) {
      setStep1Error('Please enter your name and a valid phone number so we can confirm your order.');
      return;
    }
    setStep1Error('');
    const lines = [
      `• ${currentPaintSpec.name}, ${colorSpec.trim()}: ${quantity} × ${bucketSize} = ${formatNaira(currentItemSubtotal)}`,
      ...additionalItems.map(
        (i) => `• ${i.paintTypeName}, ${i.colorSpec}: ${i.quantity} × ${i.bucketSize} = ${formatNaira(i.unitPrice * i.quantity)}`
      ),
    ];
    const message = [
      'Hello Grone Global Paints, I would like to place an order.',
      '',
      ...lines,
      `Order total: ${formatNaira(grandTotal)}`,
      '',
      `Deliver to: ${deliveryAddress.trim()}`,
      `Needed by: ${neededDate}`,
      `Name: ${customerName.trim()}`,
      `Phone: ${customerPhone.trim()}`,
      '',
      'Please confirm stock and send payment details.',
    ].join('\n');
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
    setSent(true);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Header & Step Progress Indicator */}
      <div className="mb-8 border-b border-stone-200 pb-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <img
              src={BRAND_LOGO_URL}
              alt="Grone Global Ltd Logo"
              className="h-12 w-12 sm:h-14 sm:w-14 rounded-xl object-contain bg-white border border-stone-200 p-1 shrink-0 shadow-xs"
            />
            <div>
              <p className="text-xs font-semibold text-amber-700">
                Grone Global Ltd · Grone Global Paints Direct Factory Order
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-0.5">
                Order Paint Online: Emulsion, Silk, Acrylic, Oil &amp; Screeding Putty
              </h1>
            </div>
          </div>
          <button
            type="button"
            onClick={onOpenInstallmentModal}
            className="px-4 py-2 text-xs font-semibold text-amber-800 bg-amber-50 hover:bg-amber-100 border border-amber-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            Need Bulk Installmental Payment? (50/30/20 Plan)
          </button>
        </div>

      </div>

      {/* Single-step order: everything goes to Grone Global on WhatsApp; payment details come from the team there */}
      <form onSubmit={handleSendOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-8 space-y-8">
            {step1Error && (
              <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-sm font-medium text-red-700">
                {step1Error}
              </div>
            )}

            {/* 1. Choose Order Category: Order Paint vs Order Screeding & Putty */}
            <div className="bg-white border border-stone-200 rounded-xl p-5 sm:p-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                <div>
                  <h2 className="text-base font-bold text-slate-900">
                    01. Choose What You Want to Order
                  </h2>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Select <strong>Order Paint</strong> (Emulsion, Acrylic, Silk, Oil) or{' '}
                    <strong>Order Screeding &amp; Putty</strong> in 4-Litre or 20-Litre plastic buckets.
                  </p>
                </div>

                {/* Primary 2-Way Toggle: Order Paint vs Order Putty */}
                <div className="inline-flex items-center p-1 bg-stone-100 border border-stone-200 rounded-xl self-start shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      if (paintType === 'screeding') {
                        handleSelectPaintType('emulsion');
                      }
                    }}
                    className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                      paintType !== 'screeding'
                        ? 'bg-slate-900 text-white shadow-xs'
                        : 'text-slate-700 hover:text-slate-900'
                    }`}
                  >
                    Order Paint
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectPaintType('screeding')}
                    className={`px-4 py-2 text-xs font-bold rounded-lg transition-colors cursor-pointer whitespace-nowrap ${
                      paintType === 'screeding'
                        ? 'bg-amber-700 text-white shadow-xs'
                        : 'text-slate-700 hover:text-slate-900'
                    }`}
                  >
                    Order Screeding &amp; Putty
                  </button>
                </div>
              </div>

              {paintType === 'screeding' ? (
                <div className="p-4 sm:p-5 rounded-xl border border-slate-900 bg-slate-900 text-white shadow-md">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <p className="text-[11px] font-mono text-amber-400 font-semibold">
                        SELECTED CATEGORY · WALL PREPARATION &amp; SKIMMING
                      </p>
                      <span className="text-base font-bold">{PAINT_FINISHES.screeding.name}</span>
                    </div>
                    <PaintBucket className="w-5 h-5 shrink-0 text-amber-400" />
                  </div>
                  <p className="text-xs text-stone-300 mt-2 leading-relaxed">
                    {PAINT_FINISHES.screeding.shortNote}
                  </p>
                  <div className="mt-4 pt-3 border-t border-slate-800 text-xs font-mono grid grid-cols-2 gap-3 text-amber-300">
                    <div className="flex flex-col sm:flex-row sm:justify-between tabular-nums">
                      <span>4L Plastic Bucket:</span>
                      <span className="font-bold">{formatNaira(PAINT_FINISHES.screeding.prices['4L'])}</span>
                    </div>
                    <div className="flex flex-col sm:flex-row sm:justify-between tabular-nums">
                      <span>20L Plastic Bucket:</span>
                      <span className="font-bold">{formatNaira(PAINT_FINISHES.screeding.prices['20L'])}</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {PAINT_ORDER_KEYS.filter((k) => k !== 'screeding').map((key) => {
                    const spec = PAINT_FINISHES[key];
                    const isSelected = paintType === key;
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() => handleSelectPaintType(key)}
                        className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex flex-col justify-between ${
                          isSelected
                            ? 'bg-slate-900 text-white border-slate-900 shadow-md'
                            : 'bg-stone-50/70 text-slate-900 border-stone-200 hover:border-stone-400'
                        }`}
                      >
                        <div>
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-sm font-bold">{spec.name}</span>
                            <PaintBucket
                              className={`w-4 h-4 shrink-0 ${
                                isSelected ? 'text-amber-400' : 'text-amber-700'
                              }`}
                            />
                          </div>
                          <p
                            className={`text-xs mt-1 leading-relaxed ${
                              isSelected ? 'text-stone-300' : 'text-slate-600'
                            }`}
                          >
                            {spec.shortNote}
                          </p>
                        </div>

                        <div
                          className={`mt-3.5 pt-3 border-t text-xs font-mono grid grid-cols-2 gap-3 ${
                            isSelected ? 'border-slate-800 text-amber-300' : 'border-stone-200 text-slate-700'
                          }`}
                        >
                          <div className="flex flex-col sm:flex-row sm:justify-between tabular-nums">
                            <span>4L Plastic:</span>
                            <span className="font-bold">{formatNaira(spec.prices['4L'])}</span>
                          </div>
                          <div className="flex flex-col sm:flex-row sm:justify-between tabular-nums">
                            <span>20L Plastic:</span>
                            <span className="font-bold">{formatNaira(spec.prices['20L'])}</span>
                          </div>
                        </div>
                      </button>
                    );
                  })}
                </div>
              )}

              <div className="mt-4 pt-4 border-t border-stone-200 text-xs text-slate-600 flex flex-wrap items-center gap-x-3 gap-y-1">
                <span>
                  <strong className="text-slate-900">Finish:</strong> {currentPaintSpec.sheenLevel}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  <strong className="text-slate-900">Coverage:</strong> {currentPaintSpec.coveragePerLitre}
                </span>
                <span aria-hidden="true">·</span>
                <span>
                  <strong className="text-slate-900">Dry Time:</strong> {currentPaintSpec.dryingTime}
                </span>
              </div>
            </div>

            {/* 2. Color & Shade / Screeding Grade Specification */}
            <div className="bg-white border border-stone-200 rounded-xl p-5 sm:p-6">
              <h2 className="text-base font-bold text-slate-900 mb-1">
                {paintType === 'screeding'
                  ? '02. Screeding & Putty Grade / Finish Specification'
                  : '02. Color & Shade Specification'}
              </h2>
              <p className="text-xs text-slate-500 mb-4">
                {paintType === 'screeding'
                  ? 'Select your preferred Grone Global Screeding & Putty grade below or type any custom wall preparation specification.'
                  : 'Type your exact Color & Shade name/code below or click any Grone Global Paints architectural swatch helper.'}
              </p>

              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-5">
                <div
                  className="w-12 h-11 rounded-lg border border-stone-300 shrink-0 shadow-inner"
                  style={{ backgroundColor: selectedHex }}
                  title={`Selected Specification Preview: ${colorSpec}`}
                />
                <div className="flex-1">
                  <label htmlFor="color-shade-input" className="sr-only">
                    Exact Color, Shade, or Screeding Putty Grade
                  </label>
                  <input
                    id="color-shade-input"
                    type="text"
                    required
                    value={colorSpec}
                    onChange={(e) => setColorSpec(e.target.value)}
                    placeholder={
                      paintType === 'screeding'
                        ? 'Enter screeding putty grade (e.g. Ultra-White Interior Acrylic Putty GP-INT)'
                        : 'Enter exact Color & Shade (e.g. Warm Alabaster GR-101, Brilliant White, or custom RAL code)'
                    }
                    className="w-full px-4 py-2.5 text-sm bg-stone-50 border border-stone-300 rounded-lg text-slate-900 focus:outline-none focus:border-amber-700"
                  />
                </div>
              </div>

              {paintType === 'screeding' ? (
                <>
                  <p className="text-xs font-semibold text-slate-700 mb-2.5">
                    Select Grone Global Screeding &amp; Putty Grade (Click to Apply):
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {SCREEDING_GRADES.map((grade) => {
                      const active = colorSpec.includes(grade.code);
                      return (
                        <button
                          key={grade.code}
                          type="button"
                          onClick={() => handleSelectSwatch(grade.code, grade.name, grade.hex)}
                          className={`flex items-start gap-2.5 p-3 rounded-lg border text-left transition-all cursor-pointer ${
                            active
                              ? 'border-slate-900 bg-stone-100 ring-1 ring-slate-900'
                              : 'border-stone-200 bg-white hover:border-stone-400'
                          }`}
                        >
                          <span
                            className="w-6 h-6 rounded border border-stone-300 shrink-0 mt-0.5"
                            style={{ backgroundColor: grade.hex }}
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-slate-900">{grade.name}</p>
                            <p className="text-[11px] text-slate-500 mt-0.5">
                              {grade.code} · {grade.usage}
                            </p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </>
              ) : (
                <>
                  <p className="text-xs font-semibold text-slate-700 mb-2.5">
                    Interactive Architectural Color Swatch Helpers (Click to Apply):
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2.5">
                    {CURATED_SWATCHES.map((swatch) => {
                      const active = colorSpec.includes(swatch.code) || colorSpec === swatch.name;
                      return (
                        <button
                          key={swatch.code}
                          type="button"
                          onClick={() => handleSelectSwatch(swatch.code, swatch.name, swatch.hex)}
                          className={`flex items-center gap-2.5 p-2 rounded-lg border text-left transition-all cursor-pointer ${
                            active
                              ? 'border-slate-900 bg-stone-100 ring-1 ring-slate-900'
                              : 'border-stone-200 bg-white hover:border-stone-400'
                          }`}
                        >
                          <span
                            className="w-6 h-6 rounded border border-stone-300 shrink-0"
                            style={{ backgroundColor: swatch.hex }}
                          />
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-slate-900 truncate">{swatch.name}</p>
                            <p className="text-[11px] font-mono text-slate-500">{swatch.code}</p>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </>
              )}
            </div>

            {/* 3. Size of Bucket & 4. Quantity */}
            <div className="bg-white border border-stone-200 rounded-xl p-5 sm:p-6">
              <h2 className="text-base font-bold text-slate-900 mb-1">
                03. Size of Plastic Bucket &amp; 04. Quantity
              </h2>
              <p className="text-xs text-slate-500 mb-4">
                Select between 4 Litres (Plastic Bucket) and 20 Litres (Plastic Drum) and set the quantity needed.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                {(['4L', '20L'] as BucketSizeKey[]).map((sizeKey) => {
                  const active = bucketSize === sizeKey;
                  const price = currentPaintSpec.prices[sizeKey];
                  const coverageArea =
                    paintType === 'screeding'
                      ? sizeKey === '4L'
                        ? 'Covers ~4–5 m² (2 skim coats)'
                        : 'Covers ~18–22 m² (2 skim coats)'
                      : sizeKey === '4L'
                      ? 'Covers ~48–55 m²'
                      : 'Covers ~240–280 m²';
                  return (
                    <button
                      key={sizeKey}
                      type="button"
                      onClick={() => setBucketSize(sizeKey)}
                      className={`p-4 rounded-xl border text-left transition-all cursor-pointer flex items-center justify-between gap-2 ${
                        active
                          ? 'bg-slate-900 text-white border-slate-900'
                          : 'bg-stone-50 text-slate-900 border-stone-200 hover:border-stone-400'
                      }`}
                    >
                      <div>
                        <p className="text-sm sm:text-base font-bold">
                          {sizeKey === '4L' ? '4 Litres Plastic Bucket' : '20 Litres Plastic Bucket'}
                        </p>
                        <p className={`text-xs mt-0.5 ${active ? 'text-stone-300' : 'text-slate-500'}`}>
                          {coverageArea} · {currentPaintSpec.name}
                        </p>
                      </div>
                      <div className="text-right shrink-0">
                        <p
                          className={`text-sm sm:text-base font-mono font-bold tabular-nums ${
                            active ? 'text-amber-400' : 'text-slate-900'
                          }`}
                        >
                          {formatNaira(price)}
                        </p>
                        <p className={`text-[11px] ${active ? 'text-stone-400' : 'text-slate-500'}`}>
                          per bucket
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-stone-200">
                <div>
                  <label htmlFor="bucket-qty-input" className="block text-xs font-bold text-slate-800">
                    04. Number of Buckets (Quantity)
                  </label>
                  <p className="text-xs text-slate-500">
                    Adjust quantity or add multiple paint types/colors to your order below.
                  </p>
                </div>

                <div className="flex items-center gap-3">
                  <div className="inline-flex items-center border border-stone-300 rounded-lg bg-white overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="p-2.5 text-slate-700 hover:bg-stone-100 transition-colors cursor-pointer"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <input
                      id="bucket-qty-input"
                      type="number"
                      min={1}
                      max={5000}
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                      className="w-16 text-center text-sm font-mono font-bold tabular-nums text-slate-900 focus:outline-none"
                    />
                    <button
                      type="button"
                      onClick={() => setQuantity((q) => q + 1)}
                      aria-label="Increase quantity"
                      className="p-2.5 text-slate-700 hover:bg-stone-100 transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={handleAddLineItem}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs font-semibold text-slate-900 bg-stone-100 hover:bg-stone-200 border border-stone-300 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    Add Another Paint / Putty Item
                  </button>
                </div>
              </div>

              {additionalItems.length > 0 && (
                <div className="mt-5 pt-4 border-t border-stone-200 space-y-2">
                  <p className="text-xs font-bold text-slate-800">
                    Additional Paint Items in This Order:
                  </p>
                  {additionalItems.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 p-3 rounded-lg bg-stone-50 border border-stone-200 text-xs"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className="w-4 h-4 rounded border border-stone-300 shrink-0"
                          style={{ backgroundColor: item.colorHex }}
                        />
                        <span className="font-semibold text-slate-900 truncate">
                          {item.paintTypeName} ({item.bucketSize})
                        </span>
                        <span aria-hidden="true">·</span>
                        <span className="text-slate-600 truncate">{item.colorSpec}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono font-semibold text-slate-800">
                          Qty: {item.quantity}
                        </span>
                      </div>
                      <div className="flex items-center gap-3 shrink-0">
                        <span className="font-mono font-bold tabular-nums text-slate-900">
                          {formatNaira(item.unitPrice * item.quantity)}
                        </span>
                        <button
                          type="button"
                          onClick={() => handleRemoveLineItem(item.id)}
                          aria-label="Remove item"
                          className="text-red-600 hover:text-red-800 p-1 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 5. Delivery Location & 6. When do you need it? */}
            <div className="bg-white border border-stone-200 rounded-xl p-6 space-y-5">
              <div>
                <h2 className="text-base font-bold text-slate-900 mb-1">
                  05. Delivery Location &amp; 06. Delivery Schedule
                </h2>
                <p className="text-xs text-slate-500">
                  Tell us where and when to deliver your order.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="needed-date-input" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    06. When do you need it? *
                  </label>
                  <div className="relative">
                    <input
                      id="needed-date-input"
                      type="date"
                      required
                      min={todayStr}
                      value={neededDate}
                      onChange={(e) => setNeededDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 text-sm font-mono bg-stone-50 border border-stone-300 rounded-lg text-slate-900 focus:outline-none focus:border-amber-700"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label htmlFor="delivery-address-textarea" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  05. Full Delivery Address / Site Landmark *
                </label>
                <textarea
                  id="delivery-address-textarea"
                  rows={3}
                  required
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  placeholder="Enter plot/house number, street name, estate/landmark, city, and state for Grone Global Paints dispatch..."
                  className="w-full px-3.5 py-2.5 text-sm bg-stone-50 border border-stone-300 rounded-lg text-slate-900 focus:outline-none focus:border-amber-700"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="order-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    07. Your Name *
                  </label>
                  <input
                    id="order-name"
                    required
                    autoComplete="name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3.5 py-2.5 text-sm bg-stone-50 border border-stone-300 rounded-lg text-slate-900 focus:outline-none focus:border-amber-700"
                  />
                </div>
                <div>
                  <label htmlFor="order-phone" className="block text-xs font-semibold text-slate-700 mb-1.5">
                    08. Phone Number *
                  </label>
                  <input
                    id="order-phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="e.g. 0803 123 4567"
                    className="w-full px-3.5 py-2.5 text-sm bg-stone-50 border border-stone-300 rounded-lg text-slate-900 focus:outline-none focus:border-amber-700"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Sticky Live Order Summary & Proceed to Checkout */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 bg-white border border-stone-200 rounded-xl p-6 shadow-xs">
            <div className="border-b border-stone-200 pb-4 mb-4">
              <p className="text-xs font-semibold text-amber-700">Grone Global Paints</p>
              <h3 className="text-lg font-bold text-slate-900">Live Order Summary</h3>
            </div>

            <div className="space-y-3 text-xs">
              <div className="p-3 rounded-lg bg-stone-50 border border-stone-200 space-y-1.5">
                <div className="flex items-center justify-between font-semibold text-slate-900">
                  <span>
                    {currentPaintSpec.name} ({bucketSize})
                  </span>
                  <span className="font-mono tabular-nums">{formatNaira(currentItemSubtotal)}</span>
                </div>
                <div className="flex items-center gap-2 text-slate-600">
                  <span
                    className="w-3.5 h-3.5 rounded border border-stone-300 shrink-0"
                    style={{ backgroundColor: selectedHex }}
                  />
                  <span className="truncate">{colorSpec || 'Shade not specified'}</span>
                </div>
                <p className="text-slate-500 font-mono tabular-nums">
                  {quantity} bucket(s) × {formatNaira(currentUnitPrice)}
                </p>
              </div>

              {additionalItems.map((item) => (
                <div
                  key={item.id}
                  className="p-3 rounded-lg bg-stone-50 border border-stone-200 space-y-1"
                >
                  <div className="flex items-center justify-between font-semibold text-slate-900">
                    <span>
                      {item.paintTypeName} ({item.bucketSize}) × {item.quantity}
                    </span>
                    <span className="font-mono tabular-nums">
                      {formatNaira(item.unitPrice * item.quantity)}
                    </span>
                  </div>
                  <p className="text-slate-500 truncate">{item.colorSpec}</p>
                </div>
              ))}
            </div>

            <div className="mt-5 pt-4 border-t border-stone-200 space-y-2.5 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>Paint Subtotal</span>
                <span className="font-mono font-semibold text-slate-900 tabular-nums">
                  {formatNaira(totalPaintCost)}
                </span>
              </div>
              <div className="flex justify-between text-xs text-slate-500">
                <span>Requested Delivery Date</span>
                <span className="font-mono">{neededDate || todayStr}</span>
              </div>
              <div className="pt-3 border-t border-stone-200 flex justify-between items-baseline">
                <span className="font-bold text-slate-900">Order Total</span>
                <span className="text-xl font-mono font-bold text-amber-700 tabular-nums">
                  {formatNaira(grandTotal)}
                </span>
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 w-full py-3.5 px-5 inline-flex items-center justify-center gap-2 text-sm font-bold text-white bg-amber-700 hover:bg-amber-800 rounded-xl transition-colors cursor-pointer whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4" />
              Send Order on WhatsApp
            </button>
            <p className="mt-2.5 text-xs text-slate-500 text-center" aria-live="polite">
              {sent
                ? 'WhatsApp opened with your order. Press send there, and we will confirm stock and payment details.'
                : 'Nothing is paid here. We confirm stock and send payment details on WhatsApp.'}
            </p>

            <div className="mt-4 pt-4 border-t border-stone-200 text-center">
              <button
                type="button"
                onClick={() => onOpenContactModal('Custom Bulk Paint Order Inquiry')}
                className="text-xs font-semibold text-slate-600 hover:text-slate-900 underline cursor-pointer"
              >
                Need 100+ buckets or custom developer pricing? Contact Us
              </button>
            </div>
          </div>
        </form>
    </section>
  );
};
