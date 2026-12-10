'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { useRouter, usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/context/auth-context';
import {
  NAV_DROPDOWNS,
  UTILITY_LINKS,
  STUDENT_PORTAL_ITEMS,
  getStaffPortalItems,
  type NavItem,
} from '@/lib/nav-data';

interface NavbarProps {
  onOpenChat?: () => void;
  onOpenCallModal?: () => void;
}

/**
 * Reusable Search Bar component eliminating duplicate form markup between desktop and mobile.
 */
function SearchBar({
  value,
  onChange,
  onSubmit,
  className,
  placeholder,
}: {
  value: string;
  onChange: (val: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  className: string;
  placeholder: string;
}) {
  return (
    <form onSubmit={onSubmit} className={className}>
      <span className="material-symbols-outlined text-[18px] text-[#4c35de] shrink-0">search</span>
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="bg-transparent border-none text-[13px] sm:text-[13.5px] text-slate-800 placeholder:text-slate-500 focus:outline-none w-full py-0.5 font-normal"
      />
    </form>
  );
}

export function Navbar({ onOpenChat, onOpenCallModal }: NavbarProps) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, isAuthenticated, logout } = useAuth();

  const [chatInput, setChatInput] = useState('');
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);

  const headerRef = useRef<HTMLElement | null>(null);

  // Unified outside-click and Escape key listener
  useEffect(() => {
    const onMouseDown = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setActiveDropdown(null);
        setIsUserMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveDropdown(null);
        setIsUserMenuOpen(false);
        setIsMobileMenuOpen(false);
      }
    };

    document.addEventListener('mousedown', onMouseDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const handleChatTrigger = () => {
    if (onOpenChat) onOpenChat();
    else router.push('/chat');
  };

  const handleChatSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    router.push(`/chat?q=${encodeURIComponent(chatInput)}`);
  };

  // Centralized action and link handler for smooth scrolling, modal triggers, and routing
  const handleItemClick = (e: React.MouseEvent<HTMLElement>, href?: string, action?: string) => {
    setActiveDropdown(null);
    setIsMobileMenuOpen(false);

    if (action === 'call') {
      e.preventDefault();
      onOpenCallModal?.();
    } else if (action === 'chat') {
      e.preventDefault();
      handleChatTrigger();
    } else if (href?.startsWith('#')) {
      e.preventDefault();
      const el = document.getElementById(href.substring(1));
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.pageYOffset - 95, behavior: 'smooth' });
    }
  };

  // Dynamic route active check
  const isRouteActive = (key: string): boolean => {
    if (!pathname || pathname === '/') return false;
    return NAV_DROPDOWNS[key]?.items.some((item) => {
      if (!item.href || item.href.startsWith('#')) return false;
      const [itemPath] = item.href.split('?');
      return pathname === itemPath || (itemPath !== '/' && pathname.startsWith(itemPath));
    }) ?? false;
  };

  // Shared renderer for dropdown/sub-items across utility dropdowns, primary nav, and mobile
  const renderNavLinks = (items: NavItem[], className: string) =>
    items.map((item) => (
      <a key={item.label} href={item.href || '#'} onClick={(e) => handleItemClick(e, item.href, item.action)} className={className}>
        {item.icon && <span className="material-symbols-outlined text-base text-[#4c35de]">{item.icon}</span>}
        <span>{item.label}</span>
      </a>
    ));

  // Reusable auth controls for desktop header and mobile drawer
  const renderAuthSection = (isMobile?: boolean) => {
    if (!isAuthenticated) {
      return (
        <a
          href="https://adtu-ai-agent-production.up.railway.app"
          onClick={() => setIsMobileMenuOpen(false)}
          className={isMobile
            ? 'w-full py-2.5 bg-[#4c35de] text-white text-sm font-semibold rounded-lg flex items-center justify-center gap-2 shadow-xs'
            : 'px-4 sm:px-5 py-2 rounded-full bg-[#4c35de] hover:bg-[#3d27c9] text-white text-[13.5px] sm:text-[14px] font-semibold flex items-center gap-1.5 shadow-xs transition-colors shrink-0'}
        >
          <span>Log in</span>
          <span className="material-symbols-outlined text-[15px]">arrow_outward</span>
        </a>
      );
    }

    if (isMobile) {
      return (
        <div className="pt-2 space-y-2">
          <div className="text-xs text-slate-500 px-2">Signed in as <span className="font-semibold text-slate-800">{user?.name}</span></div>
          <button
            type="button"
            onClick={() => { logout(); setIsMobileMenuOpen(false); }}
            className="w-full py-2 bg-red-50 text-red-600 text-xs font-semibold rounded-lg flex items-center justify-center gap-2"
          >
            <span>Sign Out</span>
            <span className="material-symbols-outlined text-sm">logout</span>
          </button>
        </div>
      );
    }

    return (
      <div className="relative">
        <button
          type="button"
          onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
          className="px-3.5 py-1.5 rounded-full bg-[#4c35de] hover:bg-[#3d27c9] text-white text-[13.5px] sm:text-[14px] font-semibold flex items-center gap-2 transition-colors shadow-xs shrink-0"
        >
          <div className="w-5 h-5 rounded-full bg-white/25 text-white font-bold text-[10px] flex items-center justify-center">
            {user?.name ? user.name[0].toUpperCase() : 'U'}
          </div>
          <span className="truncate max-w-[85px]">{user?.name}</span>
          <span className="material-symbols-outlined text-xs">expand_more</span>
        </button>
        {isUserMenuOpen && (
          <div className="absolute right-0 mt-1.5 w-48 bg-white rounded-xl p-1.5 border border-slate-200 shadow-xl z-50 space-y-1 text-xs">
            <div className="px-3 py-2 border-b border-slate-100 font-semibold text-slate-900 truncate">{user?.name}</div>
            {user?.role === 'admin' && (
              <Link href="/admin" onClick={() => setIsUserMenuOpen(false)} className="block px-3 py-1.5 rounded-lg hover:bg-purple-50 font-semibold text-[#4c35de]">
                Admin Dashboard
              </Link>
            )}
            <button
              type="button"
              onClick={() => { logout(); setIsUserMenuOpen(false); }}
              className="w-full text-left px-3 py-1.5 rounded-lg hover:bg-red-50 text-red-600 font-semibold flex items-center justify-between"
            >
              <span>Sign Out</span>
              <span className="material-symbols-outlined text-sm">logout</span>
            </button>
          </div>
        )}
      </div>
    );
  };

  // Utility dropdown configuration
  const utilityDropdowns = [
    { id: 'staff', label: 'Staff Portal', icon: 'lock', width: 'w-56', items: getStaffPortalItems(user?.role === 'admin') },
    { id: 'student', label: 'Current Student', chevron: true, width: 'w-60', items: STUDENT_PORTAL_ITEMS },
  ];

  return (
    <header ref={headerRef} className="fixed top-0 w-full z-[100] bg-white border-b border-slate-200/90 shadow-xs">
      <div className="w-full flex items-stretch">
        {/* Dedicated University & Accreditation Logo Box */}
        <div className="border-r border-slate-200/90 px-4 sm:px-5 lg:px-6 py-2 flex items-center justify-center shrink-0 bg-white">
          <Link href="/" className="flex items-center group focus-visible:outline-none" aria-label="Assam Down Town University">
            <img
              src="/image.png"
              alt="Assam Down Town University"
              className="h-10 sm:h-12 md:h-14 lg:h-[60px] xl:h-[64px] w-auto max-w-[220px] sm:max-w-[270px] lg:max-w-[330px] xl:max-w-[360px] object-contain transition-transform group-hover:scale-[1.02]"
            />
          </Link>
        </div>

        {/* Navigation Content (Two Distinct Rows) */}
        <div className="flex-1 flex flex-col min-w-0">
          {/* ROW 1: Utility Navigation Header */}
          <div className="h-11 sm:h-12 border-b border-slate-200/90 flex items-center justify-between px-5 lg:px-7 xl:px-8 bg-slate-50/95">
            {/* Left Group: Utility Links + Dropdowns */}
            <div className="hidden lg:flex items-center gap-4 xl:gap-5 text-[13px] xl:text-[13.5px] font-medium text-slate-600 shrink-0">
              <div className="flex items-center gap-4 xl:gap-5">
                {UTILITY_LINKS.map((link) => (
                  <a key={link.label} href={link.href} onClick={(e) => handleItemClick(e, link.href)} className="hover:text-[#4c35de] transition-colors">
                    {link.label}
                  </a>
                ))}
              </div>

              <div className="h-3.5 w-[1px] bg-slate-300" />

              <div className="flex items-center gap-2.5">
                {utilityDropdowns.map((drop) => (
                  <div key={drop.id} className="relative" onMouseEnter={() => setActiveDropdown(drop.id)} onMouseLeave={() => setActiveDropdown(null)}>
                    <button
                      type="button"
                      onClick={() => setActiveDropdown(activeDropdown === drop.id ? null : drop.id)}
                      className="h-8 flex items-center gap-1.5 px-3 py-1 rounded-full bg-white hover:bg-slate-100 border border-slate-200/90 text-[13px] font-medium text-slate-700 shadow-2xs transition-colors"
                    >
                      {drop.icon && <span className="material-symbols-outlined text-[14px] text-[#4c35de]">{drop.icon}</span>}
                      <span>{drop.label}</span>
                      {drop.chevron && <span className="material-symbols-outlined text-[15px] text-slate-400">expand_more</span>}
                    </button>
                    {activeDropdown === drop.id && (
                      <div className={`absolute left-0 mt-1 ${drop.width} bg-white rounded-xl border border-slate-200 shadow-xl py-1.5 z-50 text-xs font-medium`}>
                        {renderNavLinks(drop.items, 'flex items-center gap-2 px-3.5 py-2 text-slate-700 hover:bg-purple-50 hover:text-[#4c35de] transition-colors')}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Right Group: Search and Login/User Menu */}
            <div className="flex items-center gap-3 sm:gap-4 lg:gap-5 justify-end flex-1 lg:flex-initial">
              <SearchBar
                value={chatInput}
                onChange={setChatInput}
                onSubmit={handleChatSubmit}
                placeholder="Search campus knowledge, admissions, circulars..."
                className="h-[40px] sm:h-[42px] flex items-center gap-2.5 bg-white border border-slate-300 rounded-full px-3.5 sm:px-4 shadow-2xs focus-within:border-[#4c35de] focus-within:ring-2 focus-within:ring-[#4c35de]/20 transition-all w-full max-w-[200px] sm:max-w-[260px] md:max-w-[320px] lg:w-[280px] xl:w-[340px] 2xl:w-[380px]"
              />

              {renderAuthSection()}

              {/* Mobile Menu Toggle */}
              <button
                type="button"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="lg:hidden p-1.5 rounded-md text-slate-700 hover:text-[#4c35de] hover:bg-slate-100"
                aria-label="Toggle Navigation"
              >
                <span className="material-symbols-outlined text-2xl">{isMobileMenuOpen ? 'close' : 'menu'}</span>
              </button>
            </div>
          </div>

          {/* ROW 2: Primary Navigation Bar */}
          <div className="h-12 lg:h-13 hidden lg:flex items-center justify-between px-5 lg:px-7 xl:px-8 bg-white border-t border-slate-100">
            <nav className="flex items-center gap-6 xl:gap-8 2xl:gap-9 text-[14px] xl:text-[15px] font-semibold text-slate-700 shrink-0" aria-label="Primary Navigation">
              {Object.entries(NAV_DROPDOWNS).map(([key, item]) => {
                const isDropdownOpen = activeDropdown === key;
                const isCurrentRouteActive = isRouteActive(key);
                const isHighlighted = isCurrentRouteActive || isDropdownOpen;

                return (
                  <div key={key} className="relative h-full flex items-center" onMouseEnter={() => setActiveDropdown(key)} onMouseLeave={() => setActiveDropdown(null)}>
                    <button
                      type="button"
                      onClick={() => setActiveDropdown(isDropdownOpen ? null : key)}
                      className={`flex items-center gap-1.5 transition-colors py-2.5 group ${isHighlighted ? 'text-[#4c35de]' : 'text-slate-700 hover:text-[#4c35de]'}`}
                    >
                      <span>{item.label}</span>
                      <span className={`material-symbols-outlined text-[16px] transition-transform duration-200 ${
                        isDropdownOpen ? 'text-[#4c35de] rotate-180' : isCurrentRouteActive ? 'text-[#4c35de]' : 'text-slate-400 group-hover:text-[#4c35de]'
                      }`}>
                        expand_more
                      </span>
                    </button>
                    {isDropdownOpen && (
                      <div className="absolute left-0 top-full mt-0 w-64 bg-white rounded-xl border border-slate-200 shadow-xl py-2 z-50 text-[13px] font-medium text-slate-700">
                        {renderNavLinks(item.items, 'block px-4 py-2.5 hover:bg-purple-50 hover:text-[#4c35de] transition-colors')}
                      </div>
                    )}
                  </div>
                );
              })}
            </nav>

            {/* Ask Campus AI CTA */}
            <div className="flex items-center pl-6 xl:pl-8 border-l border-slate-200/80 shrink-0">
              <button
                type="button"
                onClick={handleChatTrigger}
                className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-purple-50 hover:bg-purple-100 text-[#4c35de] border border-purple-200 text-[13.5px] xl:text-[14px] font-semibold transition-all hover:shadow-xs shrink-0"
              >
                <span className="material-symbols-outlined text-[17px] text-[#4c35de]">forum</span>
                <span>Ask Campus AI</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Responsive Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-white border-t border-slate-200 shadow-2xl overflow-hidden max-h-[85vh] overflow-y-auto"
          >
            <div className="p-5 space-y-4">
              <SearchBar
                value={chatInput}
                onChange={setChatInput}
                onSubmit={handleChatSubmit}
                placeholder="Search campus knowledge..."
                className="h-[42px] flex items-center gap-2.5 bg-slate-50 border border-slate-200 rounded-lg px-3.5 focus-within:border-[#4c35de] focus-within:bg-white transition-all w-full"
              />

              {/* Primary Mobile Action: Ask Campus AI */}
              <button
                type="button"
                onClick={() => { handleChatTrigger(); setIsMobileMenuOpen(false); }}
                className="w-full flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl bg-[#4c35de] hover:bg-[#3d27c9] text-white text-sm font-semibold shadow-md shadow-purple-900/10 transition-colors"
              >
                <span className="material-symbols-outlined text-[18px]">forum</span>
                <span>Ask Campus AI</span>
              </button>

              {/* Academic Portals Accordions (Consuming NAV_DROPDOWNS) */}
              <div className="space-y-1">
                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2 pb-1">Academic Portals</div>
                {Object.entries(NAV_DROPDOWNS).map(([key, item]) => {
                  const isExpanded = mobileExpanded === key;
                  const isCurrentRouteActive = isRouteActive(key);

                  return (
                    <div key={key} className="border-b border-slate-100 last:border-none">
                      <button
                        type="button"
                        onClick={() => setMobileExpanded(isExpanded ? null : key)}
                        className="w-full flex items-center justify-between px-3 py-2.5 text-sm font-semibold text-slate-800 hover:bg-slate-50 rounded-lg"
                      >
                        <span className={isCurrentRouteActive ? 'text-[#4c35de]' : 'text-slate-800'}>{item.label}</span>
                        <span className="material-symbols-outlined text-base text-slate-400">
                          {isExpanded ? 'expand_less' : 'expand_more'}
                        </span>
                      </button>
                      {isExpanded && (
                        <div className="pl-6 pr-3 py-1 space-y-1 bg-slate-50/70 rounded-lg mb-2">
                          {renderNavLinks(item.items, 'block py-2 text-xs font-medium text-slate-600 hover:text-[#4c35de]')}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              {/* Utility Quick Services */}
              <div className="pt-3 border-t border-slate-100 space-y-3">
                <div className="text-[11px] font-bold text-slate-400 uppercase tracking-wider px-2">Quick Services</div>
                <div className="grid grid-cols-2 gap-2 text-xs font-medium text-slate-700">
                  <button
                    type="button"
                    onClick={() => { onOpenCallModal?.(); setIsMobileMenuOpen(false); }}
                    className="flex items-center gap-2 p-2.5 rounded-lg bg-purple-50 text-[#4c35de] font-semibold col-span-2 justify-center"
                  >
                    <span className="material-symbols-outlined text-base">phone_in_talk</span>
                    <span>Call Campus AI Voice Agent</span>
                  </button>
                  {UTILITY_LINKS.map((link) => (
                    <a key={link.label} href={link.href} onClick={(e) => handleItemClick(e, link.href)} className="p-2.5 bg-slate-50 hover:bg-slate-100 rounded-lg text-center">
                      {link.label}
                    </a>
                  ))}
                  <a href="https://adtu-ai-agent-production.up.railway.app" onClick={() => setIsMobileMenuOpen(false)} className="p-2.5 bg-slate-50 hover:bg-slate-100 rounded-lg text-center">
                    Staff Portal
                  </a>
                </div>

                {renderAuthSection(true)}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
