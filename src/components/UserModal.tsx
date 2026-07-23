import React, { useState } from 'react';
import { X, User, Lock, Mail, ShieldCheck, Check } from 'lucide-react';

interface UserModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const UserModal: React.FC<UserModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-md bg-[#141414] border border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-2xl text-white">
        
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white"
        >
          <X className="w-5 h-5" />
        </button>

        {isLoggedIn ? (
          <div className="space-y-4 text-center">
            <div className="w-16 h-16 bg-red-600/20 border border-red-600 rounded-full flex items-center justify-center mx-auto text-[#E50914]">
              <User className="w-8 h-8" />
            </div>
            <h2 className="text-xl font-black uppercase text-white">Mi Cuenta KV VIP</h2>
            <p className="text-xs text-neutral-400">Sesión iniciada como <span className="font-bold text-white">{email || 'usuario@kickvault.com'}</span></p>

            <div className="p-4 bg-neutral-900 rounded-2xl border border-neutral-800 text-left text-xs space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 font-bold">
                <ShieldCheck className="w-4 h-4" /> Miembro Exclusivo Niv3l Gold
              </div>
              <p className="text-neutral-400 text-[11px]">Acceso prioritario a lanzamientos comunitarios de Nike Dunk y Jordan 1.</p>
            </div>

            <button
              onClick={() => setIsLoggedIn(false)}
              className="w-full py-3 bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 text-white font-bold text-xs rounded-xl"
            >
              Cerrar Sesión
            </button>
          </div>
        ) : (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-2xl font-black uppercase text-white">Acceso VIP KICKVAULT</h2>
              <p className="text-xs text-neutral-400 mt-1">Inicia sesión para rastrear tus pedidos y obtener acceso a drops exclusivos.</p>
            </div>

            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-neutral-300 mb-1">Correo Electrónico</label>
                <div className="flex items-center bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2.5 text-xs">
                  <Mail className="w-4 h-4 text-neutral-500 mr-2" />
                  <input
                    type="email"
                    required
                    placeholder="usuario@kickvault.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="bg-transparent w-full text-white outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-neutral-300 mb-1">Contraseña</label>
                <div className="flex items-center bg-neutral-900 border border-neutral-800 rounded-xl px-3 py-2.5 text-xs">
                  <Lock className="w-4 h-4 text-neutral-500 mr-2" />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="bg-transparent w-full text-white outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-[#E50914] hover:bg-red-700 text-white font-black text-xs uppercase tracking-wider rounded-xl transition-all shadow-lg shadow-red-900/40"
              >
                Ingresar a Mi Cuenta
              </button>
            </form>
          </div>
        )}

      </div>
    </div>
  );
};
