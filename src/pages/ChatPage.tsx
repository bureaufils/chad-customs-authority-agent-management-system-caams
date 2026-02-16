import { useState, useMemo, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Send, AlertCircle, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useAppStore } from '@/stores/app-store';
export function ChatPage() {
  const { agents, chatMessages, sendMessage, currentUser, activeChatContact, setActiveChatContact } = useAppStore();
  const [msg, setMsg] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);
  const contacts = useMemo(() => {
    return agents.slice(0, 15).map(a => ({
      id: a.id, name: `${a.firstName} ${a.lastName}`, dept: a.department,
      lastMsg: chatMessages.filter(m => m.senderId === a.id || m.receiverId === a.id).slice(-1)[0],
    }));
  }, [agents, chatMessages]);
  const activeContact = contacts.find(c => c.id === activeChatContact);
  const thread = useMemo(() => {
    if (!activeChatContact || !currentUser) return [];
    return chatMessages.filter(m =>
      (m.senderId === currentUser.id && m.receiverId === activeChatContact) ||
      (m.senderId === activeChatContact && m.receiverId === currentUser.id)
    );
  }, [chatMessages, activeChatContact, currentUser]);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }); }, [thread]);
  const handleSend = (isAbsence = false) => {
    if (!msg.trim() || !activeChatContact || !activeContact) return;
    sendMessage(activeChatContact, activeContact.name, isAbsence ? `[ABSENCE] ${msg}` : msg, isAbsence);
    setMsg('');
  };
  return (
    <div className="flex h-[calc(100vh-6rem)]">
      {/* Contacts */}
      <div className={`w-full sm:w-80 border-r bg-card flex flex-col shrink-0 ${activeChatContact ? 'hidden sm:flex' : 'flex'}`}>
        <div className="p-3 border-b font-display font-semibold text-sm">Contacts</div>
        <ScrollArea className="flex-1">
          {contacts.map(c => (
            <button key={c.id} onClick={() => setActiveChatContact(c.id)}
              className={`w-full p-3 text-left border-b hover:bg-muted/50 transition-colors ${activeChatContact === c.id ? 'bg-muted' : ''}`}>
              <p className="font-medium text-sm truncate">{c.name}</p>
              <p className="text-xs text-muted-foreground truncate">{c.dept}</p>
            </button>
          ))}
        </ScrollArea>
      </div>
      {/* Chat */}
      <div className={`flex-1 flex flex-col ${!activeChatContact ? 'hidden sm:flex' : 'flex'}`}>
        {activeChatContact && activeContact ? (
          <>
            <div className="p-3 border-b flex items-center gap-3 bg-card">
              <button className="sm:hidden" onClick={() => setActiveChatContact(null)}><ArrowLeft size={18} /></button>
              <div>
                <p className="font-semibold text-sm">{activeContact.name}</p>
                <p className="text-xs text-muted-foreground">{activeContact.dept}</p>
              </div>
            </div>
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-3">
                {thread.map(m => (
                  <motion.div key={m.id} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}
                    className={`flex ${m.senderId === currentUser?.id ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[75%] rounded-2xl px-4 py-2 text-sm ${m.senderId === currentUser?.id ? 'bg-[#002664] text-white rounded-br-sm' : 'bg-muted rounded-bl-sm'}`}>
                      {m.isAbsenceReport && <Badge className="mb-1 bg-orange-500 text-white text-xs">Absence</Badge>}
                      <p>{m.content}</p>
                      <p className={`text-xs mt-1 ${m.senderId === currentUser?.id ? 'text-white/60' : 'text-muted-foreground'}`}>
                        {new Date(m.timestamp).toLocaleTimeString('fr', { hour: '2-digit', minute: '2-digit' })}
                      </p>
                    </div>
                  </motion.div>
                ))}
                <div ref={bottomRef} />
              </div>
            </ScrollArea>
            <div className="p-3 border-t bg-card flex gap-2">
              <Button size="sm" variant="outline" className="shrink-0 text-orange-600 border-orange-300" onClick={() => { if (msg.trim()) handleSend(true); }}>
                <AlertCircle size={14} className="mr-1" /> Absence
              </Button>
              <Input value={msg} onChange={e => setMsg(e.target.value)} placeholder="Écrire un message..." className="flex-1"
                onKeyDown={e => { if (e.key === 'Enter') handleSend(); }} />
              <Button size="sm" onClick={() => handleSend()} className="bg-[#002664]"><Send size={16} /></Button>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-muted-foreground">
            Sélectionnez un contact pour commencer
          </div>
        )}
      </div>
    </div>
  );
}