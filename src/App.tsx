/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'motion/react';
import { 
  ShoppingBag, 
  Search, 
  Menu, 
  X, 
  ArrowRight, 
  Play, 
  Heart, 
  Instagram, 
  Facebook, 
  Twitter,
  ChevronRight,
  ChevronLeft,
  Star,
} from 'lucide-react';
import { PERFUMES, Perfume } from './constants';

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedPerfume, setSelectedPerfume] = useState<Perfume | null>(null);
  const { scrollYProgress } = useScroll();
  const heroOpacity = useTransform(scrollYProgress, [0, 0.2], [1, 0]);
  const heroScale = useTransform(scrollYProgress, [0, 0.2], [1, 1.1]);

  return (
    <div className="relative min-h-screen selection:bg-brand-gold selection:text-brand-ink">
      {/* Background Large Typography */}
      <div className="fixed inset-0 flex items-center justify-center pointer-events-none z-0 overflow-hidden">
        <h1 className="text-[25vw] font-serif leading-none opacity-[0.03] select-none uppercase italic text-brand-cream">Lumière</h1>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 left-0 w-full z-50 px-8 py-8 flex items-center justify-between border-b border-white/10 bg-brand-ink/90 backdrop-blur-md">
        <div className="flex-1 flex items-center gap-10 hidden md:flex">
          <a href="#" className="text-[11px] uppercase tracking-[0.2em] font-medium hover:text-brand-gold transition-colors">Collections</a>
          <a href="#" className="text-[11px] uppercase tracking-[0.2em] font-medium hover:text-brand-gold transition-colors">The Atelier</a>
        </div>
        
        <div className="flex-1 flex justify-center">
          <h1 className="text-2xl font-serif tracking-[0.3em] uppercase italic text-brand-cream pl-12">Lumière</h1>
        </div>

        <div className="flex-1 flex items-center justify-end gap-10">
          <button className="text-[11px] uppercase tracking-[0.2em] font-medium hover:text-brand-gold transition-colors flex items-center gap-2">
            <Search size={14} /> <span className="hidden sm:inline">Search</span>
          </button>
          <button className="text-[11px] uppercase tracking-[0.2em] font-medium hover:text-brand-gold transition-colors flex items-center gap-2">
            <ShoppingBag size={14} /> <span className="hidden sm:inline">Bag (0)</span>
          </button>
          <button onClick={() => setIsMenuOpen(true)} className="md:hidden">
            <Menu size={20} className="text-brand-cream" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            className="fixed inset-0 z-[60] bg-brand-ink flex flex-col p-8"
          >
            <div className="flex justify-end">
              <button onClick={() => setIsMenuOpen(false)}><X size={32} className="text-brand-cream" /></button>
            </div>
            <div className="flex flex-col gap-10 mt-12">
              <a href="#" className="text-4xl font-serif italic border-b border-white/10 pb-4 text-brand-cream">Collections</a>
              <a href="#" className="text-4xl font-serif italic border-b border-white/10 pb-4 text-brand-cream">The Atelier</a>
              <a href="#" className="text-4xl font-serif italic border-b border-white/10 pb-4 text-brand-cream">Stores</a>
              <a href="#" className="text-4xl font-serif italic border-b border-white/10 pb-4 text-brand-cream">Contact</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <main className="relative z-10">
        {/* Hero Section */}
        <section className="relative h-[90vh] flex items-center justify-center overflow-hidden mx-8 mt-32 border border-white/10">
          <motion.div 
            style={{ opacity: heroOpacity, scale: heroScale }}
            className="absolute inset-0 z-0"
          >
            <img 
              src="https://picsum.photos/seed/lumiere-hero/1920/1080" 
              alt="Luxury perfume aesthetic" 
              className="w-full h-full object-cover opacity-60 grayscale-[10%]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-brand-ink via-transparent to-transparent" />
          </motion.div>

          <div className="relative z-10 text-center px-4 max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="mb-8"
            >
              <span className="text-brand-gold text-[10px] uppercase tracking-[0.4em] font-bold">Maison de Parfum</span>
            </motion.div>
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="text-5xl md:text-8xl lg:text-9xl font-serif text-brand-cream italic mb-12 leading-[0.9]"
            >
              Nuit<br />Étoilée
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-sm text-brand-cream/60 max-w-md mx-auto mb-12 font-light leading-relaxed tracking-wide"
            >
              A celestial composition of rare oud, spiced saffron, and velvet bergamot. Captured in the dead of night.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
            >
              <button className="bg-brand-gold text-brand-ink px-12 py-5 uppercase tracking-[0.3em] text-[11px] font-bold hover:bg-[#D4AF37] transition-all duration-500 mx-auto group">
                Add to Collection
              </button>
            </motion.div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-32 px-8 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-baseline justify-between mb-20 gap-8 border-b border-white/10 pb-12">
            <div className="max-w-xl">
              <span className="text-[10px] uppercase tracking-[0.3em] text-brand-gold font-bold mb-4 block">The Collections</span>
              <h2 className="text-5xl md:text-6xl font-serif italic text-brand-cream">Curated Essence</h2>
            </div>
            <p className="text-brand-cream/40 text-xs uppercase tracking-widest font-medium">Established 1984 • Paris</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-12 gap-y-20">
            {PERFUMES.map((perfume, idx) => (
              <motion.div 
                key={perfume.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
                onClick={() => setSelectedPerfume(perfume)}
              >
                <div className="relative aspect-[4/5] overflow-hidden mb-8 border border-white/5">
                  <img 
                    src={perfume.image} 
                    alt={perfume.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-brand-ink/20 group-hover:bg-transparent transition-colors duration-500" />
                  <div className="absolute top-6 right-6 flex flex-col gap-3 translate-x-4 opacity-0 group-hover:translate-x-0 group-hover:opacity-100 transition-all duration-500">
                    <button className="bg-brand-ink/80 backdrop-blur-md p-3 text-brand-cream hover:text-brand-gold border border-white/10">
                      <Heart size={16} />
                    </button>
                    <button className="bg-brand-ink/80 backdrop-blur-md p-3 text-brand-cream hover:text-brand-gold border border-white/10">
                      <ShoppingBag size={16} />
                    </button>
                  </div>
                </div>
                <div className="space-y-3">
                  <p className="text-[10px] uppercase tracking-[0.3em] text-brand-gold font-bold">{perfume.collection}</p>
                  <h3 className="text-3xl font-serif italic text-brand-cream">{perfume.name}</h3>
                  <div className="flex justify-between items-center pt-2 border-t border-white/5">
                    <p className="text-sm font-medium tracking-widest text-brand-cream/80">${perfume.price}.00</p>
                    <span className="text-[10px] uppercase tracking-widest text-brand-cream/30">Eau de Parfum</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Interactive Scent Matcher */}
        <section className="bg-[#050505] text-brand-cream py-32 px-8 overflow-hidden relative border-y border-white/5">
          <div className="absolute bottom-0 left-0 w-full h-[30%] bg-gradient-to-t from-brand-gold/5 to-transparent pointer-events-none" />
          
          <div className="max-w-4xl mx-auto relative z-10 text-center">
            <span className="text-[10px] uppercase tracking-[0.3em] text-brand-gold font-bold mb-6 block">The Scent Finder</span>
            <h2 className="text-5xl md:text-7xl font-serif italic mb-10 text-brand-cream">Signature Aura</h2>
            <p className="text-brand-cream/40 mb-16 max-w-xl mx-auto font-light leading-relaxed tracking-wide">
              An algorithmic composition to find the fragrance that resonates with your structural soul.
            </p>
            
            <ScentMatcher />
          </div>
        </section>

        {/* About Section - Editorial Style */}
        <section className="py-32 px-8">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            <div className="lg:col-span-7 relative">
              <motion.div 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="aspect-[16/9] overflow-hidden border border-white/10"
              >
                <img 
                  src="https://picsum.photos/seed/atelier-editorial/1200/800" 
                  alt="Our Atelier" 
                  className="w-full h-full object-cover opacity-80"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
              <div className="absolute -bottom-10 -right-10 w-64 h-80 bg-brand-ink border border-white/10 p-2 hidden xl:block">
                 <img src="https://picsum.photos/seed/detail-editorial/400/500" alt="Process detail" className="w-full h-full object-cover grayscale opacity-60" />
              </div>
            </div>
            
            <div className="lg:col-span-5 space-y-10 lg:pl-10">
              <span className="text-[#C5A059] text-[10px] uppercase tracking-[0.4em] font-bold">The Heritage</span>
              <h2 className="text-6xl font-serif italic leading-[1.1] text-brand-cream">The Architecture of Light</h2>
              <p className="text-brand-cream/60 leading-relaxed font-light text-sm tracking-wide">
                Fragrance is not just a scent; it is a structural element of one's identity. At Lumière, we honor the ancient Grasse traditions while pioneering molecular extraction that preserves the "light" of the raw botanical.
              </p>
              
              <div className="flex items-center gap-6 group cursor-pointer">
                <div className="w-12 h-[1px] bg-brand-gold group-hover:w-20 transition-all duration-500"></div>
                <span className="text-[11px] uppercase tracking-[0.3em] font-bold text-brand-gold">Watch the Process</span>
              </div>
              
              <div className="grid grid-cols-2 gap-12 pt-10 border-t border-white/10">
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] uppercase tracking-widest text-brand-gold">Longevity</span>
                  <span className="text-xl font-serif italic text-brand-cream">Substantial</span>
                </div>
                <div className="flex flex-col gap-1">
                  <span className="text-[9px] uppercase tracking-widest text-brand-gold">Sillage</span>
                  <span className="text-xl font-serif italic text-brand-cream">Intimate</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Testimonials */}
        <section className="bg-brand-ink py-32 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-8">
            <div className="text-center mb-20 italic">
              <span className="text-brand-gold text-[10px] uppercase tracking-[0.4em] font-bold mb-4 block">Testimonials</span>
              <h2 className="text-5xl font-serif text-brand-cream">Voices of Elegance</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { name: 'Elena R.', role: 'Fashion Consultant', quote: 'Soirée de Soie is purely addictive. It captures a structural precision I haven\'t found elsewhere.' },
                { name: 'Marcus T.', role: 'Architect', quote: 'Lumière Noire has a depth that feels like a physical space. It is my signature since day one.' },
                { name: 'Sophia W.', role: 'Floral Designer', quote: 'The botanical extraction is unparalleled. This is liquid gold in the form of scent.' }
              ].map((t, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.2 }}
                  viewport={{ once: true }}
                  className="bg-zinc-900/40 p-10 border border-white/5 relative group"
                >
                  <div className="text-brand-gold mb-8 flex gap-1 opacity-60 group-hover:opacity-100 transition-opacity">
                    {[1, 2, 3, 4, 5].map(s => <Star key={s} size={10} fill="currentColor" />)}
                  </div>
                  <p className="text-lg font-serif italic mb-10 text-brand-cream/80 leading-relaxed">"{t.quote}"</p>
                  <div className="pt-6 border-t border-white/5">
                    <h4 className="text-[10px] font-bold uppercase tracking-[0.3em] text-brand-cream">{t.name}</h4>
                    <p className="text-[9px] text-brand-gold uppercase tracking-[0.2em] mt-2 font-medium">{t.role}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Newsletter */}
        <section className="py-32 px-8 text-center bg-[#050505] border-t border-white/10">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-5xl font-serif italic mb-8 text-brand-cream">The Circle of Light</h2>
            <p className="text-brand-cream/40 mb-12 font-light tracking-wide">Privileged access to seasonal harvests and private reserve collections.</p>
            <div className="flex flex-col sm:flex-row gap-6">
              <input 
                type="email" 
                placeholder="YOUR EMAIL ADDRESS" 
                className="flex-1 bg-transparent border-b border-white/20 py-4 text-[10px] tracking-[0.3em] focus:outline-none focus:border-brand-gold transition-colors text-brand-cream uppercase"
                id="newsletter-email"
              />
              <button className="bg-brand-gold text-brand-ink px-12 py-4 text-[10px] font-bold uppercase tracking-[0.3em] hover:bg-brand-cream transition-all duration-500">
                Subscribe
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-brand-ink text-brand-cream/30 pt-24 pb-12 px-8 border-t border-white/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-24">
          <div className="space-y-8">
            <h1 className="text-2xl font-serif tracking-[0.3em] uppercase italic text-brand-cream">Lumière</h1>
            <p className="text-[10px] leading-relaxed max-w-xs uppercase tracking-[0.1em]">
              Fragrance Maison established 1984 • Paris. We weave the invisible threads of memory into liquid light.
            </p>
            <div className="flex gap-6 text-brand-cream/60">
              <Instagram size={18} className="hover:text-brand-gold cursor-pointer transition-colors" />
              <Facebook size={18} className="hover:text-brand-gold cursor-pointer transition-colors" />
              <Twitter size={18} className="hover:text-brand-gold cursor-pointer transition-colors" />
            </div>
          </div>
          
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-gold mb-10">Collections</h4>
            <ul className="text-[10px] space-y-6 tracking-[0.2em] uppercase">
              <li><a href="#" className="hover:text-brand-cream transition-colors">Shadow & Light</a></li>
              <li><a href="#" className="hover:text-brand-cream transition-colors">Eternal Bloom</a></li>
              <li><a href="#" className="hover:text-brand-cream transition-colors">Molecular Reserve</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-gold mb-10">Maison</h4>
            <ul className="text-[10px] space-y-6 tracking-[0.2em] uppercase">
              <li><a href="#" className="hover:text-brand-cream transition-colors">The Atelier</a></li>
              <li><a href="#" className="hover:text-brand-cream transition-colors">Our Story</a></li>
              <li><a href="#" className="hover:text-brand-cream transition-colors">Journal</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-gold mb-10">Client Service</h4>
            <ul className="text-[10px] space-y-6 tracking-[0.2em] uppercase">
              <li><a href="#" className="hover:text-brand-cream transition-colors">Fragrance Concierge</a></li>
              <li><a href="#" className="hover:text-brand-cream transition-colors">Store Locator</a></li>
              <li><a href="#" className="hover:text-brand-cream transition-colors">Shipping</a></li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
          <p className="text-[9px] tracking-[0.4em] uppercase">© 2024 Lumière Fragrance • Sustainable Sourcing</p>
          <div className="flex gap-10 text-[9px] tracking-[0.4em] uppercase">
            <a href="#" className="hover:text-brand-cream transition-colors">Cruelty Free</a>
            <a href="#" className="hover:text-brand-cream transition-colors">Terms</a>
          </div>
        </div>
      </footer>

      {/* Product Quickview Modal */}
      <AnimatePresence>
        {selectedPerfume && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-12"
          >
            <div className="absolute inset-0 bg-brand-ink/95 backdrop-blur-md" onClick={() => setSelectedPerfume(null)} />
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-brand-ink w-full max-w-6xl relative z-10 flex flex-col md:grid md:grid-cols-12 max-h-[90vh] overflow-hidden border border-white/10"
            >
              <button 
                onClick={() => setSelectedPerfume(null)}
                className="absolute top-6 right-6 z-20 text-brand-cream hover:text-brand-gold transition-colors"
              >
                <X size={24} />
              </button>
              
              <div className="md:col-span-6 bg-brand-ink h-[400px] md:h-full border-r border-white/10">
                <img src={selectedPerfume.image} alt={selectedPerfume.name} className="w-full h-full object-cover opacity-80" />
              </div>
              
              <div className="md:col-span-6 p-10 md:p-20 overflow-y-auto flex flex-col justify-center">
                <div className="mb-4">
                  <span className="text-brand-gold text-[10px] uppercase tracking-[0.4em] font-bold">{selectedPerfume.collection}</span>
                </div>
                <h2 className="text-5xl md:text-6xl font-serif italic mb-8 text-brand-cream leading-tight">{selectedPerfume.name}</h2>
                <div className="text-3xl font-light mb-12 text-brand-cream/90 font-serif italic border-b border-white/10 pb-6">${selectedPerfume.price}.00</div>
                
                <div className="space-y-12 mb-16">
                  <p className="text-brand-cream/60 leading-relaxed font-light tracking-wide text-sm">{selectedPerfume.description}</p>
                  
                  <div className="space-y-6">
                    <h4 className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-gold">Pyramide Olfactive</h4>
                    <div className="space-y-4">
                      {['Top', 'Heart', 'Base'].map((level) => (
                        <div key={level} className="flex justify-between items-baseline border-b border-white/5 pb-2">
                          <span className="text-[10px] uppercase tracking-[0.2em] text-brand-cream/30">{level}</span>
                          <span className="text-xs italic font-serif text-brand-cream/80">
                            {level === 'Top' ? selectedPerfume.topNotes.join(', ') : 
                             level === 'Heart' ? selectedPerfume.heartNotes.join(', ') : 
                             selectedPerfume.baseNotes.join(', ')}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
                
                <div className="flex flex-col sm:flex-row gap-6">
                  <button className="flex-1 bg-brand-gold text-brand-ink py-5 uppercase tracking-[0.3em] text-[11px] font-bold hover:bg-brand-cream transition-all duration-700">
                    Add to Collection
                  </button>
                  <button className="flex-none w-16 h-16 border border-white/10 flex items-center justify-center hover:bg-white/5 text-brand-cream transition-all">
                    <Heart size={20} />
                  </button>
                </div>
                
                <p className="mt-8 text-[8px] text-brand-cream/20 tracking-[0.3em] text-center uppercase">Complimentary Shipping & Samples Included</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/1234567890" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-8 left-8 z-[80] group flex items-center gap-4 transition-all duration-500"
      >
        <div className="relative">
          <div className="absolute inset-0 bg-brand-gold blur-lg opacity-0 group-hover:opacity-40 transition-opacity duration-500" />
          <div className="relative w-14 h-14 bg-brand-ink border border-white/20 rounded-full flex items-center justify-center text-brand-gold group-hover:bg-brand-gold group-hover:text-brand-ink transition-all duration-500 shadow-2xl">
            <svg 
              viewBox="0 0 24 24" 
              width="24" 
              height="24" 
              fill="currentColor" 
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M12.031 6.172c-3.181 0-5.767 2.586-5.768 5.766-.001 1.298.38 2.27 1.019 3.287l-.582 2.128 2.182-.573c.978.58 1.911.928 3.145.929 3.178 0 5.767-2.587 5.768-5.766 0-3.18-2.587-5.771-5.764-5.771zm3.392 8.244c-.144.405-.837.774-1.171.823-.339.049-.779.055-1.258-.1-.239-.078-.541-.189-.881-.337-1.442-.625-2.385-2.106-2.457-2.203-.072-.096-.604-.803-.604-1.532 0-.729.382-1.087.521-1.233.142-.146.307-.183.409-.183h.293c.094 0 .221-.036.339.255l.478 1.15c.044.1.072.2.034.275-.038.077-.058.125-.116.194-.058.07-.122.155-.174.209-.06.064-.122.134-.052.256.07.122.31 1.026.666 1.342.457.406.845.533.966.593.123.059.195.049.266-.03.072-.081.306-.358.388-.481.082-.123.164-.103.277-.063l1.116.525c.114.053.188.08.23.15.042.069.042.401-.102.806z"/>
              <path d="M12.188 2.01c-5.502 0-9.976 4.474-9.976 9.977 0 1.954.563 3.775 1.536 5.315l-1.631 5.952 6.1-1.601c1.554.851 3.336 1.336 5.23 1.336 5.502 0 9.977-4.474 9.977-9.976s-4.475-9.977-9.976-9.977zm0 18.232c-1.841 0-3.551-.531-4.996-1.444l-.358-.226-3.714.975 1-3.639-.249-.395c-.838-1.335-1.324-2.92-1.324-4.613 0-4.551 3.704-8.255 8.255-8.255s8.255 3.704 8.255 8.255-3.704 8.255-8.255 8.255z"/>
            </svg>
          </div>
        </div>
        <div className="overflow-hidden max-w-0 group-hover:max-w-[200px] transition-all duration-700 ease-out whitespace-nowrap">
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-gold bg-brand-ink/80 backdrop-blur-md px-4 py-2 border border-white/10 rounded-full">
            Consult a Perfumer
          </span>
        </div>
      </a>
    </div>
  );
}

function ScentMatcher() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState<Perfume | null>(null);

  const questions = [
    {
      title: 'Architectural Preference',
      options: ['Botanical Garden House', 'Mid-Century Atelier', 'Brutalist Seaside Villa', 'Classic Parisian Library']
    },
    {
      title: 'Material Resonance',
      options: ['Crisp Linen', 'Smooth Velvet', 'Raw Silk', 'Warm Cashmere']
    },
    {
      title: 'Intensity of Presence',
      options: ['Ethereal Whisper', 'Defined Aura', 'Commanding Sillage', 'Lingering Memory']
    }
  ];

  const handleAnswer = (option: string) => {
    const newAnswers = [...answers, option];
    setAnswers(newAnswers);
    if (step < questions.length - 1) {
      setStep(step + 1);
    } else {
      if (newAnswers[0].includes('Botanical')) setResult(PERFUMES[3]);
      else if (newAnswers[0].includes('Atelier')) setResult(PERFUMES[0]);
      else if (newAnswers[0].includes('Brutalist')) setResult(PERFUMES[1]);
      else setResult(PERFUMES[2]);
      setStep(step + 1);
    }
  };

  const reset = () => {
    setStep(0);
    setAnswers([]);
    setResult(null);
  };

  return (
    <div className="min-h-[450px] flex items-center justify-center">
      <AnimatePresence mode="wait">
        {step < questions.length ? (
          <motion.div 
            key={step}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.02 }}
            className="w-full max-w-2xl"
          >
            <p className="text-[10px] uppercase tracking-[0.4em] text-brand-gold mb-6 font-bold">Phase {step + 1} of {questions.length}</p>
            <h3 className="text-4xl md:text-5xl font-serif italic mb-12 text-brand-cream">{questions[step].title}</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {questions[step].options.map((opt) => (
                <button 
                  key={opt}
                  onClick={() => handleAnswer(opt)}
                  className="border border-white/10 py-5 px-8 text-[11px] tracking-[0.3em] uppercase text-brand-cream hover:bg-brand-gold hover:text-brand-ink transition-all duration-500 font-bold"
                >
                  {opt}
                </button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div 
            key="result"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col items-center"
          >
            {result && (
              <>
                <p className="text-[10px] uppercase tracking-[0.4em] text-brand-gold mb-8 font-bold">Your Olfactory Blueprint</p>
                <div className="w-56 h-72 overflow-hidden mb-12 border border-white/10 shadow-2xl relative">
                   <div className="absolute inset-0 bg-brand-gold/10 mix-blend-overlay z-10" />
                  <img src={result.image} alt={result.name} className="w-full h-full object-cover grayscale-[30%]" />
                </div>
                <h3 className="text-5xl font-serif italic mb-6 text-brand-cream">{result.name}</h3>
                <p className="text-brand-cream/40 max-w-md mx-auto mb-12 text-sm font-light italic leading-relaxed tracking-wide">"{result.description}"</p>
                <div className="flex gap-6">
                  <button className="bg-brand-gold text-brand-ink px-12 py-4 uppercase tracking-[0.3em] text-[10px] font-bold hover:bg-brand-cream transition-all duration-500">Acquire</button>
                  <button onClick={reset} className="border border-white/20 px-12 py-4 uppercase tracking-[0.3em] text-[10px] font-bold text-brand-cream hover:bg-white/5 transition-all">Re-evaluate</button>
                </div>
              </>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

