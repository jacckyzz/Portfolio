import stackImage from '../assets/about/yusuf-avatar.png';
import { aboutContent } from '../data/portfolioData';

// Tech stack SVG icons rendered inline for crisp rendering
const EspIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-16 h-16 md:w-20 md:h-20" viewBox="0 0 128 128">
      <rect x="34" y="38" width="60" height="52" rx="3" fill="#1f2937" stroke="#374151" strokeWidth="2" />
      <rect x="48" y="50" width="32" height="20" rx="1.5" fill="#0b1a2b" stroke="#11183a" strokeWidth="1.5" />
      <rect x="72" y="76" width="24" height="6" rx="1" fill="#11183a" />
      <rect x="36" y="90" width="2" height="22" rx="1" fill="#9ca3af" />
      <rect x="42" y="90" width="2" height="24" rx="1" fill="#9ca3af" />
      <rect x="48" y="90" width="2" height="24" rx="1" fill="#9ca3af" />
      <rect x="54" y="90" width="2" height="24" rx="1" fill="#9ca3af" />
      <rect x="60" y="90" width="2" height="24" rx="1" fill="#9ca3af" />
      <rect x="66" y="90" width="2" height="24" rx="1" fill="#9ca3af" />
      <rect x="72" y="90" width="2" height="24" rx="1" fill="#9ca3af" />
      <rect x="78" y="90" width="2" height="24" rx="1" fill="#9ca3af" />
      <rect x="84" y="90" width="2" height="24" rx="1" fill="#9ca3af" />
      <circle cx="44" cy="96" r="1.5" fill="#f59e0b" />
      <circle cx="52" cy="80" r="2" fill="#10b981" />
      <circle cx="60" cy="80" r="2" fill="#f59e0b" />
      <text x="86" y="46" fill="#8b3dff" fontSize="7" fontWeight="700" fontFamily="monospace">ESP32</text>
    </svg>
    <span className="text-xs font-bold text-white/70 uppercase tracking-wider">ESP32</span>
  </div>
);

const EdgeAiIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-16 h-16 md:w-20 md:h-20" viewBox="0 0 128 128">
      <rect x="40" y="40" width="48" height="48" rx="6" fill="#1f2937" stroke="#374151" strokeWidth="2" />
      <text x="64" y="68" fill="#22d3ee" fontSize="11" fontWeight="700" fontFamily="monospace" textAnchor="middle">AI</text>
      <rect x="22" y="52" width="14" height="10" rx="1.5" fill="#11183a" stroke="#374151" strokeWidth="1.5" />
      <rect x="22" y="66" width="14" height="10" rx="1.5" fill="#11183a" stroke="#374151" strokeWidth="1.5" />
      <rect x="92" y="52" width="14" height="10" rx="1.5" fill="#11183a" stroke="#374151" strokeWidth="1.5" />
      <rect x="92" y="66" width="14" height="10" rx="1.5" fill="#11183a" stroke="#374151" strokeWidth="1.5" />
      <rect x="52" y="22" width="10" height="14" rx="1.5" fill="#11183a" stroke="#374151" strokeWidth="1.5" />
      <rect x="66" y="22" width="10" height="14" rx="1.5" fill="#11183a" stroke="#374151" strokeWidth="1.5" />
      <rect x="52" y="92" width="10" height="14" rx="1.5" fill="#11183a" stroke="#374151" strokeWidth="1.5" />
      <rect x="66" y="92" width="10" height="14" rx="1.5" fill="#11183a" stroke="#374151" strokeWidth="1.5" />
      <line x1="36" y1="57" x2="40" y2="57" stroke="#4b5563" strokeWidth="2" />
      <line x1="36" y1="71" x2="40" y2="71" stroke="#4b5563" strokeWidth="2" />
      <line x1="92" y1="57" x2="88" y2="57" stroke="#4b5563" strokeWidth="2" />
      <line x1="92" y1="71" x2="88" y2="71" stroke="#4b5563" strokeWidth="2" />
      <line x1="57" y1="36" x2="57" y2="40" stroke="#4b5563" strokeWidth="2" />
      <line x1="71" y1="36" x2="71" y2="40" stroke="#4b5563" strokeWidth="2" />
      <line x1="57" y1="92" x2="57" y2="88" stroke="#4b5563" strokeWidth="2" />
      <line x1="71" y1="92" x2="71" y2="88" stroke="#4b5563" strokeWidth="2" />
      <circle cx="49" cy="49" r="2.5" fill="#22d3ee" />
      <circle cx="79" cy="79" r="2.5" fill="#f472b6" />
    </svg>
    <span className="text-xs font-bold text-white/70 uppercase tracking-wider">YOLOv5 / Edge AI</span>
  </div>
);

const NodeRedIcon = () => (
  <div className="flex flex-col items-center gap-2">
    <svg className="w-16 h-16 md:w-20 md:h-20" viewBox="0 0 128 128">
      <rect x="18" y="44" width="36" height="20" rx="10" fill="#8f0000" stroke="#6b0000" strokeWidth="2" />
      <rect x="74" y="44" width="36" height="20" rx="10" fill="#8f0000" stroke="#6b0000" strokeWidth="2" />
      <rect x="46" y="74" width="36" height="20" rx="10" fill="#8f0000" stroke="#6b0000" strokeWidth="2" />
      <path d="M54 54 Q64 54 64 64 Q64 84 64 84" fill="none" stroke="#cacaca" strokeWidth="2" strokeDasharray="4 3" />
      <path d="M74 54 L86 54" fill="none" stroke="#cacaca" strokeWidth="2" />
      <line x1="54" y1="49" x2="46" y2="84" stroke="#cacaca" strokeWidth="2" strokeDasharray="4 3" />
      <circle cx="54" cy="54" r="3.5" fill="#cacaca" />
      <circle cx="74" cy="54" r="3.5" fill="#cacaca" />
      <circle cx="64" cy="84" r="3.5" fill="#cacaca" />
      <text x="36" y="58" fill="#fff" fontSize="9" fontWeight="700" fontFamily="monospace" textAnchor="middle">in</text>
      <text x="92" y="58" fill="#fff" fontSize="9" fontWeight="700" fontFamily="monospace" textAnchor="middle">out</text>
      <text x="64" y="88" fill="#fff" fontSize="8" fontWeight="700" fontFamily="monospace" textAnchor="middle">fn</text>
    </svg>
    <span className="text-xs font-bold text-white/70 uppercase tracking-wider">Node-RED</span>
  </div>
);

const About = () => {
  return (
    <section id="about" className="bg-[#ff2a2a] pt-20 pb-40 px-6 md:px-12 w-full relative overflow-hidden font-sans">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row gap-16 items-start">
        
        {/* Left Side: ID Badge and Skills */}
        <div className="flex flex-col items-center w-full md:w-[350px] shrink-0 mt-12 md:mt-0">
          
          <div data-aos="drop-bounce" className="relative flex justify-center w-full">
            {/* Lanyard string */}
            <div className="absolute -top-32 left-1/2 w-3 h-40 bg-black transform -translate-x-1/2 shadow-inner z-0"></div>
            {/* Lanyard clip */}
            <div className="absolute -top-6 left-1/2 w-6 h-12 bg-gray-300 rounded border border-gray-400 transform -translate-x-1/2 z-10 shadow-[0_2px_10px_rgba(0,0,0,0.3)]"></div>
            
            {/* Badge Card */}
            <div className="bg-gray-900 w-full max-w-[280px] rounded-2xl p-3 shadow-[0_20px_40px_rgba(0,0,0,0.4)] relative z-20 transform -rotate-3 hover:rotate-0 transition-transform duration-500">
              {/* Cutout Hole */}
              <div className="absolute -top-3 left-1/2 w-16 h-6 bg-gray-900 rounded-t-xl transform -translate-x-1/2 flex justify-center items-center">
                <div className="w-8 h-2 bg-black/30 rounded-full shadow-inner"></div>
              </div>
              {/* Image Container */}
              <div className="w-full aspect-[3/4] overflow-hidden rounded-xl bg-gray-800 border-2 border-transparent">
                <img 
                  src={stackImage} 
                  alt="Sampada Agutale — IoT & AI Engineer" 
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>
          </div>

        </div>

        {/* Right Side: Info Content */}
        <div data-aos="fade-left" data-aos-delay="200" className="flex-1 text-white mt-8 md:mt-0 relative z-20">
          
          <h2 className="text-4xl md:text-5xl font-black text-black mb-4">{aboutContent.heading}</h2>
          <p 
            className="text-lg font-bold mb-12 leading-relaxed max-w-3xl text-red-50"
            dangerouslySetInnerHTML={{ __html: aboutContent.bio }}
          />

          {/* Horizontal Skills Row */}
          <div className="flex items-center gap-10 mt-8">
            <div data-aos="zoom-in" data-aos-delay="300" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <EspIcon />
            </div>
            <div data-aos="zoom-in" data-aos-delay="450" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <EdgeAiIcon />
            </div>
            <div data-aos="zoom-in" data-aos-delay="600" className="hover:scale-110 transition-transform duration-300 cursor-pointer drop-shadow-2xl">
              <NodeRedIcon />
            </div>
          </div>

        </div>
      </div>

      {/* Torn paper divider at bottom */}
      <div className="absolute bottom-0 left-0 w-full pointer-events-none z-30 transform translate-y-1">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-white">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>

      {/* Decorative stars */}
      <div className="absolute top-10 right-10 md:right-20 text-black opacity-30 animate-pulse">
        <svg className="w-16 h-16" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
      <div className="absolute bottom-32 left-4 md:left-20 text-black opacity-30 animate-pulse" style={{ animationDelay: '1s' }}>
        <svg className="w-20 h-20" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0l2.5 8.5L23 12l-8.5 2.5L12 23l-2.5-8.5L1 12l8.5-2.5z"/></svg>
      </div>
    </section>
  );
};

export default About;
