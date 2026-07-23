import React, { useState } from 'react';
import { 
  X, 
  Trash2, 
  ShoppingBag, 
  ArrowRight, 
  Truck, 
  Tag, 
  CheckCircle2, 
  ShieldCheck,
  Percent
} from 'lucide-react';
import { CartItem } from '../types';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (productId: string, size: number, newQty: number) => void;
  onRemoveItem: (productId: string, size: number) => void;
  onClearCart: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart
}) => {
  if (!isOpen) return null;

  const [promoCode, setPromoCode] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [promoApplied, setPromoApplied] = useState(false);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);

  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discountAmount = (subtotal * discountPercent) / 100;
  const shippingCost = subtotal >= 99 || subtotal === 0 ? 0 : 15;
  const total = Math.max(0, subtotal - discountAmount + shippingCost);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === 'STREET20' || promoCode.trim().toUpperCase() === 'OFERTA20') {
      setDiscountPercent(20);
      setPromoApplied(true);
    } else if (promoCode.trim().toUpperCase() === 'KICK10') {
      setDiscountPercent(10);
      setPromoApplied(true);
    } else {
      alert('Código no válido. Prueba con "STREET20" para obtener un 20% de descuento.');
    }
  };

  const handleSimulateCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      setIsCheckingOut(false);
      setOrderComplete(true);
      onClearCart();
    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-black/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#141414] border-l border-neutral-800 text-white shadow-2xl flex flex-col justify-between">
          
          {/* HEADER */}
          <div className="p-6 border-b border-neutral-800 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="p-2 bg-red-600/20 border border-red-600/40 rounded-xl text-[#E50914]">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-lg font-black uppercase tracking-tight text-white">Tu Carrito</h2>
                <p className="text-xs text-neutral-400">{cartItems.length} productos agregados</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:bg-neutral-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* FREE SHIPPING PROGRESS BAR */}
          <div className="px-6 py-3 bg-neutral-900/90 border-b border-neutral-800/80 text-xs">
            {subtotal >= 99 ? (
              <div className="flex items-center gap-2 text-emerald-400 font-bold">
                <CheckCircle2 className="w-4 h-4" />
                <span>¡Felicidades! Tienes Envío Gratis Garantizado</span>
              </div>
            ) : (
              <div>
                <div className="flex justify-between text-neutral-300 mb-1 font-semibold">
                  <span>Agrega ${(99 - subtotal).toFixed(0)} más para Envío Gratis</span>
                  <span>{Math.min(100, Math.round((subtotal / 99) * 100))}%</span>
                </div>
                <div className="w-full bg-neutral-800 rounded-full h-1.5 overflow-hidden">
                  <div
                    className="bg-[#E50914] h-full transition-all duration-300"
                    style={{ width: `${Math.min(100, (subtotal / 99) * 100)}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          {/* ORDER COMPLETE MODAL STATE */}
          {orderComplete ? (
            <div className="flex-1 p-6 flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 bg-emerald-500/20 border border-emerald-500 rounded-full flex items-center justify-center text-emerald-400 mb-2">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <h3 className="text-2xl font-black uppercase text-white">¡Pedido Confirmado!</h3>
              <p className="text-xs text-neutral-400 max-w-xs">
                Gracias por tu compra en KICKVAULT. Hemos enviado el resumen de tu orden y el número de guía de envío a tu correo electrónico.
              </p>
              <div className="p-4 bg-neutral-900 rounded-2xl border border-neutral-800 w-full text-left text-xs space-y-1">
                <div className="flex justify-between text-neutral-400">
                  <span>Número de Orden:</span>
                  <span className="font-mono text-white">#KV-94821</span>
                </div>
                <div className="flex justify-between text-neutral-400">
                  <span>Envío Estimado:</span>
                  <span className="font-bold text-emerald-400">2-3 Días Hábiles</span>
                </div>
              </div>
              <button
                onClick={() => {
                  setOrderComplete(false);
                  onClose();
                }}
                className="w-full py-3 bg-[#E50914] text-white font-bold text-xs rounded-xl hover:bg-red-700 transition-colors"
              >
                Volver a la Tienda
              </button>
            </div>
          ) : (
            /* CART ITEMS LIST */
            <div className="flex-1 overflow-y-auto p-6 divide-y divide-neutral-800/60">
              {cartItems.length > 0 ? (
                cartItems.map((item, index) => (
                  <div key={`${item.product.id}-${item.selectedSize}-${index}`} className="py-4 flex gap-4">
                    
                    {/* Item Photo */}
                    <div className="w-20 h-20 bg-neutral-900 border border-neutral-800 rounded-2xl p-2 flex items-center justify-center flex-shrink-0">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-full h-full object-contain filter drop-shadow-md"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Item Details */}
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-center justify-between">
                          <span className="text-[10px] font-black uppercase text-[#E50914] tracking-widest">{item.product.brand}</span>
                          <button
                            onClick={() => onRemoveItem(item.product.id, item.selectedSize)}
                            className="text-neutral-500 hover:text-red-500 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <h4 className="text-xs font-bold text-white truncate">{item.product.name}</h4>
                        <div className="text-[11px] text-neutral-400 mt-0.5">
                          Talla: <span className="font-bold text-white">EU {item.selectedSize}</span>
                        </div>
                      </div>

                      <div className="flex items-center justify-between mt-2">
                        <span className="text-sm font-black text-white">${item.product.price * item.quantity} USD</span>
                        
                        {/* Quantity Counter */}
                        <div className="flex items-center gap-2 bg-neutral-900 border border-neutral-800 rounded-xl px-2 py-1 text-xs">
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, item.selectedSize, item.quantity - 1)}
                            className="text-neutral-400 hover:text-white px-1 font-bold"
                          >
                            -
                          </button>
                          <span className="font-bold text-white text-xs">{item.quantity}</span>
                          <button
                            onClick={() => onUpdateQuantity(item.product.id, item.selectedSize, item.quantity + 1)}
                            className="text-neutral-400 hover:text-white px-1 font-bold"
                          >
                            +
                          </button>
                        </div>
                      </div>

                    </div>

                  </div>
                ))
              ) : (
                /* EMPTY CART STATE */
                <div className="py-16 text-center space-y-3">
                  <div className="w-16 h-16 bg-neutral-900 border border-neutral-800 rounded-2xl flex items-center justify-center mx-auto text-neutral-500">
                    <ShoppingBag className="w-8 h-8" />
                  </div>
                  <h3 className="text-base font-bold text-white">Tu carrito está vacío</h3>
                  <p className="text-xs text-neutral-400 max-w-xs mx-auto">
                    Explora nuestra colección urbana de Nike, Adidas, Jordan y Puma para añadir tus pares favoritos.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* FOOTER & CHECKOUT SUMMARY */}
          {!orderComplete && cartItems.length > 0 && (
            <div className="p-6 bg-neutral-950 border-t border-neutral-800 space-y-4">
              
              {/* PROMO CODE FORM */}
              <form onSubmit={handleApplyPromo} className="flex gap-2">
                <div className="flex-1 flex items-center bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2 text-xs">
                  <Tag className="w-3.5 h-3.5 text-neutral-400 mr-2" />
                  <input
                    type="text"
                    placeholder="Código de cupón (ej: STREET20)"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    className="bg-transparent w-full text-white outline-none uppercase font-mono"
                  />
                </div>
                <button
                  type="submit"
                  className="px-3 py-2 bg-neutral-800 hover:bg-neutral-700 text-white font-bold text-xs rounded-xl"
                >
                  Aplicar
                </button>
              </form>

              {promoApplied && (
                <div className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                  <Percent className="w-3.5 h-3.5" /> Cupón {discountPercent}% OFF aplicado con éxito
                </div>
              )}

              {/* PRICING BREAKDOWN */}
              <div className="space-y-1.5 text-xs text-neutral-400 pt-1">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-bold text-white">${subtotal} USD</span>
                </div>
                {discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Descuento Promo ({discountPercent}%):</span>
                    <span className="font-bold">-${discountAmount.toFixed(0)} USD</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Envío:</span>
                  <span className="font-bold text-white">
                    {shippingCost === 0 ? <span className="text-emerald-400 uppercase">Gratis</span> : `$${shippingCost} USD`}
                  </span>
                </div>
                <div className="flex justify-between text-base font-black text-white pt-2 border-t border-neutral-800">
                  <span>Total Final:</span>
                  <span className="text-[#E50914]">${total.toFixed(0)} USD</span>
                </div>
              </div>

              {/* CHECKOUT BUTTON */}
              <button
                onClick={handleSimulateCheckout}
                disabled={isCheckingOut}
                className="w-full py-4 bg-[#E50914] hover:bg-red-700 text-white font-black text-sm rounded-2xl shadow-xl shadow-red-900/40 flex items-center justify-center gap-2 transition-all transform active:scale-95 disabled:opacity-50"
              >
                {isCheckingOut ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Procesando Pago Seguro...</span>
                  </div>
                ) : (
                  <>
                    <span>Pagar Ahora (${total.toFixed(0)} USD)</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>

              <div className="flex items-center justify-center gap-1 text-[10px] text-neutral-500">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-500" />
                <span>Pago encriptado SSL de 256 bits</span>
              </div>

            </div>
          )}

        </div>
      </div>
    </div>
  );
};
