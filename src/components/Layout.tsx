import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LayoutDashboard, Users, MessageSquare, Megaphone, Bell, LogOut, Menu, X,
  ChevronDown, ChevronRight, Building2, MapPin, Search, UserPlus
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { ChadEmblem } from './ChadEmblem';
import { useAppStore } from '@/stores/app-store';
import { PROVINCES, DIRECTORATES } from '@/lib/chad-data';
import type { PageView } from '@/types';
const navItems: { page: PageView; icon: typeof LayoutDashboard; label: string }[] = [
  { page: 'dashboard', icon: LayoutDashboard, label: 'Tableau de Bord' },
  { page: 'agents', icon: Users, label: 'Agents' },
  { page: 'chat', icon: MessageSquare, label: 'Messagerie' },
  { page: 'channel', icon: Megaphone, label: 'Canal' },
  { page: 'notifications', icon: Bell, label: 'Notifications' },
];
export function Layout({ children }: { children: React.ReactNode }) {
  const { currentPage, setPage, logout, notifications, currentUser, setEditingAgent } = useAppStore();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [dirOpen, setDirOpen] = useState(false);
  const [provOpen, setProvOpen] = useState(false);
  const unreadCount = notifications.filter(n => !n.read).length;
  const navigate = (page: PageView) => { setPage(page); setSidebarOpen(false); };
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Mobile overlay */}
      <AnimatePresence>
        {sidebarOpen && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={() => setSidebarOpen(false)} />
        )}
      </AnimatePresence>
      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-50 w-72 bg-[hsl(220,80%,15%)] text-white transform transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'} flex flex-col`}>
        <div className="p-4 flex items-center gap-3 border-b border-white/10">
          <ChadEmblem size={40} />
          <div className="flex-1 min-w-0">
            <h1 className="font-display font-bold text-sm leading-tight truncate">Douanes du Tchad</h1>
            <p className="text-xs text-white/60 truncate">Gestion des Agents</p>
          </div>
          <button className="lg:hidden text-white/60 hover:text-white" onClick={() => setSidebarOpen(false)}><X size={20} /></button>
        </div>
        <ScrollArea className="flex-1 p-3">
          <nav className="space-y-1">
            {navItems.map(({ page, icon: Icon, label }) => (
              <button key={page} onClick={() => navigate(page)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${currentPage === page ? 'bg-[hsl(45,95%,52%)] text-[hsl(220,80%,15%)]' : 'text-white/80 hover:bg-white/10'}`}>
                <Icon size={18} />
                <span>{label}</span>
                {page === 'notifications' && unreadCount > 0 && (
                  <Badge className="ml-auto bg-red-500 text-white text-xs h-5 min-w-[20px] flex items-center justify-center">{unreadCount}</Badge>
                )}
              </button>
            ))}
            <button onClick={() => { setEditingAgent(null); navigate('agent-form'); }}
              className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-white/80 hover:bg-white/10">
              <UserPlus size={18} /><span>Nouvel Agent</span>
            </button>
          </nav>
          <div className="mt-6 space-y-1">
            <p className="px-3 text-xs font-semibold text-white/40 uppercase tracking-wider mb-2">Organisation</p>
            {/* Directorates dropdown */}
            <button onClick={() => setDirOpen(!dirOpen)} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-white/70 hover:bg-white/10">
              <Building2 size={16} /><span className="flex-1 text-left">Directions</span>
              {dirOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
            </button>
            <AnimatePresence>
              {dirOpen && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  {DIRECTORATES.map(d => (
                    <div key={d.id} className="pl-8 py-1">
                      <p className="text-xs font-medium text-white/60 truncate">{d.name}</p>
                      {d.services.map(s => (
                        <p key={s.id} className="text-xs text-white/40 pl-3 py-0.5 truncate">• {s.name}</p>
                      ))}
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
            {/* Provinces dropdown */}
            <button onClick={() => setProvOpen(!provOpen)} className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-white/70 hover:bg-white/10">
              <MapPin size={16} /><span className="flex-1 text-left">Provinces (23)</span>
              {provOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
            </button>
            <AnimatePresence>
              {provOpen && (
                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  {PROVINCES.map(p => (
                    <p key={p.id} className="pl-8 text-xs text-white/50 py-0.5 truncate">• {p.name} ({p.capital})</p>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </ScrollArea>
        <div className="p-3 border-t border-white/10">
          <div className="flex items-center gap-2 px-2 mb-2">
            <div className="w-8 h-8 rounded-full bg-[hsl(45,95%,52%)] flex items-center justify-center text-sm font-bold text-[hsl(220,80%,15%)]">
              {currentUser?.displayName?.charAt(0) || 'A'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">{currentUser?.displayName}</p>
              <p className="text-xs text-white/50 truncate">{currentUser?.email}</p>
            </div>
          </div>
          <Button variant="ghost" size="sm" className="w-full text-white/70 hover:text-white hover:bg-white/10" onClick={logout}>
            <LogOut size={16} className="mr-2" /> Déconnexion
          </Button>
        </div>
      </aside>
      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-14 border-b flex items-center gap-3 px-4 bg-card shrink-0">
          <button className="lg:hidden" onClick={() => setSidebarOpen(true)}><Menu size={20} /></button>
          <div className="flex-1 max-w-md">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
              <Input placeholder="Rechercher..." className="pl-9 h-9 bg-muted/50" />
            </div>
          </div>
          <button onClick={() => navigate('notifications')} className="relative p-2 rounded-lg hover:bg-muted">
            <Bell size={18} />
            {unreadCount > 0 && <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />}
          </button>
        </header>
        <main className="flex-1 overflow-auto">
          <AnimatePresence mode="wait">
            <motion.div key={currentPage} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.2 }}>
              {children}
            </motion.div>
          </AnimatePresence>
        </main>
        <footer className="h-10 border-t flex items-center justify-center px-4 bg-card text-xs text-muted-foreground shrink-0">
          <span>© {new Date().getFullYear()} GeekMNG Tech — Tél: +23566035386 / 90035386 — geekmngtech@gmail.com</span>
        </footer>
      </div>
    </div>
  );
}