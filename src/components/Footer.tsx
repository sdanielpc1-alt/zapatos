import React, { useState } from 'react';
import { 
  Send, 
  ShieldCheck, 
  CheckCircle2, 
  Instagram, 
  Twitter, 
  Facebook, 
  Youtube,
  ArrowRight
} from 'lucide-react';
import { BRANDS } from '../data/products';
import { BrandName } from '../types';

interface FooterProps {
  onSelectBrand: (brand: BrandName) => void;
  onOpenContact: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onSelectBrand, onOpenContact }) => {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail.trim()) {
      setSubscribed(true);
      setTimeout(() => {
        setSubscribed(false);
        setNewsletterEmail('');
      }, 3000);
    }
  };

  return (
    <footer className="bg-[#0A0A0A] border-t border-neutral-800 text-white pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* TOP SECTION: NEWSLETTER & BRAND STATEMENT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-12 border-b border-neutral-800">
          
          <div className="lg:col-span-6 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-[#E50914] text-white font-black rounded-xl flex items-center justify-center text-sm">
                KV
              </div>
              <span className="font-black text-2xl tracking-tighter uppercase font-sans">
                KICK<span className="text-[#E50914]">VAULT</span>
              </span>
            </div>

            <p className="text-xs text-neutral-400 max-w-md leading-relaxed">
              La boutique de streetwear y calzado deportivo líder. Selección exclusiva de marcas icónicas como Nike, Adidas, Jordan Brand y Puma con certificado de autenticidad garantizado.
            </p>

            <div className="flex items-center gap-4 pt-2">
              <a href="#" className="p-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-neutral-400 hover:text-white hover:border-neutral-700 transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-neutral-400 hover:text-white hover:border-neutral-700 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-neutral-400 hover:text-white hover:border-neutral-700 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 bg-neutral-900 border border-neutral-800 rounded-xl text-neutral-400 hover:text-white hover:border-neutral-700 transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-6 bg-neutral-900/60 border border-neutral-800 rounded-3xl p-6 sm:p-8">
            <h3 className="text-base font-black uppercase text-white mb-1">
              Únete al Club VIP KICKVAULT
            </h3>
            <p className="text-xs text-neutral-400 mb-4">
              Suscríbete para recibir alertas de drops exclusivos, códigos de descuento secretos y ofertas antes que nadie.
            </p>

            {subscribed ? (
              <div className="p-3 bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-xs font-bold rounded-xl flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>¡Suscripción exitosa! Revisa tu bandeja de entrada.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  placeholder="Tu correo electrónico aquí..."
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="bg-neutral-950 border border-neutral-800 rounded-2xl px-4 py-3 text-xs text-white outline-none focus:border-[#E50914] flex-1"
                />
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#E50914] hover:bg-red-700 text-white font-bold text-xs uppercase rounded-2xl transition-colors flex items-center gap-1.5"
                >
                  <span>Suscribirme</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}
          </div>

        </div>

        {/* MIDDLE SECTION: LINKS GRID */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 py-12 border-b border-neutral-800 text-xs">
          
          <div>
            <h4 className="font-extrabold text-white uppercase tracking-wider mb-4 text-xs">Marcas Principales</h4>
            <ul className="space-y-2.5 text-neutral-400 font-medium">
              {Object.values(BRANDS).map((b) => (
                <li key={b.id}>
                  <button onClick={() => onSelectBrand(b.id as BrandName)} className="hover:text-white transition-colors">
                    {b.name} Streetwear
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-extrabold text-white uppercase tracking-wider mb-4 text-xs">Categorías</h4>
            <ul className="space-y-2.5 text-neutral-400 font-medium">
              <li><a href="#" className="hover:text-white transition-colors">Calzado de Hombre</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Calzado de Mujer</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Lanzamientos Exclusivos</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sneakers Retro Classic</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Sección de Ofertas</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-extrabold text-white uppercase tracking-wider mb-4 text-xs">Atención al Cliente</h4>
            <ul className="space-y-2.5 text-neutral-400 font-medium">
              <li><button onClick={onOpenContact} className="hover:text-white transition-colors">Centro de Ayuda</button></li>
              <li><a href="#" className="hover:text-white transition-colors">Seguimiento de Envío</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Política de Devolución (30 días)</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Guía Oficial de Tallas EU/US</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Certificado de Autenticidad</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-extrabold text-white uppercase tracking-wider mb-4 text-xs">Garantía & Pagos</h4>
            <p className="text-neutral-400 leading-relaxed mb-4">
              Aceptamos los métodos de pago más seguros con encriptación bancaria de extremo a extremo.
            </p>
            <div className="flex flex-wrap gap-2 text-[10px] font-bold">
              <span className="px-2.5 py-1 bg-neutral-900 border border-neutral-800 rounded text-neutral-300">VISA</span>
              <span className="px-2.5 py-1 bg-neutral-900 border border-neutral-800 rounded text-neutral-300">MASTERCARD</span>
              <span className="px-2.5 py-1 bg-neutral-900 border border-neutral-800 rounded text-neutral-300">PAYPAL</span>
              <span className="px-2.5 py-1 bg-neutral-900 border border-neutral-800 rounded text-neutral-300">APPLE PAY</span>
            </div>
          </div>

        </div>

        {/* BOTTOM SECTION */}
        <div className="pt-8 flex flex-col md:flex-row items-center justify-between text-xs text-neutral-500 gap-4">
          <div>
            © {new Date().getFullYear()} KICKVAULT Inc. Todos los derechos reservados. Diseñado para moda urbana y calzado deportivo.
          </div>
          <div className="flex gap-6">
            <a href="#" className="hover:text-neutral-300 transition-colors">Términos de Servicio</a>
            <a href="#" className="hover:text-neutral-300 transition-colors">Privacidad</a>
            <a href="#" className="hover:text-neutral-300 transition-colors">Cookies</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
