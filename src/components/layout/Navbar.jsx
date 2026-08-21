import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
  const [hoverStyle, setHoverStyle] = useState({ opacity: 0, width: 0, height: 0, left: 0, top: 0 });
  const [activeIndex, setActiveIndex] = useState(0);
  const location = useLocation();

  const links = [
    { label: 'หน้าแรก', path: '/' },
    { label: 'เครื่องมือ', path: '/tools' },
    { label: 'บทความ', path: '#' },
  ];

  // Set active tab based on URL path
  useEffect(() => {
    const currentIndex = links.findIndex(link => link.path === location.pathname);
    if (currentIndex !== -1) {
      setActiveIndex(currentIndex);
    }
  }, [location.pathname]);

  const handleMouseEnter = (e) => {
    const { offsetLeft, offsetWidth, offsetTop, offsetHeight } = e.currentTarget;
    setHoverStyle({
      opacity: 1,
      width: offsetWidth,
      height: offsetHeight,
      left: offsetLeft,
      top: offsetTop,
    });
  };

  const handleMouseLeave = () => {
    setHoverStyle((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <nav 
      onMouseLeave={handleMouseLeave}
      className="hidden md:flex relative items-center space-x-1 text-sm font-noto font-medium border border-gray-100 rounded-full p-1.5 bg-white shadow-sm ring-1 ring-black/5"
    >
      {/* Sliding background */}
      <div 
        className="absolute bg-green-50 rounded-full transition-all duration-300 ease-out z-0"
        style={hoverStyle}
      />
      
      {links.map((link, idx) => (
        <Link 
          key={idx}
          to={link.path}
          onClick={() => setActiveIndex(idx)}
          onMouseEnter={handleMouseEnter}
          className={`relative z-10 px-5 py-2 rounded-full transition-colors duration-300 ${
            activeIndex === idx ? 'text-[#107C41] font-semibold' : 'text-gray-600 hover:text-[#107C41]'
          }`}
        >
          {link.label}
          
          {/* Active indicator dot */}
          <span 
            className={`absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 rounded-full bg-[#107C41] transition-all duration-300 ${
              activeIndex === idx ? 'opacity-100 scale-100' : 'opacity-0 scale-0'
            }`}
          />
        </Link>
      ))}
    </nav>
  )
}
