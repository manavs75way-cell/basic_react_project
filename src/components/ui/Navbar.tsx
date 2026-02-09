import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';


interface NavItem {
  name: string;
  path: string;
}

const navItems: NavItem[] = [
  { name: 'FEATURES', path: '/' },
  { name: 'PRICING', path: '/pricing' },
  { name: 'ABOUT', path: '/about' },
  { name: 'BLOG', path: '/blog' },
  { name: 'RESOURCES', path: '/resources' },
];

const Navbar: React.FC = () => {
  return (
    <nav className="flex items-center justify-center">
      <div className="flex items-center gap-1 bg-[#F3F4F6] p-1 rounded-full border border-gray-200/50 relative">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }: { isActive: boolean }) => `
              relative px-6 py-2 text-[10px] font-bold tracking-widest transition-colors duration-300 rounded-full
              ${isActive ? 'text-white' : 'text-gray-500 hover:text-black'}
            `}
          >
            {({ isActive }: { isActive: boolean }) => (
              <>
                {isActive && (
                  <motion.div
                    layoutId="active-pill"
                    className="absolute inset-0 bg-black rounded-full shadow-md"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{item.name}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>
    </nav>
  );
};

export default Navbar;