"use client";

import { useState, useRef, useEffect } from "react";
import { UserSession, clearAuthSession } from "@/lib/auth";
import { User, LogOut, Settings, ShieldCheck, ChevronDown, Sparkles, Building2 } from "lucide-react";

interface UserDropdownProps {
  user: UserSession | null;
  onOpenAuth: () => void;
  onSelectRole?: (role: string) => void;
}

export function UserDropdown({ user, onOpenAuth, onSelectRole }: UserDropdownProps) {
  const [open, setOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  if (!user) {
    return (
      <button
        onClick={onOpenAuth}
        className="px-4 py-2 text-xs font-heading font-semibold text-white bg-gradient-to-r from-emerald to-emerald-light rounded-full shadow-lg shadow-emerald/20 hover:scale-105 transition-all"
      >
        Sign In / Register
      </button>
    );
  }

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center gap-2.5 p-1.5 rounded-full hover:bg-white/10 border border-white/10 transition-all text-left"
        aria-label="User Account Menu"
      >
        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-emerald to-gold flex items-center justify-center font-bold text-white text-xs shadow-md">
          {user.full_name ? user.full_name.substring(0, 2).toUpperCase() : "US"}
        </div>
        <span className="hidden sm:inline font-heading font-medium text-xs text-white max-w-[100px] truncate">
          {user.full_name}
        </span>
        <ChevronDown className="w-3.5 h-3.5 text-gray-400" />
      </button>

      {/* Popover Menu (Linear / Stripe Style) */}
      {open && (
        <div className="absolute right-0 mt-2 w-64 glass-card rounded-2xl p-2 shadow-2xl border border-white/15 bg-midnight-dark/95 backdrop-blur-2xl z-50 animate-in fade-in slide-in-from-top-2 duration-200">
          {/* User Info Header */}
          <div className="p-3 border-b border-white/10 space-y-1">
            <div className="font-heading font-bold text-white text-sm truncate">{user.full_name}</div>
            <div className="text-xs text-gray-400 truncate">{user.email}</div>
            <div className="pt-1">
              <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-emerald/20 border border-emerald/40 text-emerald-light">
                {user.role.replace("_", " ")}
              </span>
            </div>
          </div>

          {/* Role Switcher Quick Links */}
          <div className="py-1 border-b border-white/10">
            <div className="px-3 py-1 text-[10px] font-bold text-gray-400 uppercase tracking-wider">Switch View Mode</div>
            {[
              { role: "student", label: "Student Portal" },
              { role: "staff", label: "Staff Dashboard" },
              { role: "institution_admin", label: "Institutional Analytics" },
            ].map((r) => (
              <button
                key={r.role}
                onClick={() => {
                  if (onSelectRole) onSelectRole(r.role);
                  setOpen(false);
                }}
                className={`w-full text-left px-3 py-1.5 rounded-xl text-xs flex items-center justify-between transition-colors ${
                  user.role === r.role ? "text-emerald-light font-bold bg-emerald/10" : "text-gray-300 hover:bg-white/5 hover:text-white"
                }`}
              >
                <span>{r.label}</span>
                {user.role === r.role && <Sparkles className="w-3 h-3 text-emerald-light" />}
              </button>
            ))}
          </div>

          {/* Action Items */}
          <div className="py-1">
            <button
              onClick={() => setOpen(false)}
              className="w-full text-left px-3 py-2 rounded-xl text-xs text-gray-300 hover:text-white hover:bg-white/5 flex items-center gap-2 transition-colors"
            >
              <Settings className="w-3.5 h-3.5" />
              <span>Account Settings</span>
            </button>
            <button
              onClick={() => {
                clearAuthSession();
                setOpen(false);
                window.location.reload();
              }}
              className="w-full text-left px-3 py-2 rounded-xl text-xs text-red-400 hover:bg-red-500/10 flex items-center gap-2 transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
