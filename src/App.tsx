import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'motion/react';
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
import { Facebook, Twitter, Youtube, CheckCircle } from 'lucide-react';

const MENU_ITEMS = [
  { name: 'Okro Soup', price: '£25.00', desc: 'Savor the rich, hearty goodness of our Okro Soup, a classic Nigerian favorite loved for...', img: menuImg1 },
  { name: 'Edikang Ikong Soup', price: '£40.00', desc: 'Our Edikang Ikong Soup is a perfect blend of finely sliced ugu (fluted pumpkin leaves)...', img: menuImg2 },
  { name: 'Bitter-Leaf Soup', price: '£35.00', desc: 'Our classic Igbo delicacy, OFE UNUGBU (Bitter Leaf Soup) is a rich and deeply flavorful...', img: menuImg3 },
  { name: 'Efo-Riro Soup', price: '£32.00', desc: 'Enjoy our vibrant and flavorful Yoruba delicacy. Our Efo Riro is a rich, mouthwatering spinach...', img: menuImg4 },
  { name: 'Oha Soup', price: '£35.00', desc: 'Our Oha Soup is a rich, flavorful masterpiece made with tender Oha leaves, slowly simmered...', img: menuImg5 },
  { name: 'Vegetable Soup', price: '£30.00', desc: 'Our vegetable soup is a perfect blend of fresh, handpicked ugu (fluted pumpkin leaves) and...', img: menuImg6 },
  { name: 'Egusi Soup', price: '£20.00', desc: 'Savor the irresistible taste of our authentic Egusi Soup, a beloved Nigerian delicacy made with...', img: menuImg7 },
];

export default function App() {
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
    <div className="min-h-screen bg-[#07130c] text-[#F2F2F2] font-sans selection:bg-[#F7941D] selection:text-white pb-20">
      <motion.div
        className="fixed top-0 left-0 w-8 h-8 rounded-full border border-[#F7941D]/50 bg-[#F7941D]/20 pointer-events-none z-[9999] backdrop-blur-sm hidden md:block"
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
        }}
      />
      
      {/* Navigation */}
      <motion.nav 
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="absolute top-0 w-full z-50 px-8 py-6 flex justify-between items-center bg-gradient-to-b from-[#07130c]/90 to-transparent">
        <div className="flex items-center">
          <img src={logoImg} alt="Tita" className="h-12 w-auto object-contain brightness-200 contrast-125" />
        </div>
        <div className="hidden md:flex gap-10 text-[11px] uppercase tracking-widest font-semibold text-[#F2F2F2]">
          <motion.a whileHover={{ y: -2, color: "#F7941D" }} href="#home" className="transition-colors">Home</motion.a>
          <motion.a whileHover={{ y: -2, color: "#F7941D" }} href="#meals" className="transition-colors">Our Meals</motion.a>
          <motion.a whileHover={{ y: -2, color: "#F7941D" }} href="#order" className="transition-colors">How to Order</motion.a>
          <motion.a whileHover={{ y: -2, color: "#F7941D" }} href="#about" className="transition-colors">About Us</motion.a>
          <motion.a whileHover={{ y: -2, color: "#F7941D" }} href="#contact" className="transition-colors">Contact</motion.a>
        </div>
        <motion.button 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => openWhatsApp()} 
          className="hidden md:inline-block px-7 py-2.5 bg-[#F7941D] text-[#FFFFFF] font-bold rounded-sm text-[11px] uppercase tracking-widest hover:bg-[#E58414] transition-colors shadow-lg shadow-[#F7941D]/20">
          Place Order
        </motion.button>
      </motion.nav>

      {/* Hero Section */}
      <header id="home" className="relative w-full h-[80vh] min-h-[600px] flex items-center pt-20">
        <div className="absolute inset-0 z-0">
          <img 
            src={heroImage} 
            alt="Delicious roasted meat" 
            className="w-full h-full object-cover opacity-80"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#07130c] via-[#07130c]/80 to-transparent"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#07130c] via-transparent to-transparent"></div>
        </div>

        <div className="relative z-10 px-8 md:px-20 max-w-3xl">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-xs uppercase tracking-[0.4em] text-[#A9CBA2] mb-4 block font-bold">
            Authentic Taste of Nigeria
          </motion.span>
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-5xl md:text-7xl leading-[1.1] mb-6 font-serif text-[#FFFFFF]">
            Stress-free meals <br/>
            <span className="text-[#A9CBA2] italic font-light">in Minutes.</span>
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="text-lg leading-relaxed opacity-90 mb-10 max-w-xl text-[#F2F2F2]">
            They are your perfect solution to the challenges of juggling the demands of a fast-paced lifestyle and eating good food. Made with organic ingredients from local farmers.
          </motion.p>
          <motion.button 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 0.8 }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('meals')?.scrollIntoView({ behavior: 'smooth' })} className="px-8 py-4 bg-[#F7941D] text-[#FFFFFF] font-bold text-xs uppercase tracking-widest hover:bg-[#E58414] transition-all shadow-xl shadow-[#F7941D]/40">
            Discover Our Menu
          </motion.button>
        </div>
      </header>

      {/* Our Meals (Cards) */}
      <section id="meals" className="py-24 px-8 md:px-20 max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-[10px] uppercase tracking-[0.3em] text-[#F7941D] font-bold">Our Popular Dishes</span>
          <h2 className="text-4xl font-serif text-[#A9CBA2] mt-4 italic font-bold">
            Quick, healthy and delicious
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
              key={idx} className="bg-[#0B5E3C]/30 border border-[#A9CBA2]/20 p-6 flex flex-col items-center text-center group hover:border-[#F7941D]/50 transition-colors shadow-sm">
              <div className="w-full aspect-[4/3] overflow-hidden mb-6 border border-[#0B5E3C]">
                <img src={item.img} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" referrerPolicy="no-referrer" loading="lazy" />
              </div>
              <h3 className="text-lg font-serif mb-3 text-[#FFFFFF] font-bold">{item.name}</h3>
              <p className="text-sm opacity-90 leading-relaxed mb-6 text-[#A9CBA2]">
                {item.desc}
              </p>
              <div className="mt-auto pt-4 border-t border-[#A9CBA2]/10 w-full flex justify-between items-center">
                <span className="font-bold text-[#F7941D] text-lg">{item.price}</span>
                <motion.button 
                  whileHover={{ scale: 1.05, color: "#F7941D" }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => openWhatsApp(item.name)} className="text-[10px] uppercase tracking-widest font-bold text-[#FFFFFF] transition-colors">
                  Add to Order
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Food Order Menu */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          id="order" className="max-w-4xl mx-auto bg-[#0B5E3C]/20 p-10 border border-[#A9CBA2]/20 relative shadow-2xl">
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#07130c] px-6 py-2 border border-[#A9CBA2]/20">
            <h3 className="text-2xl font-serif text-[#F7941D] italic font-bold">Food Order Menu</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-16 gap-y-8 mt-6">
            {MENU_ITEMS.map((item, i) => (
              <motion.div 
                whileHover={{ x: 5 }}
                key={i} className="flex flex-col cursor-pointer" onClick={() => openWhatsApp(item.name)}>
                <div className="flex justify-between items-baseline border-b border-[#A9CBA2]/20 pb-2 mb-2">
                  <span className="font-semibold text-base text-[#FFFFFF] hover:text-[#F7941D] transition-colors">{item.name}</span>
                  <span className="font-bold text-[#F7941D] ml-4 shrink-0">{item.price}</span>
                </div>
                <span className="text-xs text-[#A9CBA2] opacity-90 italic">{item.desc}</span>
              </motion.div>
            ))}
          </div>
          <div className="mt-12 text-center">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => openWhatsApp()} className="px-8 py-3 bg-[#F7941D] text-[#FFFFFF] text-xs uppercase tracking-widest font-bold hover:bg-[#E58414] shadow-lg shadow-[#F7941D]/20">
              Place Full Order
            </motion.button>
          </div>
        </motion.div>
      </section>

      {/* About & Location Section */}
      <section id="about" className="py-20 px-8 md:px-20 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center border-t border-[#A9CBA2]/10">
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="bg-[#0B5E3C]/20 p-12 border border-[#A9CBA2]/20 relative h-full flex flex-col justify-center shadow-sm">
          <h2 className="text-3xl font-serif text-[#F7941D] mb-6 italic font-bold">About Tita</h2>
          <p className="text-sm leading-relaxed opacity-90 text-[#F2F2F2] mb-6">
            We're on a mission to bring tasty flavours to your table in the most convenient way. Using time-honoured recipes and premium ingredients, we prepare each dish with care and precision, capturing the essence of Nigeria's culinary heritage.
          </p>
          <ul className="space-y-4 mb-8">
            <li className="flex items-start gap-3">
              <CheckCircle size={16} className="text-[#A9CBA2] shrink-0 mt-1" />
              <span className="text-sm opacity-90 text-[#F2F2F2] font-medium">100% Organic ingredients from local farmers.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle size={16} className="text-[#A9CBA2] shrink-0 mt-1" />
              <span className="text-sm opacity-90 text-[#F2F2F2] font-medium">Time-honored recipes passed down through generations.</span>
            </li>
            <li className="flex items-start gap-3">
              <CheckCircle size={16} className="text-[#A9CBA2] shrink-0 mt-1" />
              <span className="text-sm opacity-90 text-[#F2F2F2] font-medium">Prepared fresh, frozen perfectly for convenience.</span>
            </li>
          </ul>
          
          <div className="mt-auto px-6 py-4 bg-[#07130c] text-[#FFFFFF] inline-block w-max border border-[#A9CBA2]/20">
            <span className="text-[#A9CBA2] text-[10px] uppercase tracking-widest block mb-1 font-bold">Email Us At:</span>
            <span className="font-semibold text-sm hover:text-[#F7941D] transition-colors"><a href="mailto:titafoods@gmail.com">titafoods@gmail.com</a></span>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-2 gap-4 h-full min-h-[400px]">
          <motion.img whileHover={{ scale: 1.02 }} src={aboutImg1} alt="Restaurant prep" className="w-full h-full object-cover transition-transform" />
          <div className="grid grid-rows-2 gap-4 h-full">
            <motion.img whileHover={{ scale: 1.02 }} src={aboutImg2} alt="Ingredients" className="w-full h-full object-cover transition-transform" />
            <motion.div whileHover={{ scale: 1.02 }} className="bg-[#0B5E3C] flex items-center justify-center p-6 text-center shadow-inner transition-transform">
               <span className="text-[#A9CBA2] font-serif italic text-xl leading-tight font-bold">
                 "Authentic Flavourful Taste of Nigeria."
               </span>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="mt-12 bg-[#040a06] py-16 px-8 md:px-20 border-t border-[#A9CBA2]/10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          
          <div className="flex flex-col">
            <div className="flex items-center mb-6">
              <img src={logoImg} alt="Tita" className="h-16 w-auto object-contain drop-shadow-md brightness-200 contrast-125" />
            </div>
            <p className="text-xs opacity-90 leading-relaxed mb-6 max-w-xs text-[#F2F2F2]">
              Capturing the essence of Nigeria's culinary heritage. We bring you fresh, wholesome meals.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-[#A9CBA2] hover:text-[#F7941D] transition-colors"><Facebook size={18} /></a>
              <a href="#" className="text-[#A9CBA2] hover:text-[#F7941D] transition-colors"><Twitter size={18} /></a>
              <a href="#" className="text-[#A9CBA2] hover:text-[#F7941D] transition-colors"><Youtube size={18} /></a>
            </div>
          </div>

          <div className="flex flex-col">
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#F7941D] mb-6">Explore</h4>
            <div className="flex flex-col gap-3 text-xs text-[#F2F2F2] opacity-90">
              <a href="#home" className="hover:text-[#A9CBA2] transition-colors">Home</a>
              <a href="#about" className="hover:text-[#A9CBA2] transition-colors">About Us</a>
              <a href="#meals" className="hover:text-[#A9CBA2] transition-colors">Our Meals</a>
              <a href="#order" className="hover:text-[#A9CBA2] transition-colors">How to Order</a>
            </div>
          </div>

          <div className="flex flex-col">
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#F7941D] mb-6">Important</h4>
            <div className="flex flex-col gap-3 text-xs text-[#F2F2F2] opacity-90">
              <a href="#" className="hover:text-[#A9CBA2] transition-colors">For Catering Enquiries</a>
              <a href="#" className="hover:text-[#A9CBA2] transition-colors">Delivery Terms</a>
              <a href="#" className="hover:text-[#A9CBA2] transition-colors">Privacy Policy</a>
            </div>
          </div>

          <div className="flex flex-col">
            <h4 className="text-[11px] uppercase tracking-[0.2em] font-bold text-[#F7941D] mb-6">Contact</h4>
            <div className="flex flex-col gap-3 text-xs text-[#F2F2F2] opacity-90">
              <a href="mailto:titafoods@gmail.com" className="hover:text-[#A9CBA2] transition-colors">titafoods@gmail.com</a>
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
