"use client";

import { useState, useRef, useEffect } from "react";
import { Bell, Check, Award, AlertTriangle, Sparkles, X } from "lucide-react";

interface NotificationItem {
  id: string;
  title: string;
  desc: string;
  time: string;
  type: "award" | "warning" | "ai";
  read: boolean;
}

const INITIAL_NOTIFICATIONS: NotificationItem[] = [
  {
    id: "notif_1",
    title: "STEM Grant Matched",
    desc: "You qualify for the $2,500 Women in STEM Award.",
    time: "10m ago",
    type: "award",
    read: false,
  },
  {
    id: "notif_2",
    title: "Tuition Installment #2 Due",
    desc: "Installment of $1,200.00 is due on August 15.",
    time: "2h ago",
    type: "warning",
    read: false,
  },
  {
    id: "notif_3",
    title: "AI Budget Optimization",
    desc: "New tip available: Save ~$120/mo on dining.",
    time: "1d ago",
    type: "ai",
    read: true,
  },
];

export function NotificationsDropdown() {
  const [open, setOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>(INITIAL_NOTIFICATIONS);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read).length;

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const markAllRead = () => {
    setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setOpen(!open)}
        className="p-2.5 rounded-full bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 transition-all relative"
        aria-label="Notifications"
      >
        <Bell className="w-4 h-4" />
        {unreadCount > 0 && (
          <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-emerald-light shadow-[0_0_8px_#3DA86B]" />
        )}
      </button>

      {/* Popover Card */}
      {open && (
        <div className="absolute right-0 mt-2 w-80 sm:w-96 glass-card rounded-2xl p-4 shadow-2xl border border-white/15 bg-midnight-dark/95 backdrop-blur-2xl z-50 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex items-center justify-between pb-3 border-b border-white/10">
            <div className="flex items-center gap-2">
              <h4 className="font-heading font-bold text-white text-sm">Notifications</h4>
              {unreadCount > 0 && (
                <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald/20 text-emerald-light border border-emerald/30">
                  {unreadCount} New
                </span>
              )}
            </div>
            {unreadCount > 0 && (
              <button
                onClick={markAllRead}
                className="text-xs text-emerald-light hover:underline flex items-center gap-1"
              >
                <Check className="w-3 h-3" /> Mark all as read
              </button>
            )}
          </div>

          <div className="divide-y divide-white/5 max-h-80 overflow-y-auto py-2">
            {notifications.map((item) => (
              <div
                key={item.id}
                className={`p-3 rounded-xl transition-colors flex gap-3 items-start ${
                  item.read ? "opacity-60 hover:opacity-100" : "bg-white/5"
                }`}
              >
                <div className="mt-0.5">
                  {item.type === "award" && (
                    <div className="p-1.5 rounded-lg bg-gold/20 text-gold-light">
                      <Award className="w-4 h-4" />
                    </div>
                  )}
                  {item.type === "warning" && (
                    <div className="p-1.5 rounded-lg bg-red-500/20 text-red-400">
                      <AlertTriangle className="w-4 h-4" />
                    </div>
                  )}
                  {item.type === "ai" && (
                    <div className="p-1.5 rounded-lg bg-emerald/20 text-emerald-light">
                      <Sparkles className="w-4 h-4" />
                    </div>
                  )}
                </div>
                <div className="flex-1 space-y-1">
                  <div className="flex justify-between items-center">
                    <span className="font-heading font-bold text-white text-xs">{item.title}</span>
                    <span className="text-[10px] text-gray-400">{item.time}</span>
                  </div>
                  <p className="text-xs text-gray-300 leading-relaxed">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
