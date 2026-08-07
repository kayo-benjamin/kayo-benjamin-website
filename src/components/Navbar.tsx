import React, { useState, useEffect } from 'react';
import { Menu, X, ChevronRight } from 'lucide-react';
import { WhatsAppIcon } from './WhatsAppIcon';
import { contactInfo } from '../data/repositories';

interface NavbarProps {
  onOpenAllProjects?: () => void;
}

export const Navbar: React.FC<NavbarProps> = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Sobre', href: '#sobre' },
    { label: 'Projetos', href: '#projetos' },
    { label: 'Fundamentos', href: '#fundamentos' },
    { label: 'Contato', href: '#contato' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/90 backdrop-blur-md border-b border-zinc-200 py-3 shadow-xs'
          : 'bg-transparent py-4 sm:py-5'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-2">
        {/* Brand Logo */}
        <a
          href="#top"
          className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none focus:ring-2 focus:ring-zinc-900 rounded-lg p-1 min-w-0"
          aria-label="Kayo Benjamin — Início"
        >
          <div className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl bg-zinc-950 text-white flex items-center justify-center font-black text-lg sm:text-xl shadow-sm group-hover:scale-105 transition-transform shrink-0">
            K
          </div>
          <div className="flex flex-col min-w-0">
            <span className="font-bold text-zinc-950 text-sm sm:text-base leading-tight truncate">
              Kayo Benjamin
            </span>
            <span className="text-[10px] sm:text-[11px] font-mono text-zinc-500 tracking-wider truncate">
              DEV WEB & ENGENHARIA
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav
          className="hidden md:flex items-center gap-1 bg-white/80 p-1 rounded-full border border-zinc-200/90 shadow-2xs backdrop-blur-xs"
          aria-label="Navegação principal"
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-4 py-1.5 text-xs font-semibold text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100 rounded-full transition-all duration-150 focus:outline-none focus:ring-2 focus:ring-zinc-900"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop Action CTA */}
        <div className="hidden sm:flex items-center gap-3 shrink-0">
          <a
            href={`https://wa.me/${contactInfo.whatsappRaw}?text=Ol%C3%A1%20Kayo%2C%20vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar%20sobre%20um%20projeto.`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 bg-zinc-950 hover:bg-zinc-800 text-white px-4.5 py-2.5 rounded-full text-xs font-bold shadow-sm hover:scale-[1.02] active:scale-95 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-zinc-900"
          >
            <WhatsAppIcon className="w-4 h-4 fill-emerald-400 shrink-0" />
            <span>Falar no WhatsApp</span>
            <ChevronRight className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-xl bg-white border border-zinc-200 text-zinc-800 hover:bg-zinc-100 focus:outline-none focus:ring-2 focus:ring-zinc-900 shrink-0 shadow-2xs"
          aria-label={mobileMenuOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={mobileMenuOpen}
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-white/98 backdrop-blur-xl border-b border-zinc-200 px-4 py-5 shadow-lg animate-in fade-in slide-in-from-top-4">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-2.5 text-sm font-semibold text-zinc-700 hover:text-zinc-950 hover:bg-zinc-100 rounded-xl transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t border-zinc-200">
              <a
                href={`https://wa.me/${contactInfo.whatsappRaw}?text=Ol%C3%A1%20Kayo%2C%20vi%20seu%20portf%C3%B3lio%20e%20gostaria%20de%20conversar%20sobre%20um%20projeto.`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="w-full inline-flex items-center justify-center gap-2 bg-zinc-950 text-white px-5 py-3 rounded-xl text-sm font-bold shadow-sm"
              >
                <WhatsAppIcon className="w-4 h-4 fill-emerald-400" />
                <span>Conversar no WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
