import React, { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring, AnimatePresence, useScroll, useTransform } from 'motion/react';
import heroImage from './assets/images/regenerated_image_1778004154120.jpg';
import menuImg1 from './assets/images/regenerated_image_1778004253254.jpg';
import menuImg2 from './assets/images/regenerated_image_1778004253634.jpg';
import menuImg3 from './assets/images/regenerated_image_1778004253993.jpg';
import menuImg4 from './assets/images/regenerated_image_1778004254562.jpg';
import menuImg5 from './assets/images/regenerated_image_1778004255192.jpg';
import menuImg6 from './assets/images/regenerated_image_1778004255719.jpg';
import menuImg7 from './assets/images/regenerated_image_1778004256097.jpg';
import logoImg from './assets/images/logo.png';
import aboutImg1 from './assets/images/regenerated_image_1778004813329.jpg';
import aboutImg2 from './assets/images/regenerated_image_1778005270983.jpg';
import heroProductImg from './assets/images/regenerated_image_1778263082330.png';
import { Facebook, Twitter, Youtube, CheckCircle, Leaf, Clock, Utensils, Snowflake, Heart, ArrowRight, MapPin } from 'lucide-react';

import newGreenSauceImg from './assets/images/regenerated_image_1779547925461.png';
import newRedSauceImg from './assets/images/regenerated_image_1779547927178.png';

import banner1 from './assets/images/Banner-1.png';
import banner2 from './assets/images/Banner-2.png';
import banner3 from './assets/images/Banner-3.png';
import banner4 from './assets/images/Banner-4.png';
import banner5 from './assets/images/Banner-5.png';
import banner6 from './assets/images/Banner-6.png';
import banner7 from './assets/images/Banner-7.png';

const MENU_ITEMS: Array<{ name: string; price: string; desc: string; img: string; priceStyle?: React.CSSProperties }> = [
  { name: 'African Green Sauce', price: '£29.97', desc: '100% Natural & Fresh. Made with premium quality green peppers. No preservatives added. Perfectly frozen fresh.', img: newGreenSauceImg },
  { name: 'African Pepper Sauce', price: '£29.97', desc: '100% Natural & Fresh. Made with fresh premium quality red peppers and tomatoes. Authentic flavour, no preservatives added.', img: newRedSauceImg, priceStyle: { fontFamily: 'Inter', fontWeight: 'normal' } },
  { name: 'Okro Soup', price: '£25.00', desc: 'Savor the rich, hearty goodness of our Okro Soup, a classic Nigerian favorite loved for...', img: menuImg3 },
  { name: 'Edikang Ikong Soup', price: '£40.00', desc: 'Our Edikang Ikong Soup is a perfect blend of finely sliced ugu (fluted pumpkin leaves)...', img: menuImg4 },
  { name: 'Efo-Riro Soup', price: '£32.00', desc: 'Enjoy our vibrant and flavorful Yoruba delicacy. Our Efo Riro is a rich, mouthwatering spinach...', img: menuImg6 },
  { name: 'Oha Soup', price: '£35.00', desc: 'Our Oha Soup is a rich, flavorful masterpiece made with tender Oha leaves, slowly simmered...', img: menuImg7 },
];

const HERO_IMAGES = [
  banner1,
  banner2,
  banner3,
  banner4,
  banner5,
  banner6,
  banner7,
];

export default function App() {
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);
  const [currentTab, setCurrentTab] = useState<'home' | 'about'>('home');

  const navigateTo = (tab: 'home' | 'about', sectionId?: string) => {
    setCurrentTab(tab);
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 150);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentHeroIndex((prev) => (prev + 1) % HERO_IMAGES.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  const openWhatsApp = (itemName?: string) => {
    const text = itemName 
      ? `Hello, I would like to order: ${itemName}`
      : `Hello, I would like to place an order.`;
    window.open(`https://wa.me/447533257189?text=${encodeURIComponent(text)}`, '_blank');
  };

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const springConfig = { damping: 25, stiffness: 300 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      cursorX.set(e.clientX - 16);
      cursorY.set(e.clientY - 16);
    };

    window.addEventListener('mousemove', moveCursor);

    return () => {
      window.removeEventListener('mousemove', moveCursor);
    };
  }, [cursorX, cursorY]);

  return (
    <div className="min-h-screen bg-[#07130c] text-[#F2F2F2] font-sans selection:bg-[#ECC415] selection:text-[#07130c] pb-20">
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-[#ECC415]/50 bg-[#ECC415]/20 pointer-events-none z-[9999] backdrop-blur-sm hidden md:block"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
      />
      
      <div className="bg-[#FDF9F1] text-[#0B5E3C] relative overflow-hidden">
        {/* Navigation */}
        <motion.nav 
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative w-full z-50 px-6 lg:px-12 py-6 flex justify-between items-center">
          <div className="flex items-center cursor-pointer" onClick={() => navigateTo('home')}>
            <img src={logoImg} alt="Tita" className="h-14 w-auto object-contain" />
          </div>
          <div className="hidden lg:flex gap-8 text-[11px] uppercase tracking-widest font-bold text-[#0B5E3C]">
            <button onClick={() => navigateTo('home')} className={`transition-colors hover:text-[#D0121A] ${currentTab === 'home' ? 'text-[#D0121A] border-b-2 border-[#D0121A] pb-1' : ''}`}>Home</button>
            <button onClick={() => navigateTo('about')} className={`transition-colors hover:text-[#D0121A] ${currentTab === 'about' ? 'text-[#D0121A] border-b-2 border-[#D0121A] pb-1' : ''}`}>About Us</button>
            <button onClick={() => navigateTo('home', 'featured-combos')} className="transition-colors hover:text-[#D0121A]">Special Combos</button>
            <button onClick={() => navigateTo('home', 'meals')} className="transition-colors hover:text-[#D0121A]">Soups &amp; Sauces</button>
            <button onClick={() => navigateTo('home', 'order')} className="transition-colors hover:text-[#D0121A]">How it Works</button>
            <button onClick={() => navigateTo('home', 'features')} className="transition-colors hover:text-[#D0121A]">Benefits</button>
            <button onClick={() => navigateTo('home', 'contact')} className="transition-colors hover:text-[#D0121A]">Contact</button>
          </div>
          <motion.button 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => openWhatsApp()} 
            className="hidden lg:inline-block px-8 py-3 bg-[#0B5E3C] text-[#FFFFFF] font-bold rounded-full text-[12px] uppercase tracking-widest hover:bg-[#07472d] transition-colors shadow-lg">
            Order Now
          </motion.button>
        </motion.nav>

        {currentTab === 'home' ? (
          <>
            {/* Hero Section */}
            <header id="home" className="relative w-full bg-[#07130c] overflow-hidden group flex items-center justify-center">
              {/* Invisible spacer image to perfectly establish the container's fluid height based on image aspect ratio */}
              <img src={HERO_IMAGES[0]} alt="" className="w-full h-auto opacity-0 pointer-events-none" />

              <AnimatePresence mode="wait">
                <motion.img 
                  key={currentHeroIndex}
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.2, ease: "easeInOut" }}
                  src={HERO_IMAGES[currentHeroIndex]} 
                  alt="Tita Banner" 
                  className="absolute inset-0 w-full h-full object-cover object-center"
                  referrerPolicy="no-referrer"
                />
              </AnimatePresence>
              
              <div className="absolute inset-0 bg-black/10 pointer-events-none" />

              {/* Slider Controls */}
              <div className="absolute bottom-6 md:bottom-12 left-0 right-0 flex justify-center gap-3 z-30">
                {HERO_IMAGES.map((_, idx) => (
                  <button 
                    key={idx}
                    onClick={() => setCurrentHeroIndex(idx)}
                    className={`h-3 rounded-full transition-all duration-300 ${currentHeroIndex === idx ? 'bg-[#ECC415] w-10' : 'bg-white/80 w-3 hover:bg-white'} shadow-md`}
                    aria-label={`Go to slide ${idx + 1}`}
                  />
                ))}
              </div>
              
              <button 
                onClick={() => setCurrentHeroIndex((prev) => (prev - 1 + HERO_IMAGES.length) % HERO_IMAGES.length)}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-14 md:h-14 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity z-30 hover:bg-black/40"
              >
                <span className="sr-only">Previous</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>
              </button>
              
              <button 
                onClick={() => setCurrentHeroIndex((prev) => (prev + 1) % HERO_IMAGES.length)}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 md:w-14 md:h-14 rounded-full bg-black/20 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 transition-opacity z-30 hover:bg-black/40"
              >
                <span className="sr-only">Next</span>
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-6 h-6"><path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
              </button>
            </header>

            {/* Green Divider Banner */}
            <div id="features-banner" className="relative w-full bg-[#0B5E3C] text-white py-6 lg:py-8 border-b-[8px] border-[#D0121A] z-30">
               <div className="max-w-7xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row justify-between items-center gap-8">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6 flex-1 w-full text-center md:text-left">
                    <div className="flex flex-col md:flex-row items-center gap-3 justify-center md:justify-start">
                       <MapPin className="text-[#D0121A]" size={28} />
                       <span className="text-[10px] md:text-xs font-bold leading-tight uppercase tracking-wide">Authentically<br/>Nigerian</span>
                    </div>
                    <div className="flex flex-col md:flex-row items-center gap-3 justify-center md:justify-start">
                       <div className="w-7 h-7 rounded-full border-[1.5px] border-[#A9CBA2] flex items-center justify-center p-1"><Leaf size={16} className="text-[#A9CBA2]" /></div>
                       <span className="text-[10px] md:text-xs font-bold leading-tight uppercase tracking-wide text-[#FDF9F1]">Premium Ingredients<br/>Real Flavours</span>
                    </div>
                    <div className="flex flex-col md:flex-row items-center gap-3 justify-center md:justify-start">
                       <Snowflake size={28} className="text-[#A9CBA2]" />
                       <span className="text-[10px] md:text-xs font-bold leading-tight uppercase tracking-wide text-[#FDF9F1]">Frozen Fresh<br/>Locked in Goodness</span>
                    </div>
                    <div className="flex flex-col md:flex-row items-center gap-3 justify-center md:justify-start">
                       <Heart size={28} fill="#D0121A" className="text-[#D0121A]" />
                       <span className="text-[10px] md:text-xs font-bold leading-tight uppercase tracking-wide text-[#FDF9F1]">Made with Love<br/>Just for You</span>
                    </div>
                  </div>
                  <div className="text-[#ECC415] font-serif italic text-3xl lg:text-4xl pr-4 transform -rotate-2 whitespace-nowrap">
                     Tita has got you covered!
                  </div>
               </div>
            </div>
          </>
        ) : (
          <div className="bg-[#FDF9F1] py-16 md:py-24 text-center z-30 relative px-6 max-w-4xl mx-auto">
            <span className="text-[11px] uppercase tracking-[0.3em] text-[#D0121A] font-bold">The Tita Blog</span>
            <h1 className="text-4xl md:text-6xl font-serif text-[#0B5E3C] mt-4 font-bold tracking-tight">
              From Grandma's Kitchen <span className="font-light italic text-[#D0121A]">to Your Freezer</span>
            </h1>
            <div className="flex items-center justify-center gap-3 mt-6 text-xs text-[#0B5E3C]/70 font-mono">
              <span>June 30, 2026</span>
              <span>•</span>
              <span>2 Min Read</span>
              <span>•</span>
              <span className="font-bold text-[#0B5E3C]">By Chef Jibs</span>
            </div>
          </div>
        )}
      </div>

      {currentTab === 'home' ? (
        <>
          {/* Featured Combos Section - Light Mode */}
          <section id="featured-combos" className="w-full bg-[#FDF9F1] py-24 px-6 md:px-12 border-b border-[#0B5E3C]/10 text-[#0B5E3C] z-30 relative">
            <div className="max-w-7xl mx-auto">
              <div className="text-center mb-16">
                <span className="text-[11px] uppercase tracking-[0.3em] text-[#D0121A] font-bold">Featured Bundles</span>
                <h2 className="text-4xl md:text-5xl font-serif text-[#0B5E3C] mt-4 font-bold tracking-tight">
                  Tita Combo <span className="font-light italic text-[#D0121A]">Specials</span>
                </h2>
                <p className="text-xs md:text-sm text-[#0B5E3C]/70 mt-3 font-mono">
                  Authentic flavor meets great value • Perfect for stocking up your freezer
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
                {/* Product 1: Tita Jollof Sauce – 3 Jars Combo */}
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6 }}
                  className="bg-white rounded-2xl p-6 border border-black/5 shadow-[0_4px_24px_rgba(0,0,0,0.02)] flex flex-col hover:shadow-[0_12px_40px_rgba(0,0,0,0.06)] transition-all duration-300"
                >
                  <div className="relative aspect-square overflow-hidden rounded-xl mb-6 bg-[#FDF9F1]/50 border border-black/5">
                    <img 
                      src={heroProductImg} 
                      alt="Tita Jollof Sauce – 3 Jars Combo" 
                      className="w-full h-full object-cover hover:scale-103 transition-transform duration-500" 
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 right-4 bg-[#D0121A] text-white text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-sm">
                      Best Seller
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[10px] uppercase tracking-widest text-[#D0121A] font-bold">Premium Combo</span>
                      <div className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-[#0B5E3C]" />
                        <span className="text-[10px] font-mono text-[#0B5E3C]/70 font-semibold uppercase">3 Jars</span>
                      </div>
                    </div>

                    <h3 className="text-2xl font-serif text-[#0B5E3C] font-bold tracking-tight mb-3">
                      Tita Jollof Sauce – 3 Jars Combo
                    </h3>

                    <p className="text-sm text-[#0B5E3C]/80 leading-relaxed mb-6 font-medium">
                      Bring the rich, smoky taste of Nigerian jollof to your kitchen in minutes. Tita Jollof Sauce is packed with bold tomato, pepper, and spice flavours, making it perfect for rice, pasta, stews, grills, and quick family meals.
                    </p>

                    <div className="mt-auto space-y-6">
                      <div className="bg-[#0B5E3C]/5 rounded-xl p-4 border border-[#0B5E3C]/10">
                        <span className="text-[10px] font-mono uppercase font-bold text-[#D0121A] tracking-wider block mb-1">
                          Best for
                        </span>
                        <p className="text-xs text-[#0B5E3C]/90 font-medium">
                          Jollof rice, pasta, stews, party meals, and everyday cooking.
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-[#0B5E3C]/10">
                        <div className="flex flex-col">
                          <span className="text-[10px] uppercase font-mono tracking-widest text-[#0B5E3C]/60">Special Offer</span>
                          <span className="text-2xl font-bold text-[#D0121A] font-mono tracking-tight tabular-nums">£29.97</span>
                        </div>
                        <motion.button 
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.96 }}
                          onClick={() => openWhatsApp("Tita Jollof Sauce – 3 Jars Combo")}
                          className="bg-[#0B5E3C] text-white font-bold text-xs uppercase tracking-widest px-5 py-3 rounded-full hover:bg-[#07472d] transition-colors flex items-center gap-1.5 shadow-sm active:scale-[0.96] transition-transform"
                        >
                          Buy Offer <ArrowRight size={13} />
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Product 2: Tita African Green Sauce – 3 Packs Combo */}
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.1 }}
                  className="bg-white rounded-2xl p-6 border border-black/5 shadow-[0_4px_24px_rgba(0,0,0,0.02)] flex flex-col hover:shadow-[0_12px_40px_rgba(0,0,0,0.06)] transition-all duration-300"
                >
                  <div className="relative aspect-square overflow-hidden rounded-xl mb-6 bg-[#FDF9F1]/50 border border-black/5">
                    <img 
                      src={newGreenSauceImg} 
                      alt="Tita African Green Sauce – 3 Packs Combo" 
                      className="w-full h-full object-cover hover:scale-103 transition-transform duration-500" 
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 right-4 bg-[#0B5E3C] text-white text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-sm">
                      100% Natural
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[10px] uppercase tracking-widest text-[#D0121A] font-bold">Premium Combo</span>
                      <div className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-[#0B5E3C]" />
                        <span className="text-[10px] font-mono text-[#0B5E3C]/70 font-semibold uppercase">3 Packs</span>
                      </div>
                    </div>

                    <h3 className="text-2xl font-serif text-[#0B5E3C] font-bold tracking-tight mb-3">
                      Tita African Green Sauce – 3 Packs Combo
                    </h3>

                    <p className="text-sm text-[#0B5E3C]/80 leading-relaxed mb-6 font-medium">
                      Fresh, vivid, and full of authentic flavour, Tita African Green Sauce is made for those who love a bold green pepper taste. It pairs beautifully with rice, yam, pasta, grilled meats, fish, and vegetables.
                    </p>

                    <div className="mt-auto space-y-6">
                      <div className="bg-[#0B5E3C]/5 rounded-xl p-4 border border-[#0B5E3C]/10">
                        <span className="text-[10px] font-mono uppercase font-bold text-[#D0121A] tracking-wider block mb-1">
                          Best for
                        </span>
                        <p className="text-xs text-[#0B5E3C]/90 font-medium">
                          Basmati rice, yam, grills, soups, stir-fries, and quick meals.
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-[#0B5E3C]/10">
                        <div className="flex flex-col">
                          <span className="text-[10px] uppercase font-mono tracking-widest text-[#0B5E3C]/60">Special Offer</span>
                          <span className="text-2xl font-bold text-[#D0121A] font-mono tracking-tight tabular-nums">£29.97</span>
                        </div>
                        <motion.button 
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.96 }}
                          onClick={() => openWhatsApp("Tita African Green Sauce – 3 Packs Combo")}
                          className="bg-[#0B5E3C] text-white font-bold text-xs uppercase tracking-widest px-5 py-3 rounded-full hover:bg-[#07472d] transition-colors flex items-center gap-1.5 shadow-sm active:scale-[0.96] transition-transform"
                        >
                          Buy Offer <ArrowRight size={13} />
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </motion.div>

                {/* Product 3: Tita African Pepper Sauce – 3 Packs Combo */}
                <motion.div 
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="bg-white rounded-2xl p-6 border border-black/5 shadow-[0_4px_24px_rgba(0,0,0,0.02)] flex flex-col hover:shadow-[0_12px_40px_rgba(0,0,0,0.06)] transition-all duration-300"
                >
                  <div className="relative aspect-square overflow-hidden rounded-xl mb-6 bg-[#FDF9F1]/50 border border-black/5">
                    <img 
                      src={newRedSauceImg} 
                      alt="Tita African Pepper Sauce – 3 Packs Combo" 
                      className="w-full h-full object-cover hover:scale-103 transition-transform duration-500" 
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 right-4 bg-[#ECC415] text-[#07130c] text-[11px] font-bold uppercase tracking-widest px-3 py-1 rounded-full shadow-sm">
                      Rich &amp; Spicy
                    </div>
                  </div>

                  <div className="flex-1 flex flex-col">
                    <div className="flex items-center justify-between gap-2 mb-2">
                      <span className="text-[10px] uppercase tracking-widest text-[#D0121A] font-bold">Premium Combo</span>
                      <div className="flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-[#0B5E3C]" />
                        <span className="text-[10px] font-mono text-[#0B5E3C]/70 font-semibold uppercase">3 Packs</span>
                      </div>
                    </div>

                    <h3 className="text-2xl font-serif text-[#0B5E3C] font-bold tracking-tight mb-3">
                      Tita African Pepper Sauce – 3 Packs Combo
                    </h3>

                    <p className="text-sm text-[#0B5E3C]/80 leading-relaxed mb-6 font-medium">
                      A rich and spicy ready-to-enjoy pepper sauce made for flavour lovers. Tita African Pepper Sauce brings heat, depth, and authentic Nigerian taste to your meals without the stress of cooking from scratch.
                    </p>

                    <div className="mt-auto space-y-6">
                      <div className="bg-[#0B5E3C]/5 rounded-xl p-4 border border-[#0B5E3C]/10">
                        <span className="text-[10px] font-mono uppercase font-bold text-[#D0121A] tracking-wider block mb-1">
                          Best for
                        </span>
                        <p className="text-xs text-[#0B5E3C]/90 font-medium">
                          Rice, pasta, eggs, meats, grills, sandwiches, and dipping.
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-[#0B5E3C]/10">
                        <div className="flex flex-col">
                          <span className="text-[10px] uppercase font-mono tracking-widest text-[#0B5E3C]/60">Special Offer</span>
                          <span className="text-2xl font-bold text-[#D0121A] font-mono tracking-tight tabular-nums">£29.97</span>
                        </div>
                        <motion.button 
                          whileHover={{ scale: 1.03 }}
                          whileTap={{ scale: 0.96 }}
                          onClick={() => openWhatsApp("Tita African Pepper Sauce – 3 Packs Combo")}
                          className="bg-[#0B5E3C] text-white font-bold text-xs uppercase tracking-widest px-5 py-3 rounded-full hover:bg-[#07472d] transition-colors flex items-center gap-1.5 shadow-sm active:scale-[0.96] transition-transform"
                        >
                          Buy Offer <ArrowRight size={13} />
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </div>
            </div>
          </section>

          {/* Our Products Section */}
          <section id="meals" className="py-24 px-8 md:px-20 max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#ECC415] font-bold">Our Products</span>
              <h2 className="text-4xl font-serif text-[#A9CBA2] mt-4 italic font-bold">
                Soups &amp; Sauces
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
              {MENU_ITEMS.map((item, idx) => (
                <motion.div 
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-100px" }}
                  transition={{ delay: idx * 0.1, duration: 0.6 }}
                  whileHover={{ y: -5 }}
                  key={idx} className="bg-[#0B5E3C]/30 border border-[#A9CBA2]/20 p-6 flex flex-col items-center text-center group hover:border-[#ECC415]/50 transition-colors shadow-sm rounded-xl overflow-hidden">
                  <div className="w-full aspect-[4/3] overflow-hidden mb-6 border border-[#0B5E3C] rounded-lg">
                    <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" loading="lazy" />
                  </div>
                  <h3 className="text-lg font-serif mb-3 text-[#FFFFFF] font-bold">{item.name}</h3>
                  <p className="text-sm opacity-90 leading-relaxed mb-6 text-[#A9CBA2]">
                    {item.desc}
                  </p>
                  <div className="mt-auto pt-4 border-t border-[#A9CBA2]/10 w-full flex justify-between items-center">
                    <span className="font-bold text-[#ECC415] text-lg" style={item.priceStyle}>{item.price}</span>
                    <motion.button 
                      whileHover={{ scale: 1.05, color: "#ECC415" }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => openWhatsApp(item.name)} className="text-[10px] uppercase tracking-widest font-bold text-[#FFFFFF] transition-colors bg-[#ECC415]/20 px-4 py-2 rounded-full border border-[#ECC415]/50">
                      Add to Order
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>
          </section>

          {/* Benefits Section */}
          <section id="features" className="py-24 px-8 md:px-20 max-w-7xl mx-auto border-t border-[#A9CBA2]/10 bg-[#07130c]">
            <div className="text-center mb-16">
              <span className="text-[10px] uppercase tracking-[0.3em] text-[#ECC415] font-bold">Why Choose Us</span>
              <h2 className="text-4xl md:text-5xl font-serif text-[#A9CBA2] mt-4 italic font-bold">
                Benefits
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[
                { 
                  title: "Flavourful", 
                  desc: "Authentically made with traditional techniques by chefs using the freshest ingredients, ensuring maximum flavours with every bite.",
                  icon: <Utensils size={32} className="text-[#ECC415]" />
                },
                { 
                  title: "Stress Free", 
                  desc: "No more dirty kitchens, mountains of dishes and strange smells! Just heat them up and enjoy high quality food with no energies spent.",
                  icon: <Clock size={32} className="text-[#ECC415]" />
                },
                { 
                  title: "Zero Waste", 
                  desc: "We've taken care of all the cooking clean-up! All you need to do is recycle/reuse our packaging and the Earth will thank you.",
                  icon: <Leaf size={32} className="text-[#ECC415]" />
                },
                { 
                  title: "Super Easy", 
                  desc: "It's so simple and easy, no more long lines. Just heat the dishes and you'll be able to enjoy restaurant-quality meals in no time!",
                  icon: <CheckCircle size={32} className="text-[#ECC415]" />
                }
              ].map((benefit, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.6 }}
                  className="bg-[#0B5E3C]/20 border border-[#A9CBA2]/10 p-8 rounded-xl text-center hover:border-[#ECC415]/50 transition-colors"
                >
                  <div className="flex justify-center mb-6">{benefit.icon}</div>
                  <h3 className="text-xl font-bold text-[#FFFFFF] mb-4">{benefit.title}</h3>
                  <p className="text-[#A9CBA2] text-sm leading-relaxed opacity-90">{benefit.desc}</p>
                </motion.div>
              ))}
            </div>
          </section>

          {/* How to Order / How it works Section - Premium Light Mode Blog Post */}
          <section id="order" className="py-24 px-6 md:px-12 bg-[#FDF9F1] text-[#0B5E3C] border-t border-[#0B5E3C]/10 w-full z-30 relative">
            <div className="max-w-3xl mx-auto">
              <div className="text-center mb-12">
                <span className="text-[11px] uppercase tracking-[0.3em] text-[#D0121A] font-bold">The Tita Guide</span>
                <h2 className="text-3xl md:text-5xl font-serif text-[#0B5E3C] mt-3 font-bold tracking-tight">
                  From Our Kitchen <span className="font-light italic text-[#D0121A]">to Your Freezer</span>
                </h2>
                <div className="flex items-center justify-center gap-3 mt-4 text-xs text-[#0B5E3C]/70 font-mono">
                  <span>A Quick Delivery Overview</span>
                  <span>•</span>
                  <span>1 Min Read</span>
                </div>
              </div>

              <div className="mx-auto max-w-2xl text-base md:text-lg text-[#0B5E3C]/90 leading-relaxed space-y-6 font-medium">
                <p>
                  We believe that authentic Nigerian flavors shouldn't be hard to find or time-consuming to make. That’s why we’ve designed a simple, seamless process to bring Chef Jibs' culinary creations straight from our kitchen to your home.
                </p>
                <p>
                  First, choose from our carefully curated menu of traditional soups and rich rice dishes. Our chefs then prepare every single meal from scratch, slowly simmering each batch using fresh, premium ingredients. To guarantee absolute freshness without using any artificial preservatives, the meals are immediately flash-frozen.
                </p>
                
                {/* Visual Highlight block / card */}
                <div className="bg-[#0B5E3C] text-[#FDF9F1] p-6 rounded-2xl my-10 shadow-sm border border-black/5 text-center">
                  <p className="font-serif italic text-lg leading-tight font-semibold text-[#ECC415] mb-2">
                    "Frozen Fresh & Delighted Every Wednesday & Friday"
                  </p>
                  <p className="text-xs text-[#FDF9F1]/80 max-w-md mx-auto">
                    We ship our meals in specially insulated, planet-friendly packaging to ensure they arrive perfectly chilled and ready for your freezer.
                  </p>
                </div>

                <p>
                  Your meals are shipped directly to your door anywhere in the UK. Because they stay cold for hours outside, you don't have to worry if you are not home. Simply unpack, stock your freezer, and heat them up whenever you need a delicious, authentic taste of home.
                </p>

                <div className="pt-8 border-t border-[#0B5E3C]/10 flex flex-col sm:flex-row justify-between items-center gap-6">
                  <div>
                    <p className="font-bold text-[#0B5E3C]">Questions about delivery?</p>
                    <p className="text-xs text-[#0B5E3C]/70">We are happy to assist you anytime.</p>
                  </div>
                  <motion.button 
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.96 }}
                    onClick={() => openWhatsApp("How it works enquiry")}
                    className="bg-[#D0121A] text-white font-bold text-xs uppercase tracking-widest px-6 py-3.5 rounded-full shadow-md hover:bg-[#b00f15] transition-colors flex items-center gap-2"
                  >
                    Chat on WhatsApp <ArrowRight size={14} />
                  </motion.button>
                </div>
              </div>
            </div>
          </section>
        </>
      ) : (
        /* About Section - Premium Light Mode Blog Post */
        <section id="about" className="bg-[#FDF9F1] text-[#0B5E3C] py-12 pb-24 px-6 md:px-12 w-full z-30 relative">
          <div className="max-w-3xl mx-auto">
            {/* Featured Image with concentric border-radius & subtle 1px outline with low opacity */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="relative w-full aspect-[16/10] overflow-hidden rounded-2xl mb-12 shadow-md border border-black/5"
            >
              <img 
                src={aboutImg1} 
                alt="Chef Jibs preparing authentic ingredients" 
                className="w-full h-full object-cover hover:scale-102 transition-transform duration-700" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/[0.02]" />
            </motion.div>

            {/* Blog Post Body */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="mx-auto max-w-2xl text-base md:text-lg text-[#0B5E3C]/90 leading-relaxed space-y-8 font-medium"
            >
              <p className="first-letter:text-5xl first-letter:font-serif first-letter:font-bold first-letter:text-[#D0121A] first-letter:mr-3 first-letter:float-left first-letter:leading-none">
                Growing up in Nigeria, every meal was a sensory celebration: the spicy, smoky aroma of party Jollof rice drifting across family gatherings, the comforting depth of freshly simmered Egusi soup on rainy evenings, and the golden crunch of hot Puff-Puff.
              </p>
              
              <p>
                But as a busy working mother in the UK, preparing these cherished childhood recipes from scratch became an elusive luxury. Juggling professional demands with family life meant that authentic tastes were too often sacrificed for convenience. 
              </p>

              {/* Duo Grid with side-by-side subtle visual elements */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-12">
                <div className="relative aspect-[4/3] rounded-xl overflow-hidden shadow-sm border border-black/5">
                  <img src={aboutImg2} alt="Fresh traditional ingredients" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  <div className="absolute inset-0 bg-black/[0.02]" />
                </div>
                <div className="bg-[#0B5E3C] text-[#FDF9F1] p-6 rounded-xl flex items-center justify-center text-center shadow-sm">
                  <p className="font-serif italic text-lg leading-tight font-semibold text-[#ECC415]">
                    "Authentic flavourful taste of Nigeria, frozen fresh to fit into your modern, fast-paced life."
                  </p>
                </div>
              </div>

              <p>
                This was the spark for <strong className="text-[#0B5E3C] font-bold">Tita</strong>. I realised that time-poor families shouldn't have to choose between convenience and culture. We set out on a mission to capture the true, vibrant essence of Nigerian cooking, prepared exactly how our grandmothers did.
              </p>

              <p>
                Using time-honoured culinary techniques and real premium ingredients, our chefs cook each small batch to absolute perfection. Then, utilizing state-of-the-art freezing technology, we lock in the fresh flavors and nutrients at their absolute peak—with zero artificial preservatives or additives.
              </p>

              {/* Premium Quote Callout */}
              <blockquote className="border-l-4 border-[#D0121A] pl-6 my-8 italic font-serif text-xl md:text-2xl text-[#0B5E3C] bg-[#0B5E3C]/5 py-4 pr-4 rounded-r-xl">
                “Tita is more than just dinner. It's a bridge to your roots, a taste of home, and an effortless way to share authentic warmth with those you love.”
              </blockquote>

              <p>
                When you heat up a Tita meal, you aren't just getting convenience. You are unlocking a handcrafted experience full of the memories, depth, and love that define our culinary heritage. Ready when you are, from our kitchen straight to your freezer.
              </p>

              {/* End signature & CTA button */}
              <div className="pt-8 border-t border-[#0B5E3C]/10 flex flex-col sm:flex-row justify-between items-center gap-6">
                <div>
                  <p className="font-bold text-[#0B5E3C]">Chef Jibs</p>
                  <p className="text-xs text-[#0B5E3C]/70">Founder, Tita</p>
                </div>
                <motion.button 
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={() => navigateTo('home', 'meals')}
                  className="bg-[#D0121A] text-white font-bold text-xs uppercase tracking-widest px-6 py-3 rounded-full shadow-md hover:bg-[#b00f15] transition-colors flex items-center gap-2"
                >
                  Explore Our Menu <ArrowRight size={14} />
                </motion.button>
              </div>
            </motion.div>
          </div>
        </section>
      )}

      {/* Footer */}
      <footer className="mt-12 bg-[#040a06] py-16 px-8 md:px-20 border-t border-[#A9CBA2]/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          
          <div className="flex flex-col">
            <div className="flex items-center mb-6">
              <img src={logoImg} alt="Tita" className="h-16 w-auto object-contain drop-shadow-md brightness-200 contrast-125 cursor-pointer" onClick={() => navigateTo('home')} />
            </div>
            <p className="text-xs opacity-90 leading-relaxed mb-6 max-w-xs text-[#F2F2F2]">
              Capturing the essence of Nigeria's culinary heritage. We bring you fresh, wholesome meals.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-[#A9CBA2] hover:text-[#ECC415] transition-colors"><Facebook size={18} /></a>
              <a href="#" className="text-[#A9CBA2] hover:text-[#ECC415] transition-colors"><Twitter size={18} /></a>
              <a href="#" className="text-[#A9CBA2] hover:text-[#ECC415] transition-colors"><Youtube size={18} /></a>
            </div>
          </div>

          <div className="flex flex-col">
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#ECC415] mb-6">Explore</h4>
            <div className="flex flex-col gap-3 text-xs text-[#F2F2F2] opacity-90 items-start">
              <button onClick={() => navigateTo('home')} className="hover:text-[#A9CBA2] transition-colors text-left">Home</button>
              <button onClick={() => navigateTo('about')} className="hover:text-[#A9CBA2] transition-colors text-left">About Us</button>
              <button onClick={() => navigateTo('home', 'featured-combos')} className="hover:text-[#A9CBA2] transition-colors text-left">Special Combos</button>
              <button onClick={() => navigateTo('home', 'meals')} className="hover:text-[#A9CBA2] transition-colors text-left">Soups &amp; Sauces</button>
              <button onClick={() => navigateTo('home', 'order')} className="hover:text-[#A9CBA2] transition-colors text-left">How to Order</button>
            </div>
          </div>

          <div className="flex flex-col">
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#ECC415] mb-6">Important</h4>
            <div className="flex flex-col gap-3 text-xs text-[#F2F2F2] opacity-90">
              <a href="#" className="hover:text-[#A9CBA2] transition-colors">For Catering Enquiries</a>
              <a href="#" className="hover:text-[#A9CBA2] transition-colors">Delivery Terms</a>
              <a href="#" className="hover:text-[#A9CBA2] transition-colors">Privacy Policy</a>
            </div>
          </div>

          <div id="contact" className="flex flex-col">
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#ECC415] mb-6">Contact</h4>
            <div className="flex flex-col gap-3 text-xs text-[#F2F2F2] opacity-90">
              <a href="mailto:Tita@eatablesfc.com" className="hover:text-[#A9CBA2] transition-colors">Tita@eatablesfc.com</a>
              <a href="mailto:tita@gmail.com" className="hover:text-[#A9CBA2] transition-colors">tita@gmail.com</a>
              <a href="tel:07533257189" className="hover:text-[#A9CBA2] transition-colors">07533 257 189</a>
            </div>
          </div>

        </div>
        <div className="max-w-7xl mx-auto mt-16 pt-8 border-t border-[#A9CBA2]/20 text-center text-[10px] uppercase tracking-widest text-[#A9CBA2]">
          Tita Foods &copy; {new Date().getFullYear()} &bull; All Rights Reserved.
        </div>
      </footer>
    </div>
  );
}
