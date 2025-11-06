import React, { useState } from 'react';
import { MenuIcon, CloseIcon } from './Icons';

interface HeaderProps {
    onNavigate: (view: 'home' | 'allBooks' | 'contact') => void;
}

const NavLink: React.FC<{ onClick: () => void; children: React.ReactNode }> = ({ onClick, children }) => (
    <button onClick={onClick} className="text-gray-600 hover:text-navy-blue transition-all duration-300 font-medium relative group">
        {children}
        <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-soft-gold to-yellow-400 group-hover:w-full transition-all duration-300"></span>
    </button>
);

const Header: React.FC<HeaderProps> = ({ onNavigate }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const handleNav = (view: 'home' | 'allBooks' | 'contact') => {
        onNavigate(view);
        setIsMenuOpen(false);
    }

    return (
        <header className="bg-white/95 backdrop-blur-lg sticky top-0 z-40 shadow-lg border-b border-gray-100">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex-shrink-0">
                        <button onClick={() => handleNav('home')} className="text-3xl font-bold font-heading bg-gradient-to-r from-navy-blue via-blue-800 to-navy-blue bg-clip-text text-transparent hover:from-blue-800 hover:via-navy-blue hover:to-blue-800 transition-all duration-300 transform hover:scale-105">
                            <i className="fas fa-book mr-2 text-soft-gold"></i>
                            আয়ান বুক স্টোর
                        </button>
                    </div>
                    <nav className="hidden md:flex items-center space-x-8">
                        <NavLink onClick={() => handleNav('home')}>হোম</NavLink>
                        <NavLink onClick={() => handleNav('allBooks')}>সকল বই</NavLink>
                        <NavLink onClick={() => handleNav('contact')}>যোগাযোগ</NavLink>
                    </nav>
                    <div className="md:hidden">
                        <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
                            {isMenuOpen ? <CloseIcon /> : <MenuIcon />}
                        </button>
                    </div>
                </div>
            </div>
            {isMenuOpen && (
                <div className="md:hidden bg-gradient-to-b from-white to-gray-50 pb-6 shadow-inner border-t border-gray-100">
                    <nav className="flex flex-col items-center space-y-6 pt-4">
                        <NavLink onClick={() => handleNav('home')}>
                            <i className="fas fa-home mr-2"></i>হোম
                        </NavLink>
                        <NavLink onClick={() => handleNav('allBooks')}>
                            <i className="fas fa-books mr-2"></i>সকল বই
                        </NavLink>
                        <NavLink onClick={() => handleNav('contact')}>
                            <i className="fas fa-phone mr-2"></i>যোগাযোগ
                        </NavLink>
                    </nav>
                </div>
            )}
        </header>
    );
};

export default Header;