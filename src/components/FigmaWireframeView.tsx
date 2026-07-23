import React, { useState } from 'react';
import { 
  Layout, 
  Layers, 
  Palette, 
  Type, 
  Maximize2, 
  Smartphone, 
  Monitor, 
  Tablet, 
  Box, 
  Code2, 
  CheckCircle2, 
  Info,
  Copy,
  Sliders,
  Eye
} from 'lucide-react';
import { BRANDS } from '../data/products';

export const FigmaWireframeView: React.FC = () => {
  const [frameWidth, setFrameWidth] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [selectedComponent, setSelectedComponent] = useState<string>('hero');
  const [showBoundingBoxes, setShowBoundingBoxes] = useState(true);
  const [activeSpecTab, setActiveSpecTab] = useState<'wireframe' | 'tokens' | 'layers'>('wireframe');
  const [copiedToken, setCopiedToken] = useState<string | null>(null);

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedToken(text);
    setTimeout(() => setCopiedToken(null), 2000);
  };

  const getContainerWidthClass = () => {
    if (frameWidth === 'mobile') return 'max-w-[375px]';
    if (frameWidth === 'tablet') return 'max-w-[768px]';
    return 'max-w-[1280px]';
  };

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-neutral-200 font-sans p-4 sm:p-8 border-t border-neutral-800">
      
      {/* TOOLBAR HEADER */}
      <div className="max-w-7xl mx-auto mb-8 bg-[#141414] border border-neutral-800 rounded-3xl p-6 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-3 py-1 bg-purple-600/20 border border-purple-500/40 text-purple-400 font-mono text-xs font-bold rounded-lg flex items-center gap-1.5">
              <Layout className="w-3.5 h-3.5" /> FIGMA AUTO LAYOUT SPECIFICATION
            </span>
            <span className="px-2.5 py-1 bg-emerald-500/20 text-emerald-400 text-[10px] font-extrabold uppercase rounded-lg">
              Frame Ready
            </span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight">
            KICKVAULT - Wireframe & Design System
          </h1>
          <p className="text-xs text-neutral-400 max-w-xl mt-1">
            Inspecciona capas con Auto Layout activado, sistema de fichas de color, jerarquía de componentes y adaptabilidad responsive en tiempo real.
          </p>
        </div>

        {/* FRAME RESIZER & BOUNDING BOX CONTROLS */}
        <div className="flex flex-wrap items-center gap-3">
          
          {/* Frame Resolution Selector */}
          <div className="flex items-center bg-neutral-900 border border-neutral-800 rounded-2xl p-1.5 text-xs font-bold">
            <button
              onClick={() => setFrameWidth('desktop')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl transition-all ${
                frameWidth === 'desktop' ? 'bg-purple-600 text-white font-black' : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Monitor className="w-4 h-4" />
              <span>Desktop (1440px)</span>
            </button>

            <button
              onClick={() => setFrameWidth('tablet')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl transition-all ${
                frameWidth === 'tablet' ? 'bg-purple-600 text-white font-black' : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Tablet className="w-4 h-4" />
              <span>Tablet (768px)</span>
            </button>

            <button
              onClick={() => setFrameWidth('mobile')}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl transition-all ${
                frameWidth === 'mobile' ? 'bg-purple-600 text-white font-black' : 'text-neutral-400 hover:text-white'
              }`}
            >
              <Smartphone className="w-4 h-4" />
              <span>Mobile (375px)</span>
            </button>
          </div>

          {/* Toggle Bounding Box Annotation */}
          <button
            onClick={() => setShowBoundingBoxes(!showBoundingBoxes)}
            className={`px-4 py-2.5 rounded-2xl text-xs font-bold border flex items-center gap-2 transition-all ${
              showBoundingBoxes
                ? 'bg-purple-900/40 border-purple-500/60 text-purple-300'
                : 'bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-white'
            }`}
          >
            <Box className="w-4 h-4" />
            <span>{showBoundingBoxes ? 'Ocultar Guías' : 'Ver Guías Auto Layout'}</span>
          </button>

        </div>
      </div>

      {/* SPEC NAVIGATION TABS */}
      <div className="max-w-7xl mx-auto mb-6 flex border-b border-neutral-800 text-xs font-bold">
        <button
          onClick={() => setActiveSpecTab('wireframe')}
          className={`pb-3 pr-6 flex items-center gap-2 transition-colors ${
            activeSpecTab === 'wireframe' ? 'text-purple-400 border-b-2 border-purple-500 font-extrabold' : 'text-neutral-500 hover:text-white'
          }`}
        >
          <Layout className="w-4 h-4" />
          <span>Lienzo Wireframe Interactivo</span>
        </button>

        <button
          onClick={() => setActiveSpecTab('tokens')}
          className={`pb-3 px-6 flex items-center gap-2 transition-colors ${
            activeSpecTab === 'tokens' ? 'text-purple-400 border-b-2 border-purple-500 font-extrabold' : 'text-neutral-500 hover:text-white'
          }`}
        >
          <Palette className="w-4 h-4" />
          <span>Fichas de Color & Tipografía</span>
        </button>

        <button
          onClick={() => setActiveSpecTab('layers')}
          className={`pb-3 px-6 flex items-center gap-2 transition-colors ${
            activeSpecTab === 'layers' ? 'text-purple-400 border-b-2 border-purple-500 font-extrabold' : 'text-neutral-500 hover:text-white'
          }`}
        >
          <Layers className="w-4 h-4" />
          <span>Estructura de Capas Figma</span>
        </button>
      </div>

      {/* TAB 1: INTERACTIVE WIREFRAME CANVAS */}
      {activeSpecTab === 'wireframe' && (
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* WIREFRAME VIEWPORT CONTAINER */}
          <div className="lg:col-span-8 flex flex-col items-center">
            
            {/* Viewport Frame Header */}
            <div className="w-full bg-[#1A1A1A] border border-neutral-800 rounded-t-2xl p-3 px-4 flex items-center justify-between text-xs font-mono text-neutral-400">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-red-500 inline-block" />
                <span className="w-3 h-3 rounded-full bg-yellow-500 inline-block" />
                <span className="w-3 h-3 rounded-full bg-green-500 inline-block" />
                <span className="ml-2 font-bold text-white"># KICKVAULT - Frame: {frameWidth.toUpperCase()}</span>
              </div>
              <div>Auto Layout: Hug Contents | Gap: 0px</div>
            </div>

            {/* WIREFRAME CANVAS STAGE */}
            <div className={`w-full ${getContainerWidthClass()} bg-black border-x border-b border-neutral-800 rounded-b-2xl p-4 transition-all duration-300 shadow-2xl relative`}>
              
              {/* HEADER COMPONENT SPEC */}
              <div
                onClick={() => setSelectedComponent('header')}
                className={`p-4 rounded-xl mb-4 transition-all cursor-pointer relative ${
                  selectedComponent === 'header' ? 'ring-2 ring-purple-500 bg-purple-950/20' : 'bg-neutral-900/80 border border-neutral-800'
                } ${showBoundingBoxes ? 'border-2 border-dashed border-purple-500/40' : ''}`}
              >
                {showBoundingBoxes && (
                  <span className="absolute -top-3 left-3 bg-purple-600 text-white font-mono text-[9px] px-2 py-0.5 rounded font-bold">
                    Header Component [Fixed, Horizontal Auto-Layout, Padding: 16px 24px]
                  </span>
                )}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-[#E50914] text-white flex items-center justify-center font-black text-xs">
                      KV
                    </div>
                    <span className="font-black text-white text-sm">KICKVAULT</span>
                  </div>

                  {frameWidth !== 'mobile' && (
                    <div className="flex items-center gap-4 text-xs font-bold text-neutral-400">
                      <span>Inicio</span>
                      <span>Marcas</span>
                      <span>Hombres</span>
                      <span>Ofertas</span>
                    </div>
                  )}

                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-neutral-800 border border-neutral-700 flex items-center justify-center text-xs text-neutral-400">🔍</div>
                    <div className="w-7 h-7 rounded-lg bg-[#E50914] text-white flex items-center justify-center text-xs">🛒</div>
                  </div>
                </div>
              </div>

              {/* HERO SECTION SPEC */}
              <div
                onClick={() => setSelectedComponent('hero')}
                className={`p-6 rounded-2xl mb-4 transition-all cursor-pointer relative ${
                  selectedComponent === 'hero' ? 'ring-2 ring-purple-500 bg-purple-950/20' : 'bg-neutral-900/80 border border-neutral-800'
                } ${showBoundingBoxes ? 'border-2 border-dashed border-blue-500/40' : ''}`}
              >
                {showBoundingBoxes && (
                  <span className="absolute -top-3 left-3 bg-blue-600 text-white font-mono text-[9px] px-2 py-0.5 rounded font-bold">
                    Hero Frame [Auto Layout: Vertical on Mobile, Horizontal on Desktop, Gap: 32px]
                  </span>
                )}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
                  <div className="space-y-3">
                    <span className="px-2 py-0.5 bg-red-600 text-white text-[9px] font-bold uppercase rounded">Badge Component</span>
                    <h2 className="text-xl font-black text-white uppercase">AIR JORDAN 1 RETRO HIGH OG</h2>
                    <p className="text-xs text-neutral-400">Edición Limitada "Chicago Lost & Found". Cuero de grano completo.</p>
                    <button className="px-4 py-2 bg-[#E50914] text-white text-xs font-bold rounded-xl">
                      Comprar Ahora ($219 USD)
                    </button>
                  </div>
                  <div className="bg-neutral-950 p-4 rounded-xl border border-neutral-800 flex items-center justify-center h-32 relative">
                    <span className="text-xs font-mono text-purple-400 font-bold">[Image Asset Frame: 1:1 Aspect]</span>
                  </div>
                </div>
              </div>

              {/* BRAND CAROUSEL BAR SPEC */}
              <div
                onClick={() => setSelectedComponent('brands')}
                className={`p-4 rounded-xl mb-4 transition-all cursor-pointer relative ${
                  selectedComponent === 'brands' ? 'ring-2 ring-purple-500 bg-purple-950/20' : 'bg-neutral-900/80 border border-neutral-800'
                } ${showBoundingBoxes ? 'border-2 border-dashed border-emerald-500/40' : ''}`}
              >
                {showBoundingBoxes && (
                  <span className="absolute -top-3 left-3 bg-emerald-600 text-white font-mono text-[9px] px-2 py-0.5 rounded font-bold">
                    Brands Bar [Auto Layout: Horizontal Scroll, Gap: 12px]
                  </span>
                )}
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 text-center text-[10px] font-bold">
                  {['NIKE', 'ADIDAS', 'JORDAN', 'PUMA', 'YEEZY', 'NEW BALANCE'].map((brand, i) => (
                    <div key={i} className="p-2 bg-neutral-950 rounded-lg border border-neutral-800 text-neutral-300">
                      {brand}
                    </div>
                  ))}
                </div>
              </div>

              {/* PRODUCT GRID SPEC */}
              <div
                onClick={() => setSelectedComponent('grid')}
                className={`p-4 rounded-2xl transition-all cursor-pointer relative ${
                  selectedComponent === 'grid' ? 'ring-2 ring-purple-500 bg-purple-950/20' : 'bg-neutral-900/80 border border-neutral-800'
                } ${showBoundingBoxes ? 'border-2 border-dashed border-yellow-500/40' : ''}`}
              >
                {showBoundingBoxes && (
                  <span className="absolute -top-3 left-3 bg-yellow-600 text-black font-mono text-[9px] px-2 py-0.5 rounded font-bold">
                    Product Grid [Grid: {frameWidth === 'mobile' ? '2 Columns' : '4 Columns'}, Gap: 16px]
                  </span>
                )}
                <div className={`grid ${frameWidth === 'mobile' ? 'grid-cols-2' : 'grid-cols-4'} gap-3`}>
                  {[1, 2, 3, 4].map((item) => (
                    <div key={item} className="p-3 bg-neutral-950 rounded-xl border border-neutral-800 text-left space-y-1.5">
                      <div className="w-full h-16 bg-neutral-900 rounded-lg flex items-center justify-center text-[9px] text-neutral-500">
                        [Product Image]
                      </div>
                      <div className="text-[10px] font-bold text-red-500">BRAND</div>
                      <div className="text-xs font-bold text-white truncate">Sneaker Model</div>
                      <div className="text-xs font-black text-white">$189 USD</div>
                    </div>
                  ))}
                </div>
              </div>

            </div>

          </div>

          {/* RIGHT SIDEBAR: INSPECTION PANEL FOR SELECTED COMPONENT */}
          <div className="lg:col-span-4 bg-[#141414] border border-neutral-800 rounded-3xl p-6 space-y-6 shadow-2xl">
            <div className="flex items-center gap-2 border-b border-neutral-800 pb-3">
              <Code2 className="w-5 h-5 text-purple-400" />
              <h3 className="text-base font-black text-white uppercase tracking-tight">Inspector de Auto Layout</h3>
            </div>

            {selectedComponent === 'header' && (
              <div className="space-y-3 text-xs">
                <div className="p-3 bg-neutral-900 rounded-xl border border-neutral-800">
                  <span className="text-neutral-500 block text-[10px] uppercase font-bold">Component Name:</span>
                  <span className="font-bold text-purple-400 font-mono">Header_Navigation (Sticky)</span>
                </div>
                <div className="p-3 bg-neutral-900 rounded-xl border border-neutral-800">
                  <span className="text-neutral-500 block text-[10px] uppercase font-bold">Layout Direction:</span>
                  <span className="font-bold text-white">Horizontal (Row) | Space-Between</span>
                </div>
                <div className="p-3 bg-neutral-900 rounded-xl border border-neutral-800">
                  <span className="text-neutral-500 block text-[10px] uppercase font-bold">Padding & Constraints:</span>
                  <span className="font-bold text-white font-mono">Padding: 16px 32px | Fixed Top: 0px</span>
                </div>
                <div className="p-3 bg-neutral-900 rounded-xl border border-neutral-800">
                  <span className="text-neutral-500 block text-[10px] uppercase font-bold">Nested Children:</span>
                  <span className="font-bold text-neutral-300">Logo (Vector) + Nav Links (Wrap) + Search Bar (Fill) + Actions (Hug)</span>
                </div>
              </div>
            )}

            {selectedComponent === 'hero' && (
              <div className="space-y-3 text-xs">
                <div className="p-3 bg-neutral-900 rounded-xl border border-neutral-800">
                  <span className="text-neutral-500 block text-[10px] uppercase font-bold">Component Name:</span>
                  <span className="font-bold text-blue-400 font-mono">Hero_Section_Showcase</span>
                </div>
                <div className="p-3 bg-neutral-900 rounded-xl border border-neutral-800">
                  <span className="text-neutral-500 block text-[10px] uppercase font-bold">Responsive Rule:</span>
                  <span className="font-bold text-white">Desktop: 12-Col Grid | Mobile: Single Col Stack</span>
                </div>
                <div className="p-3 bg-neutral-900 rounded-xl border border-neutral-800">
                  <span className="text-neutral-500 block text-[10px] uppercase font-bold">Gap & Alignment:</span>
                  <span className="font-bold text-white font-mono">Gap: 32px | Vertical Center Align</span>
                </div>
                <div className="p-3 bg-neutral-900 rounded-xl border border-neutral-800">
                  <span className="text-neutral-500 block text-[10px] uppercase font-bold">CTA Button Style:</span>
                  <span className="font-bold text-red-400">Fill: #E50914 | Border-Radius: 16px | Padding: 16px 32px</span>
                </div>
              </div>
            )}

            {selectedComponent === 'grid' && (
              <div className="space-y-3 text-xs">
                <div className="p-3 bg-neutral-900 rounded-xl border border-neutral-800">
                  <span className="text-neutral-500 block text-[10px] uppercase font-bold">Component Name:</span>
                  <span className="font-bold text-yellow-400 font-mono">Product_Cards_Catalog_Grid</span>
                </div>
                <div className="p-3 bg-neutral-900 rounded-xl border border-neutral-800">
                  <span className="text-neutral-500 block text-[10px] uppercase font-bold">Grid Matrix:</span>
                  <span className="font-bold text-white">Desktop: 4 Cols | Tablet: 3 Cols | Mobile: 2 Cols</span>
                </div>
                <div className="p-3 bg-neutral-900 rounded-xl border border-neutral-800">
                  <span className="text-neutral-500 block text-[10px] uppercase font-bold">Card Component Specs:</span>
                  <span className="font-bold text-white font-mono">Border: 1px #262626 | Radius: 16px | Dynamic Brand Top Accent Line</span>
                </div>
              </div>
            )}

            {selectedComponent === 'brands' && (
              <div className="space-y-3 text-xs">
                <div className="p-3 bg-neutral-900 rounded-xl border border-neutral-800">
                  <span className="text-neutral-500 block text-[10px] uppercase font-bold">Component Name:</span>
                  <span className="font-bold text-emerald-400 font-mono">Brands_Identity_Selector</span>
                </div>
                <div className="p-3 bg-neutral-900 rounded-xl border border-neutral-800">
                  <span className="text-neutral-500 block text-[10px] uppercase font-bold">Dynamic Accent Rule:</span>
                  <span className="font-bold text-white">Nike (#FF3344), Adidas (#00E5FF), Jordan (#E50914), Puma (#10B981)</span>
                </div>
              </div>
            )}

            <div className="p-4 bg-purple-950/30 border border-purple-800/50 rounded-2xl text-[11px] text-purple-200">
              <span className="font-bold block mb-1">💡 Guía de Figma exportable:</span>
              Haz clic en cualquier bloque del wireframe a la izquierda para inspeccionar las propiedades de Auto Layout, márgenes y reglas de diseño.
            </div>

          </div>

        </div>
      )}

      {/* TAB 2: COLOR TOKENS & TYPOGRAPHY SCALE */}
      {activeSpecTab === 'tokens' && (
        <div className="max-w-7xl mx-auto space-y-8">
          
          {/* COLOR PALETTE SYSTEM */}
          <div className="bg-[#141414] border border-neutral-800 rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-2 border-b border-neutral-800 pb-3">
              <Palette className="w-5 h-5 text-purple-400" />
              <h3 className="text-lg font-black text-white uppercase tracking-tight">Sistema de Estilos de Color (Tokens)</h3>
            </div>

            {/* Base Colors */}
            <p className="text-xs text-neutral-400 font-bold uppercase tracking-wider">1. Colores Base & Estructura</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              
              <div 
                onClick={() => copyToClipboard('#000000')}
                className="p-4 rounded-2xl bg-black border border-neutral-800 cursor-pointer hover:scale-105 transition-transform"
              >
                <div className="w-full h-12 rounded-xl bg-black border border-neutral-800 mb-2" />
                <div className="text-xs font-bold text-white">Negro Puro (Background)</div>
                <div className="text-[10px] font-mono text-neutral-400">#000000 / #111111</div>
              </div>

              <div 
                onClick={() => copyToClipboard('#FFFFFF')}
                className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 cursor-pointer hover:scale-105 transition-transform"
              >
                <div className="w-full h-12 rounded-xl bg-white mb-2" />
                <div className="text-xs font-bold text-white">Blanco Puro (Texto & Icons)</div>
                <div className="text-[10px] font-mono text-neutral-400">#FFFFFF</div>
              </div>

              <div 
                onClick={() => copyToClipboard('#E50914')}
                className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 cursor-pointer hover:scale-105 transition-transform"
              >
                <div className="w-full h-12 rounded-xl bg-[#E50914] mb-2" />
                <div className="text-xs font-bold text-white">Rojo Vibrant (CTA Principal)</div>
                <div className="text-[10px] font-mono text-neutral-400">#E50914</div>
              </div>

              <div 
                onClick={() => copyToClipboard('#181818')}
                className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 cursor-pointer hover:scale-105 transition-transform"
              >
                <div className="w-full h-12 rounded-xl bg-[#181818] border border-neutral-700 mb-2" />
                <div className="text-xs font-bold text-white">Tarjeta Oscura (Surface)</div>
                <div className="text-[10px] font-mono text-neutral-400">#181818</div>
              </div>

            </div>

            {/* Dynamic Brand Accent Colors */}
            <p className="text-xs text-neutral-400 font-bold uppercase tracking-wider pt-4">2. Acentos Dinámicos de Marca</p>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {Object.values(BRANDS).map((brand) => (
                <div 
                  key={brand.id}
                  onClick={() => copyToClipboard(brand.accentColor)}
                  className="p-4 rounded-2xl bg-neutral-900 border border-neutral-800 cursor-pointer hover:scale-105 transition-transform"
                >
                  <div className="w-full h-10 rounded-xl mb-2" style={{ backgroundColor: brand.accentColor }} />
                  <div className="text-xs font-bold text-white">{brand.name} Accent</div>
                  <div className="text-[10px] font-mono text-neutral-400">{brand.accentColor}</div>
                </div>
              ))}
            </div>

            {copiedToken && (
              <div className="p-3 bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 text-xs font-bold rounded-xl text-center animate-in fade-in">
                ¡Token de color {copiedToken} copiado al portapapeles!
              </div>
            )}
          </div>

          {/* TYPOGRAPHY SCALE SYSTEM */}
          <div className="bg-[#141414] border border-neutral-800 rounded-3xl p-6 shadow-2xl space-y-4">
            <div className="flex items-center gap-2 border-b border-neutral-800 pb-3">
              <Type className="w-5 h-5 text-purple-400" />
              <h3 className="text-lg font-black text-white uppercase tracking-tight">Escala Tipográfica</h3>
            </div>

            <div className="space-y-4 text-xs divide-y divide-neutral-800">
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-3xl font-black text-white uppercase font-sans">DISPLAY HERO (48px - 60px)</span>
                  <p className="text-[10px] text-neutral-400">Sans-Serif Heavy Black / Tracking Tighter / Line-Height 1.0</p>
                </div>
                <span className="font-mono text-neutral-500">60px / Bold 900</span>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-2xl font-black text-white uppercase">HEADER H1 (28px - 36px)</span>
                  <p className="text-[10px] text-neutral-400">Titulares de sección y modelos de calzado</p>
                </div>
                <span className="font-mono text-neutral-500">32px / Bold 800</span>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-base font-bold text-white">CARD TITLE H2 (16px - 18px)</span>
                  <p className="text-[10px] text-neutral-400">Nombre de tenis en tarjetas de producto</p>
                </div>
                <span className="font-mono text-neutral-500">16px / Bold 700</span>
              </div>

              <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <span className="text-xs text-neutral-300">BODY REGULAR (14px) - Descripción y detalles técnicos de calzado urbano.</span>
                  <p className="text-[10px] text-neutral-400">Texto principal de lectura continua</p>
                </div>
                <span className="font-mono text-neutral-500">14px / Regular 400</span>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* TAB 3: LAYERS HIERARCHY TREE */}
      {activeSpecTab === 'layers' && (
        <div className="max-w-7xl mx-auto bg-[#141414] border border-neutral-800 rounded-3xl p-6 shadow-2xl space-y-4">
          <div className="flex items-center gap-2 border-b border-neutral-800 pb-3">
            <Layers className="w-5 h-5 text-purple-400" />
            <h3 className="text-lg font-black text-white uppercase tracking-tight">Estructura Organizada de Capas (Figma Tree)</h3>
          </div>

          <div className="font-mono text-xs text-neutral-300 space-y-2 p-4 bg-black rounded-2xl border border-neutral-800 overflow-x-auto">
            <div className="text-purple-400 font-bold">❖ App_Main_Frame [Auto Layout: Vertical]</div>
            <div className="pl-4 text-blue-400">├─ ❖ Top_Offers_Ticker [Padding: 6px 16px, Bg: #E50914]</div>
            <div className="pl-4 text-blue-400">├─ ❖ Header_Navigation [Fixed Top, Auto Layout Row, Gap: 24px]</div>
            <div className="pl-8 text-neutral-400">│  ├─ ❖ Brand_Logo_Vector [Group]</div>
            <div className="pl-8 text-neutral-400">│  ├─ ❖ Nav_Links_Frame [Auto Layout Row, Gap: 32px]</div>
            <div className="pl-8 text-neutral-400">│  ├─ ❖ Search_Bar [Auto Layout Row, Fill Container]</div>
            <div className="pl-8 text-neutral-400">│  └─ ❖ Quick_Actions [Cart_Badge + Wishlist_Badge + Profile]</div>
            <div className="pl-4 text-blue-400">├─ ❖ Hero_Showcase_Section [Auto Layout, Gap: 32px]</div>
            <div className="pl-8 text-neutral-400">│  ├─ ❖ Text_Content [Title + Badge + Description + CTA_Button]</div>
            <div className="pl-8 text-neutral-400">│  └─ ❖ Product_Hero_Image_Frame [Aspect-Ratio 1:1, Drop-Shadow]</div>
            <div className="pl-4 text-blue-400">├─ ❖ Brand_Identity_Bar [Auto Layout Horizontal Carousel, Gap: 12px]</div>
            <div className="pl-4 text-blue-400">├─ ❖ Product_Catalog_Grid [Auto Layout Wrap Grid 4 Columns, Gap: 24px]</div>
            <div className="pl-8 text-neutral-400">│  └─ ❖ Product_Card_Instance [Repeat 8x]</div>
            <div className="pl-12 text-neutral-500">│     ├─ Dynamic_Brand_Accent_Line [Height: 4px]</div>
            <div className="pl-12 text-neutral-500">│     ├─ Badge_Tag + Wishlist_Button</div>
            <div className="pl-12 text-neutral-500">│     ├─ Product_Image_Container</div>
            <div className="pl-12 text-neutral-500">│     ├─ Brand_Name + Model_Title + Sizes_Selector</div>
            <div className="pl-12 text-neutral-500">│     └─ Price_Tag + Fast_Add_To_Cart_Button</div>
            <div className="pl-4 text-blue-400">└─ ❖ Footer_Section [Auto Layout, Columns: 4, Bg: #0D0D0D]</div>
          </div>
        </div>
      )}

    </div>
  );
};
