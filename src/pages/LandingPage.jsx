import { useState, useEffect, useRef } from 'react';
import { 
  Building2, ArrowRight, Target, Lightbulb, 
  Code2, ShieldCheck, Globe2, Cpu, 
  Mail, MapPin, CheckCircle2, Network,
  Briefcase, ArrowUpRight, Zap, Lock
} from 'lucide-react';

/* -------------------------------------------------------------------------- */
/* MAIN APP COMPONENT                                                         */
/* -------------------------------------------------------------------------- */

export default function OrvexaJVLandingPage() {
  // Inject fonts & custom animation styles dynamically
  useEffect(() => {
    const link = document.createElement('link');
    link.href = 'https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=Playfair+Display:ital,wght@0,600;1,600&display=swap';
    link.rel = 'stylesheet';
    document.head.appendChild(link);

    const style = document.createElement('style');
    style.innerHTML = `
      html {
        scroll-behavior: smooth;
      }
      @keyframes fadeInUp {
        from { opacity: 0; transform: translateY(30px); }
        to { opacity: 1; transform: translateY(0); }
      }
      .reveal {
        opacity: 0;
        transform: translateY(30px);
        transition: all 0.8s cubic-bezier(0.5, 0, 0, 1);
      }
      .reveal.active {
        opacity: 1;
        transform: translateY(0);
      }
      .stagger-1 { transition-delay: 100ms; }
      .stagger-2 { transition-delay: 200ms; }
      .stagger-3 { transition-delay: 300ms; }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(link);
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div className="bg-white min-h-screen text-slate-900 selection:bg-[#1E3A8A] selection:text-white font-sans" style={{ fontFamily: "'Inter', sans-serif" }}>
      <Nav />
      <Hero />
      <FoundingPartners />
      <VisionMission />
      <Products />
      <Contact />
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* UTILS: Animation Wrapper                                                   */
/* -------------------------------------------------------------------------- */

function Reveal({ children, className = "", delay = "" }) {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('active');
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={`reveal ${delay} ${className}`}>
      {children}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* SUB-COMPONENTS                                                             */
/* -------------------------------------------------------------------------- */

function Nav() {
  const scrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-md border-b border-slate-200 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo Section */}
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <div className="w-10 h-10 bg-[#1E3A8A] rounded text-white flex items-center justify-center font-bold text-xl shadow-md">
            O
          </div>
          <div className="flex flex-col leading-tight">
            <span className="text-[#1E3A8A] font-bold text-lg tracking-tight">Orvexa Softech</span>
            <span className="text-slate-500 text-[10px] uppercase tracking-widest font-medium">Private Limited</span>
          </div>
        </div>
        
        {/* Navigation */}
        <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
          <a href="#about" onClick={(e) => scrollToSection(e, 'about')} className="hover:text-[#1E3A8A] transition-colors">Who We Are</a>
          <a href="#vision" onClick={(e) => scrollToSection(e, 'vision')} className="hover:text-[#1E3A8A] transition-colors">Our Vision</a>
          <a href="#products" onClick={(e) => scrollToSection(e, 'products')} className="hover:text-[#1E3A8A] transition-colors">Products</a>
          <a 
            href="#contact" 
            onClick={(e) => scrollToSection(e, 'contact')}
            className="px-6 py-2.5 bg-[#F97316] text-white rounded-lg hover:bg-orange-600 transition-colors font-semibold shadow-sm"
          >
            Partner With Us
          </a>
        </div>
      </div>
    </nav>
  );
}

function Hero() {
  const scrollToSection = (e, id) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth"
      });
    }
  };

  return (
    <section className="relative pt-32 pb-24 lg:pt-48 lg:pb-32 overflow-hidden bg-white">
      {/* Minimal Abstract Background using inline styles for pattern */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-40" 
        style={{
          backgroundImage: `linear-gradient(to right, rgba(30, 58, 138, 0.05) 1px, transparent 1px), linear-gradient(to bottom, rgba(30, 58, 138, 0.05) 1px, transparent 1px)`,
          backgroundSize: '40px 40px'
        }} 
      />
      
      {/* Animated Blobs */}
      <div className="absolute top-0 right-0 w-[40vw] h-[40vw] bg-blue-50 rounded-full blur-3xl opacity-60 -translate-y-1/2 translate-x-1/4 pointer-events-none animate-pulse duration-[5000ms]" />
      <div className="absolute bottom-0 left-0 w-[30vw] h-[30vw] bg-orange-50 rounded-full blur-3xl opacity-40 translate-y-1/4 -translate-x-1/4 pointer-events-none animate-pulse duration-[7000ms]" />

      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
        {/* Strategic Intent Badge */}
        <Reveal>
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-slate-100 text-[#1E3A8A] text-xs font-semibold uppercase tracking-wider mb-8 border border-slate-200 shadow-sm hover:scale-105 transition-transform">
            <Network size={14} className="text-[#F97316]" /> 
            A Strategic Tech-Legal Joint Venture
          </div>
        </Reveal>
        
        {/* Main Headline */}
        <Reveal delay="stagger-1">
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-[#1E3A8A] mb-8 tracking-tight leading-[1.1]">
            Building the Future of <br />
            <span className="italic text-slate-800 relative inline-block" style={{ fontFamily: "'Playfair Display', serif" }}>
              Secure Digital Products
              <span className="absolute bottom-2 left-0 w-full h-3 bg-orange-100/50 -z-10 skew-x-12"></span>
            </span>
          </h1>
        </Reveal>
        
        {/* Sub-text */}
        <Reveal delay="stagger-2">
          <p className="text-lg md:text-xl text-slate-600 max-w-3xl mx-auto leading-relaxed mb-10 font-light">
            A joint vision by <span className="font-medium text-slate-900">Blazing Render Creation Hub</span> and <span className="font-medium text-slate-900">LVC LegalVala Consultancy</span> to create enterprise software that is powerful, scalable, and compliant by design.
          </p>
          <p className="text-slate-500 max-w-2xl mx-auto mb-10 text-base">
            We combine deep engineering expertise with strong legal governance to build modern SaaS platforms, AI-driven tools, and secure cloud solutions — all aligned with Indian regulatory frameworks.
          </p>
        </Reveal>

        {/* CTAs */}
        <Reveal delay="stagger-3">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a href="#products" onClick={(e) => scrollToSection(e, 'products')} className="w-full sm:w-auto px-8 py-4 bg-[#1E3A8A] text-white rounded-lg font-semibold hover:bg-blue-900 hover:shadow-xl hover:-translate-y-1 transition-all shadow-lg shadow-blue-900/10 flex items-center justify-center gap-2">
              Explore Solutions <ArrowRight size={18} />
            </a>
            <a href="#about" onClick={(e) => scrollToSection(e, 'about')} className="w-full sm:w-auto px-8 py-4 bg-white border border-slate-300 text-slate-700 rounded-lg font-medium hover:bg-slate-50 hover:border-slate-400 transition-all">
              Learn About the JV
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function FoundingPartners() {
  return (
    <section id="about" className="py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#1E3A8A] mb-4">The Alliance</h2>
            <p className="text-slate-600 max-w-2xl mx-auto text-lg">
              Tech + Legal + AI Product Building + Compliance First.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-2 gap-8 items-center max-w-5xl mx-auto relative">
          
          {/* Connector (Visual only) */}
          <div className="hidden md:flex absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-white rounded-full border border-slate-200 items-center justify-center z-10 shadow-sm text-slate-400 italic text-xl animate-[pulse_3s_infinite]" style={{ fontFamily: "'Playfair Display', serif" }}>
            &
          </div>

          {/* Partner 1 */}
          <Reveal delay="stagger-1">
            <a 
              href="https://www.thebrchub.tech" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block h-full bg-white border border-slate-200 p-8 rounded-xl relative overflow-hidden group shadow-sm hover:-translate-y-2 hover:shadow-xl hover:border-blue-200 transition-all duration-300 cursor-pointer"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-50 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110 duration-500"></div>
              
              {/* External Link Icon */}
              <div className="absolute top-6 right-6 text-slate-300 group-hover:text-blue-600 transition-colors opacity-0 group-hover:opacity-100 z-20">
                <ArrowUpRight size={20} />
              </div>

              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className="w-14 h-14 bg-[#1E3A8A]/10 rounded-xl flex items-center justify-center text-[#1E3A8A] group-hover:scale-110 transition-transform">
                  <Code2 size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 leading-tight">Blazing Render Creation Hub</h3>
                  <span className="text-xs font-semibold text-orange-600 uppercase tracking-wider mt-1 block">Technology Partner</span>
                </div>
              </div>
              <p className="text-slate-600 leading-relaxed text-sm relative z-10">
                Experts in product engineering, UI/UX, AI development, cloud scalability, and full-stack systems. The powerhouse behind our digital innovation.
              </p>
            </a>
          </Reveal>

          {/* Partner 2 */}
          <Reveal delay="stagger-2">
            <a 
              href="https://www.legalvala.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="block h-full bg-white border border-slate-200 p-8 rounded-xl relative overflow-hidden group shadow-sm hover:-translate-y-2 hover:shadow-xl hover:border-emerald-200 transition-all duration-300 cursor-pointer"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-bl-full -mr-4 -mt-4 transition-transform group-hover:scale-110 duration-500"></div>
              
               {/* External Link Icon */}
              <div className="absolute top-6 right-6 text-slate-300 group-hover:text-emerald-600 transition-colors opacity-0 group-hover:opacity-100 z-20">
                <ArrowUpRight size={20} />
              </div>

              <div className="flex items-center gap-4 mb-6 relative z-10">
                <div className="w-14 h-14 bg-emerald-100 rounded-xl flex items-center justify-center text-emerald-700 group-hover:scale-110 transition-transform">
                  <ShieldCheck size={28} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900 leading-tight">LVC LegalVala Consultancy</h3>
                  <span className="text-xs font-semibold text-emerald-600 uppercase tracking-wider mt-1 block">Legal Partner</span>
                </div>
              </div>
              <p className="text-slate-600 leading-relaxed text-sm relative z-10">
                Specialists in legal compliance, data protection, policy frameworks, and regulatory governance. Ensuring every product is enterprise-safe and audit-ready.
              </p>
            </a>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function VisionMission() {
  return (
    <section id="vision" className="py-24 bg-white border-y border-slate-100">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Content */}
          <div>
            <Reveal>
              <div className="inline-block px-3 py-1 bg-orange-50 text-[#F97316] text-xs font-bold uppercase rounded mb-4">
                Strategic Intent
              </div>
              <h2 className="text-4xl font-bold text-[#1E3A8A] mb-6">Why This Joint Venture Exists</h2>
            </Reveal>
            
            <Reveal delay="stagger-1">
              <div className="space-y-8 mt-8">
                <div className="flex gap-4 items-start group">
                  <div className="mt-1 w-10 h-10 rounded-full bg-[#1E3A8A] flex items-center justify-center shrink-0 text-white shadow-lg group-hover:scale-110 transition-transform">
                    <Target size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg">Our Vision</h4>
                    <p className="text-slate-600 mt-2 leading-relaxed">To establish India’s strongest ecosystem for compliant, AI-driven digital products.</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start group">
                  <div className="mt-1 w-10 h-10 rounded-full bg-[#F97316] flex items-center justify-center shrink-0 text-white shadow-lg group-hover:scale-110 transition-transform">
                    <Lightbulb size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg">Our Mission</h4>
                    <p className="text-slate-600 mt-2 leading-relaxed">To empower enterprises with tools that are technically robust, secure, and legally aligned — eliminating compliance risks before they arise.</p>
                  </div>
                </div>

                <div className="flex gap-4 items-start group">
                   <div className="mt-1 w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center shrink-0 text-white shadow-lg group-hover:scale-110 transition-transform">
                    <Lock size={18} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg">Core Strategy</h4>
                    <ul className="text-slate-600 mt-2 space-y-1 list-disc list-inside text-sm">
                      <li>Build innovative software without violating legal boundaries</li>
                      <li>Bring legal compliance directly into code</li>
                      <li>Create enterprise-ready AI products for Indian businesses</li>
                    </ul>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Abstract Visual / Stats */}
          <Reveal delay="stagger-2">
            <div className="bg-[#F8FAFC] rounded-2xl p-8 border border-slate-200 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-64 h-64 bg-blue-100 rounded-full blur-[80px] opacity-50 -translate-y-1/2 translate-x-1/2"></div>
               <div className="grid grid-cols-2 gap-6 relative z-10">
                 {[
                   { val: "2+", label: "Strong Entities" },
                   { val: "100%", label: "Compliance First" },
                   { val: "Global", label: "Client Reach" },
                   { val: "Secure", label: "Infrastructure" }
                 ].map((stat, i) => (
                   <div key={i} className="p-6 bg-white rounded-xl shadow-sm border border-slate-100 text-center hover:shadow-md transition-shadow">
                     <div className="text-3xl font-bold text-[#1E3A8A] mb-2">{stat.val}</div>
                     <div className="text-xs text-slate-500 uppercase tracking-wider font-semibold">{stat.label}</div>
                   </div>
                 ))}
               </div>
            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
}

function Products() {
  const products = [
    {
      title: "Orvexa HR Suite",
      tags: ["Flagship Product"],
      desc: "An AI-powered HRMS platform designed for Indian enterprises with built-in compliance, automated workflows, and secure cloud management.",
      icon: Briefcase,
      color: "blue",
      link: "https://orvexa.brchub.me/"
    },
    {
      title: "LegalStack AI",
      tags: ["In Development", "Launching Soon"],
      desc: "A contract-analysis and document-generation tool for legal teams. Automated, intelligent, and aligned with Indian legal frameworks.",
      icon: Zap,
      color: "orange"
    },
    {
      title: "SecureCloud Infra",
      tags: ["Enterprise Solution", "Launching Soon"],
      desc: "A private cloud infrastructure solution for organizations requiring data sovereignty within India. Role-based access and encrypted pipelines.",
      icon: Globe2,
      color: "slate"
    }
  ];

  return (
    <section id="products" className="py-24 bg-[#F8FAFC]">
      <div className="max-w-7xl mx-auto px-6">
        <Reveal>
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-[#1E3A8A] mb-4">What We Build</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Our portfolio of digitally sovereign, compliant-ready products.
            </p>
          </div>
        </Reveal>

        <div className="grid md:grid-cols-3 gap-8">
          {products.map((p, i) => (
            <Reveal key={i} delay={`stagger-${i+1}`} className="h-full">
              {/* Conditional Wrapper: <a> if link exists, <div> otherwise */}
              {p.link ? (
                <a 
                  href={p.link} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="bg-white border border-slate-200 p-8 rounded-xl flex flex-col h-full group shadow-sm hover:-translate-y-2 hover:shadow-xl hover:border-slate-300 transition-all duration-300 relative overflow-hidden cursor-pointer"
                >
                  <CardContent p={p} />
                </a>
              ) : (
                <div className="bg-white border border-slate-200 p-8 rounded-xl flex flex-col h-full group shadow-sm hover:-translate-y-2 hover:shadow-xl hover:border-slate-300 transition-all duration-300 relative overflow-hidden">
                  <CardContent p={p} />
                </div>
              )}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

// Helper component to keep card structure consistent
function CardContent({ p }) {
  return (
    <>
      {/* Top accent line */}
      <div className={`absolute top-0 left-0 w-full h-1 ${p.color === 'blue' ? 'bg-[#1E3A8A]' : p.color === 'orange' ? 'bg-[#F97316]' : 'bg-slate-600'}`}></div>
      
      <div className="flex justify-between items-start mb-6">
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center transition-transform group-hover:scale-110 ${
          p.color === 'blue' ? 'bg-blue-50 text-[#1E3A8A]' : 
          p.color === 'orange' ? 'bg-orange-50 text-[#F97316]' : 
          'bg-slate-100 text-slate-700'
        }`}>
          <p.icon size={24} />
        </div>
        
        {/* Tags Container */}
        <div className="flex flex-col items-end gap-2">
          {p.tags.map((tag, idx) => (
            <span key={idx} className={`text-[10px] font-bold uppercase px-2 py-1 rounded ${
              tag.includes('Flagship') || tag.includes('Soon') ? 'bg-orange-100 text-orange-700' : 'bg-slate-100 text-slate-600'
            }`}>
              {tag}
            </span>
          ))}
        </div>
      </div>
      
      <h3 className="text-xl font-bold text-slate-900 mb-3">{p.title}</h3>
      <p className="text-slate-600 text-sm leading-relaxed mb-8 flex-1">
        {p.desc}
      </p>
      
      <button className={`flex items-center gap-2 font-semibold text-sm group-hover:gap-3 transition-all ${
          p.color === 'blue' ? 'text-[#1E3A8A]' : 
          p.color === 'orange' ? 'text-[#F97316]' : 
          'text-slate-700'
      }`}>
        {p.link ? 'Visit Website' : 'Learn more'} <ArrowRight size={16} />
      </button>
    </>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-24 bg-white border-t border-slate-200">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <Reveal>
          <div className="bg-[#1E3A8A] rounded-3xl p-10 md:p-16 text-white relative overflow-hidden shadow-2xl group">
             {/* Decorative circles - Animated */}
             <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -translate-y-1/2 translate-x-1/4 group-hover:scale-110 transition-transform duration-700"></div>
             <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-5 rounded-full translate-y-1/2 -translate-x-1/4 group-hover:scale-110 transition-transform duration-700"></div>

             <div className="relative z-10">
               <h2 className="text-3xl font-bold mb-6">Ready to Build Secure, Compliant Software?</h2>
               <p className="text-blue-100 mb-10 max-w-xl mx-auto">
                 Whether you’re exploring enterprise AI solutions or need a custom product built with legal assurance, our team is here to help.
               </p>
               
               <div className="flex flex-col sm:flex-row gap-4 justify-center">
                 <a href="mailto:orvexasoftech@gmail.com" className="px-8 py-3 bg-white text-[#1E3A8A] rounded-lg font-bold hover:bg-slate-100 transition-colors flex items-center justify-center gap-2 shadow-lg">
                   <Mail size={18} /> Contact Sales
                 </a>
                 <div className="flex items-center justify-center gap-2 text-blue-200 px-6 py-3 border border-blue-400/30 rounded-lg">
                   <MapPin size={18} /> Agra, India
                 </div>
               </div>
             </div>
          </div>
        </Reveal>

        <div className="mt-12 text-slate-400 text-sm">
          <p className="mb-2">Registered Address: 131 Jawahar Puram, Albatiya Road, Shahganj, Agra - 282010</p>
          <p>&copy; 2025 Orvexa Softech Private Limited. All rights reserved.</p>
        </div>
      </div>
    </section>
  );
}