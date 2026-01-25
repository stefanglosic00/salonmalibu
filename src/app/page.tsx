'use client';

import React, { useState, useRef } from 'react';
import Image from 'next/image';
import { MapPin, Phone, Clock, Scissors, Sun, Sparkles, Calendar, ArrowRight, Star, Heart, Menu, X, User } from 'lucide-react';

export default function MalibuSalonHome() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  
  // State to track which slide is active (0, 1, 2, or 3)
  const [activeSlide, setActiveSlide] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Function to update the active dot when scrolling on mobile
  const handleScroll = () => {
    if (scrollRef.current && window.innerWidth < 768) { // Only track on mobile
      const { scrollLeft, offsetWidth } = scrollRef.current;
      const index = Math.round(scrollLeft / offsetWidth);
      setActiveSlide(index);
    }
  };

  // Service Data
  const services = [
    {
      title: "Dublu Răsfăț",
      subtitle: "Exclusiv Malibu",
      desc: "Manichiură și Pedichiură realizate simultan de doi tehnicieni. 45 min = Look complet.",
      price: "180 Lei",
      label: "Pachet Clasic",
      icon: Clock,
      img: "/image4.jpg",
      tag: "Best Seller!",
      rotate: "-2deg"
    },
    {
      title: "Laminare Gene",
      subtitle: "Laminare",
      desc: "Tratament cu cheratină pentru gene lungi și curbate natural. Include vopsire.",
      price: "200 Lei",
      label: "1h 20min",
      icon: Star,
      img: "/image5.jpg",
      tag: "Privire WoW",
      rotate: "2deg"
    },
    {
      title: "Epilare Definitivă",
      subtitle: "Epilare",
      desc: "Scapă de părul nedorit. Pachet complet Full Body (Picioare, Brațe, Axilă, Inghinal).",
      price: "500 Lei",
      label: "Full Body",
      icon: Sparkles,
      img: "/image6.jpg",
      tag: "Piele Fină",
      rotate: "0deg"
    },
    {
      title: "Men's Grooming",
      subtitle: "Frizerie",
      desc: "Experiență completă cu Cristi: Tuns clasic, spălat și aranjat barbă.",
      price: "80 Lei",
      label: "Tuns Clasic",
      icon: User,
      img: "/image7.jpg",
      tag: "Pentru El",
      rotate: "0deg"
    }
  ];

  return (
    <div className="min-h-screen">
      
      {/* --- NAVIGATION --- */}
      <nav className="fixed top-10 z-50 w-full bg-malibu-cream/95 backdrop-blur-sm border-b border-malibu-biscuit py-4 px-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          {/* Logo */}
          <div className="flex flex-col cursor-pointer">
            <h1 className="font-serif text-2xl font-bold tracking-tight text-malibu-charcoal">
              MALIBU<span className="text-malibu-blush">.</span>
            </h1>
            <span className="text-[10px] uppercase tracking-[0.2em] text-gray-500">Salon Lujerului</span>
          </div>
          
          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 text-sm font-bold tracking-wide text-gray-600">
            <a href="#" className="hover:text-malibu-blush transition-colors duration-300">Acasă</a>
            <a href="#about" className="hover:text-malibu-blush transition-colors duration-300">Despre Noi</a>
            <a href="#journal" className="hover:text-malibu-blush transition-colors duration-300">Servicii & Prețuri</a>
            <a href="#offers" className="hover:text-malibu-blush transition-colors duration-300">Oferte</a>
            <a href="#contact" className="hover:text-malibu-blush transition-colors duration-300">Contact</a>
          </div>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4">
            <a href="#contact" className="hidden md:block bg-malibu-charcoal text-white px-6 py-2 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-malibu-blush transition-colors duration-300">
              Programează-te
            </a>
            <button className="md:hidden text-malibu-charcoal" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-malibu-cream border-b border-malibu-biscuit p-6 flex flex-col gap-4 text-center shadow-lg">
             <a href="#" onClick={() => setMobileMenuOpen(false)} className="text-lg font-serif">Acasă</a>
             <a href="#about" onClick={() => setMobileMenuOpen(false)} className="text-lg font-serif">Despre Noi</a>
             <a href="#journal" onClick={() => setMobileMenuOpen(false)} className="text-lg font-serif">Servicii & Prețuri</a>
             <a href="#offers" onClick={() => setMobileMenuOpen(false)} className="text-lg font-serif">Oferte</a>
             <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="text-malibu-blush font-bold">Contact</a>
          </div>
        )}
      </nav>

      {/* --- 1. HERO SECTION --- */}
      <header className="relative overflow-hidden pt-32 pb-24 px-6 md:pt-40">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
          
          {/* Left: Text Narrative */}
          <div className="relative z-10 space-y-6">
            <h1 className="font-serif text-5xl md:text-6xl leading-[1.1] text-malibu-charcoal">
              Răsfăț complet <br/>
              <span className="italic text-malibu-blush">& look impecabil</span>
            </h1>
            
            <p className="text-lg text-gray-600 font-light leading-relaxed max-w-md">
              Salonul tău de încredere de la Lujerului. <br className="hidden md:block" />
              Coafor, frizerie, manichiură simultană, cosmetică și epilare definitivă — toate într-un singur loc.
            </p>

            {/* --- MOBILE IMAGE COLLAGE (REDESIGNED) --- */}
            <div className="md:hidden flex flex-col gap-6 py-8">
              {/* Row 1: Two Columns */}
              <div className="grid grid-cols-2 gap-4">
                {/* Image 1 - Tilted Left */}
                <div className="bg-white p-3 pb-8 shadow-paper transform -rotate-1 rounded-sm relative">
                  <div className="w-full h-32 bg-gray-200 overflow-hidden relative">
                    <Image src="/image1.jpg" alt="Coafură Balayage" fill className="object-cover" />
                  </div>
                  <p className="absolute bottom-2 left-0 w-full text-center font-handwriting text-lg text-gray-500">Master LamiMaker</p>
                </div>
                {/* Image 2 - Tilted Right with Icon */}
                <div className="bg-white p-3 pb-8 shadow-paper transform rotate-1 rounded-sm relative">
                  <div className="w-full h-32 bg-gray-200 overflow-hidden relative">
                    <Image src="/image2.jpg" alt="Unghii Semi" fill className="object-cover" />
                  </div>
                  {/* Little heart icon */}
                  <div className="absolute -top-2 -left-2 w-7 h-7 rounded-full bg-malibu-blush flex items-center justify-center text-white z-10 shadow-sm">
                     <Heart size={12} fill="white" />
                  </div>
                  <p className="absolute bottom-2 left-0 w-full text-center font-handwriting text-lg text-gray-500">Dublu Răsfăț</p>
                </div>
              </div>

              <div className="w-full px-2">
                {/* Mobile Image 3 */}
                <div className="bg-white p-3 pb-8 shadow-paper rounded-sm relative transform rotate-0">
                   <div className="w-full h-48 bg-gray-200 overflow-hidden relative">
                     <Image src="/image3.jpg" alt="Epilare Laser" fill className="object-cover object-center" />
                  </div>
                  <p className="absolute bottom-2 left-0 w-full text-center font-handwriting text-lg text-gray-500">Epilare definitivă</p>
                </div>
              </div>
            </div>
            {/* --------------------------------------- */}

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <a href="#contact" className="bg-malibu-blush text-white px-8 py-4 rounded-lg text-sm font-bold uppercase tracking-widest hover:bg-malibu-blushDark transition shadow-lg shadow-malibu-blush/20 text-center">
                Vreau o programare
              </a>
              <a href="#journal" className="flex items-center justify-center gap-2 text-malibu-charcoal px-8 py-4 rounded-lg border border-malibu-charcoal/10 hover:border-malibu-charcoal transition text-sm font-bold uppercase tracking-widest">
                Vezi Ofertele <ArrowRight size={16} />
              </a>
            </div>

            {/* Handwritten Note Element */}
            <div className="hidden md:block absolute -right-10 top-3/4 transform rotate-6">
              <p className="font-handwriting text-2xl text-malibu-blush">Încearcă pachetul Duo! ✨</p>
            </div>
          </div>

          {/* Right: Scrapbook Collage (Desktop Only - Unchanged) */}
          <div className="relative h-[500px] w-full hidden md:block">
            {/* Background Blob */}
            <div className="absolute top-10 right-10 w-[400px] h-[400px] bg-malibu-biscuit rounded-full blur-3xl opacity-50"></div>

            {/* Photo 1: Hair (Rotated Left) */}
            <div className="absolute top-0 right-20 w-64 h-80 bg-white p-3 pb-12 shadow-paper transform -rotate-6 photo-card z-10">
              <div className="w-full h-full bg-gray-200 overflow-hidden relative">
                 <Image src="/image1.jpg" alt="Coafură Balayage" fill className="object-cover" />
              </div>
              <p className="absolute bottom-4 left-0 w-full text-center font-handwriting text-xl text-gray-500">Master LamiMaker</p>
            </div>

            {/* Photo 2: Nails (Rotated Right) */}
            <div className="absolute top-32 right-60 w-56 h-64 bg-white p-3 pb-12 shadow-paper transform rotate-6 photo-card z-20">
              <div className="w-full h-full bg-gray-200 overflow-hidden relative">
                 <Image src="/image2.jpg" alt="Unghii Semi" fill className="object-cover" />
              </div>
              <div className="absolute -top-3 -left-3 w-8 h-8 rounded-full bg-malibu-blush flex items-center justify-center text-white">
                <Heart size={14} fill="white" />
              </div>
              <p className="absolute bottom-3 left-4 font-handwriting text-lg text-gray-500">Dublu Răsfăț</p>
            </div>

            {/* Photo 3: Laser (Bottom) - UPDATED TO MATCH */}
            <div className="absolute bottom-10 right-10 w-56 h-64 bg-white p-3 pb-12 shadow-paper transform -rotate-3 photo-card z-30">
               <div className="w-full h-full bg-gray-200 overflow-hidden relative">
                 <Image src="/image3.jpg" alt="Solar" fill className="object-cover" />
              </div>
              <p className="absolute bottom-4 left-0 w-full text-center font-handwriting text-xl text-gray-500">Epilare definitivă</p>
            </div>
          </div>
        </div>
      </header>

      {/* --- 2. MINI ABOUT: "ACASĂ LA MALIBU" --- */}
      <section id="about" className="py-20 bg-malibu-biscuit/30 relative">
        <div className="max-w-4xl mx-auto text-center px-6">
          <span className="font-handwriting text-3xl text-malibu-blush block mb-2">Bine ai venit!</span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold mb-6 text-malibu-charcoal">
            Profesioniști dedicați, chiar lângă tine.
          </h2>
          <p className="text-lg text-gray-600 mb-12 leading-relaxed">
            Echipa noastră, condusă de specialiști precum <strong>Cornelia (Master LamiMaker)</strong> și <strong>Cristi (Top Stylist)</strong>, te așteaptă cu servicii premium. De la <em>laminarea genelor</em> la <em>tunsori clasice</em> și <em>epilare definitivă</em>, folosim produse de top într-un spațiu modern pe Iuliu Maniu.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-malibu-charcoal shadow-sm">
                <Clock size={28} strokeWidth={1.5} />
              </div>
              <h3 className="font-bold text-sm uppercase tracking-wider">Dublu răsfăț</h3>
              <p className="text-sm text-gray-500">Mani & Pedi simultan. Câștigi timp, arăți perfect.</p>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-malibu-charcoal shadow-sm">
                <Sparkles size={28} strokeWidth={1.5} />
              </div>
              <h3 className="font-bold text-sm uppercase tracking-wider">Epilare laser</h3>
              <p className="text-sm text-gray-500">Tehnologie diode laser pentru o piele fină.</p>
            </div>
            <div className="flex flex-col items-center gap-3">
              <div className="w-16 h-16 rounded-full bg-white flex items-center justify-center text-malibu-charcoal shadow-sm">
                <MapPin size={28} strokeWidth={1.5} />
              </div>
              <h3 className="font-bold text-sm uppercase tracking-wider">Metrou Lujerului</h3>
              <p className="text-sm text-gray-500">Bd. Iuliu Maniu 74-76. Acces rapid.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- 3. JOURNAL SECTION (Slider on Mobile / Grid on Desktop) --- */}
      <section id="journal" className="py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto mb-12 flex items-end justify-between">
          <div>
            <span className="text-malibu-blush text-xs font-bold uppercase tracking-widest">Meniul nostru</span>
            <h2 className="font-serif text-4xl mt-2 text-malibu-charcoal">Servicii & Răsfăț</h2>
          </div>
          <div className="hidden md:block font-handwriting text-2xl text-gray-400 transform rotate-2">
            Tu ce alegi azi?
          </div>
        </div>

        {/* Container Logic: Mobile=Slider, Desktop=Grid */}
        <div 
          ref={scrollRef}
          onScroll={handleScroll}
          className="
            flex overflow-x-auto gap-0 snap-x snap-mandatory scrollbar-hide -mx-6 px-0 
            md:grid md:grid-cols-4 md:gap-6 md:overflow-visible md:snap-none md:mx-0 md:px-0
          "
        >
          {services.map((service, index) => (
            
            // Card Wrapper
            <div key={index} className="
              w-full flex-shrink-0 snap-center px-4 
              md:w-auto md:p-0
            ">
              <div className="bg-white rounded-lg overflow-hidden shadow-paper group cursor-pointer border border-transparent hover:border-malibu-blush/30 transition-all h-full">
                
                {/* Image Area */}
                <div className="h-64 bg-gray-200 relative overflow-hidden">
                   <Image src={service.img} alt={service.title} fill className="object-cover group-hover:scale-105 transition duration-700" />
                   {service.tag && (
                     <div className={`absolute top-4 left-4 bg-white/90 px-3 py-1 font-handwriting text-lg rotate-[${service.rotate}] text-malibu-charcoal`}>
                       {service.tag}
                     </div>
                   )}
                </div>

                {/* Content Area */}
                <div className="p-8">
                  <div className="flex items-center gap-2 mb-3 text-malibu-blush">
                    <service.icon size={18} />
                    <span className="text-xs font-bold uppercase tracking-widest">{service.subtitle}</span>
                  </div>
                  <h3 className="font-serif text-2xl mb-3 group-hover:text-malibu-blush transition-colors text-malibu-charcoal">{service.title}</h3>
                  <p className="text-gray-500 text-sm mb-6">{service.desc}</p>
                  <div className="flex justify-between items-center border-t border-malibu-charcoal/10 pt-4">
                     <span className="text-xs font-bold uppercase text-malibu-charcoal">{service.label}</span>
                     <span className="font-serif font-bold text-lg text-malibu-blush">{service.price}</span>
                  </div>
                </div>
              </div>
            </div>

          ))}
        </div>

        {/* --- DOTS INDICATOR (Only visible on Mobile) --- */}
        <div className="flex justify-center gap-2 mt-4 md:hidden">
          {services.map((_, i) => (
            <div 
              key={i} 
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${i === activeSlide ? 'bg-malibu-blush scale-125' : 'bg-gray-300'}`}
            ></div>
          ))}
        </div>

      </section>

      {/* --- 5. OFFERS --- */}
      <section id="offers" className="py-20 px-6">
        <div className="max-w-4xl mx-auto bg-malibu-biscuit rounded-sm p-8 md:p-12 shadow-lg transform rotate-1 relative transition hover:rotate-0 duration-300">
           <div className="absolute -top-4 left-1/2 -translate-x-1/2 w-32 h-8 bg-[#ffffff]/40 backdrop-blur-sm transform -rotate-2"></div>
           
           <div className="flex items-center justify-between mb-8 border-b border-malibu-charcoal/10 pb-4">
              <h2 className="font-serif text-2xl md:text-3xl text-malibu-charcoal">Pachete speciale</h2>
           </div>

           <div className="grid md:grid-cols-2 gap-8">
              <div className="border-r border-malibu-charcoal/10 pr-0 md:pr-8">
                 <span className="text-malibu-blush font-handwriting text-xl">Best Value</span>
                 <h3 className="font-bold text-xl mt-1 mb-2 text-malibu-charcoal">Pachet Lami Duo</h3>
                 <p className="text-sm text-gray-600 mb-4">Laminare gene + Laminare sprâncene + Vopsit + Tratament</p>
                 <div className="text-2xl font-serif font-bold text-malibu-charcoal">380 Lei</div>
              </div>
              <div className="pl-0 md:pl-4">
                 <span className="text-malibu-blush font-handwriting text-xl">Frizerie</span>
                 <h3 className="font-bold text-xl mt-1 mb-2 text-malibu-charcoal">Pachet tuns + barbă</h3>
                 <p className="text-sm text-gray-600 mb-4">Include spălat și styling complet pentru un look fresh</p>
                 <div className="text-2xl font-serif font-bold text-malibu-charcoal">120 Lei</div>
              </div>
           </div>
        </div>
      </section>

      {/* --- 6. TESTIMONIALS --- */}
      <section className="py-20 bg-malibu-cream px-6">
        <div className="max-w-6xl mx-auto text-center">
           <h2 className="font-serif text-3xl mb-12 text-malibu-charcoal">Ce spun clienții noștri</h2>
           
           <div className="grid md:grid-cols-3 gap-8 mb-16 text-left">
              <div className="bg-white p-8 rounded-lg shadow-paper relative">
                 <div className="flex gap-1 text-yellow-400 mb-2"><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/></div>
                 <p className="text-gray-600 italic relative z-10 mb-4">"O recomand pe Eliza. Mereu am fost mulțumită! 🥰"</p>
                 <div className="font-bold text-sm uppercase tracking-widest text-malibu-charcoal">— Ana M.</div>
              </div>
              <div className="bg-white p-8 rounded-lg shadow-paper relative">
                 <div className="flex gap-1 text-yellow-400 mb-2"><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/></div>
                 <p className="text-gray-600 italic relative z-10 mb-4">"Cristi este foarte atent la detalii, se vede că face totul cu pasiune."</p>
                 <div className="font-bold text-sm uppercase tracking-widest text-malibu-charcoal">— Luminita L.</div>
              </div>
              <div className="bg-white p-8 rounded-lg shadow-paper relative">
                 <div className="flex gap-1 text-yellow-400 mb-2"><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/><Star size={14} fill="currentColor"/></div>
                 <p className="text-gray-600 italic relative z-10 mb-4">"Super fată. Recomand serviciile de manichiură!"</p>
                 <div className="font-bold text-sm uppercase tracking-widest text-malibu-charcoal">— Beatrice Carmen</div>
              </div>
           </div>
        </div>
      </section>

      {/* --- 7. FOOTER --- */}
      <footer id="contact" className="bg-malibu-charcoal text-malibu-cream pt-24 pb-8 px-6">
         <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 mb-24">
            
            <div>
               <h2 className="font-serif text-4xl mb-6">Hai să ne vedem</h2>
               <p className="text-gray-400 mb-8 max-w-sm">Completează formularul pentru o programare rapidă.</p>
               
               <form className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                     <input type="text" placeholder="Nume" className="w-full bg-[#4a4a4a] border-none rounded-md p-4 text-white placeholder-gray-500 focus:ring-1 focus:ring-malibu-blush outline-none" />
                     <input type="tel" placeholder="Telefon" className="w-full bg-[#4a4a4a] border-none rounded-md p-4 text-white placeholder-gray-500 focus:ring-1 focus:ring-malibu-blush outline-none" />
                  </div>
                  <select className="w-full bg-[#4a4a4a] border-none rounded-md p-4 text-gray-300 focus:ring-1 focus:ring-malibu-blush outline-none">
                     <option value="">Ce serviciu dorești?</option>
                     <option value="dublu">Dublu Răsfăț (Mani+Pedi)</option>
                     <option value="laser">Epilare Laser</option>
                     <option value="laminare">Laminare Gene/Sprâncene</option>
                     <option value="frizerie">Frizerie</option>
                     <option value="cosmetica">Cosmetică</option>
                  </select>
                  <textarea rows={3} placeholder="Detalii (data/ora preferată)" className="w-full bg-[#4a4a4a] border-none rounded-md p-4 text-white placeholder-gray-500 focus:ring-1 focus:ring-malibu-blush outline-none"></textarea>
                  
                  <button className="w-full bg-malibu-blush hover:bg-malibu-blushDark text-white font-bold py-4 rounded-md uppercase tracking-widest transition">
                     Trimite Cererea
                  </button>
               </form>
            </div>

            <div className="flex flex-col justify-center space-y-8 pl-0 md:pl-12 border-l-0 md:border-l border-gray-700">
               <div className="flex items-start gap-4">
                  <MapPin className="text-malibu-blush mt-1" />
                  <div>
                     <h4 className="font-bold uppercase tracking-widest text-sm mb-1">Adresă</h4>
                     <p className="text-gray-400">Bulevardul Iuliu Maniu nr 74-76<br/>București, Sector 6 (Metrou Lujerului)</p>
                     <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2707.9630416378855!2d26.02814377604615!3d44.43469037107578!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b201dbe642f0b5%3A0x7b20460b2c7ab4b2!2sMalibu%20Salon!5e1!3m2!1sro!2sro!4v1769295576785!5m2!1sro!2sro"
                        width="100%"
                        height="300"
                        style={{border: 0}}
                        allowFullScreen
                        loading="lazy"
                        className="rounded-md mt-2 md:w-[600px]"
                        referrerPolicy="no-referrer-when-downgrade"
                      ></iframe>
                  </div>
               </div>

               <div className="flex items-start gap-4">
                  <Calendar className="text-malibu-blush mt-1" />
                  <div>
                     <h4 className="font-bold uppercase tracking-widest text-sm mb-1">Program</h4>
                     <p className="text-gray-400 text-sm">Luni - Vineri: 09:00 - 21:00</p>
                     <p className="text-gray-400 text-sm">Sâmbătă: 09:00 - 17:00</p>
                     <p className="text-gray-500 text-sm">Duminică: Închis</p>
                  </div>
               </div>
            </div>
         </div>

         <div className="border-t border-gray-700 pt-8 flex flex-col items-center text-xs text-white uppercase tracking-widest gap-2">
            <p>© 2026 Malibu Salon</p>
            <a href="https://sky.ro" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
               <span>CRAFTED IN THE CLOUDS BY</span>
               <Image src="/skyro.png" alt="skyro" width={100} height={30} className="h-6 w-auto" />
            </a>
         </div>
      </footer>
    </div>
  );
}