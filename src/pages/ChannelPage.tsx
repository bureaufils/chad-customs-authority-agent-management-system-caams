import { useState } from 'react';
import { motion } from 'framer-motion';
import { Pin, Send, Megaphone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAppStore } from '@/stores/app-store';
export function ChannelPage() {
  const { memos, postMemo, togglePinMemo } = useAppStore();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [showForm, setShowForm] = useState(false);
  const handlePost = () => {
    if (!title.trim() || !content.trim()) return;
    postMemo(title, content);
    setTitle(''); setContent(''); setShowForm(false);
  };
  const pinned = memos.filter(m => m.pinned);
  const others = memos.filter(m => !m.pinned);
  return (
    <div className="p-4 md:p-6 max-w-3xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold flex items-center gap-2"><Megaphone size={22} /> Canal de Communication</h2>
          <p className="text-sm text-muted-foreground">Mémos, annonces et messages de la direction</p>
        </div>
        <Button onClick={() => setShowForm(!showForm)} className="bg-[#002664]">{showForm ? 'Annuler' : '+ Nouveau Mémo'}</Button>
      </div>
      {showForm && (
        <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}>
          <Card className="p-4 space-y-3">
            <Input placeholder="Titre du mémo" value={title} onChange={e => setTitle(e.target.value)} />
            <Textarea placeholder="Contenu du message..." value={content} onChange={e => setContent(e.target.value)} rows={4} />
            <Button onClick={handlePost} className="bg-[#002664]"><Send size={14} className="mr-1" /> Publier</Button>
          </Card>
        </motion.div>
      )}
      {pinned.length > 0 && (
        <div className="space-y-2">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider flex items-center gap-1"><Pin size={12} /> Épinglés</p>
          {pinned.map(m => <MemoCard key={m.id} memo={m} onTogglePin={() => togglePinMemo(m.id)} />)}
        </div>
      )}
      <div className="space-y-2">
        {others.map(m => <MemoCard key={m.id} memo={m} onTogglePin={() => togglePinMemo(m.id)} />)}
      </div>
    </div>
  );
}
function MemoCard({ memo, onTogglePin }: { memo: { id: string; authorName: string; title: string; content: string; pinned: boolean; timestamp: string }; onTogglePin: () => void }) {
  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
      <Card className={memo.pinned ? 'border-[#FECB00] bg-[#FECB00]/5' : ''}>
        <CardHeader className="pb-2">
          <div className="flex items-center justify-between">
            <CardTitle className="text-sm font-semibold">{memo.title}</CardTitle>
            <div className="flex items-center gap-2">
              {memo.pinned && <Badge className="bg-[#FECB00] text-[#002664] text-xs">Épinglé</Badge>}
              <Button size="sm" variant="ghost" onClick={onTogglePin}><Pin size={14} /></Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-sm">{memo.content}</p>
          <p className="text-xs text-muted-foreground mt-2">{memo.authorName} — {new Date(memo.timestamp).toLocaleDateString('fr')}</p>
        </CardContent>
      </Card>
    </motion.div>
  );
}