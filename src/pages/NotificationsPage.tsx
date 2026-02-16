import { motion } from 'framer-motion';
import { Bell, CheckCheck, ArrowRightLeft, Info, Megaphone } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAppStore } from '@/stores/app-store';
const icons = { assignment: ArrowRightLeft, system: Info, memo: Megaphone };
export function NotificationsPage() {
  const { notifications, markNotificationRead, markAllRead } = useAppStore();
  const unread = notifications.filter(n => !n.read).length;
  return (
    <div className="p-4 md:p-6 max-w-3xl mx-auto space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="font-display text-2xl font-bold flex items-center gap-2"><Bell size={22} /> Notifications</h2>
          <p className="text-sm text-muted-foreground">{unread} non lue(s)</p>
        </div>
        {unread > 0 && (
          <Button size="sm" variant="outline" onClick={markAllRead}><CheckCheck size={14} className="mr-1" /> Tout marquer lu</Button>
        )}
      </div>
      <div className="space-y-2">
        {notifications.map((n, i) => {
          const Icon = icons[n.type] || Info;
          return (
            <motion.div key={n.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}>
              <Card className={`p-4 cursor-pointer transition-colors ${!n.read ? 'bg-blue-50/50 border-blue-200' : ''}`}
                onClick={() => markNotificationRead(n.id)}>
                <div className="flex items-start gap-3">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ${n.type === 'assignment' ? 'bg-[#002664] text-white' : n.type === 'memo' ? 'bg-[#FECB00] text-[#002664]' : 'bg-muted'}`}>
                    <Icon size={16} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-sm">{n.title}</span>
                      {!n.read && <Badge className="bg-blue-500 text-white text-xs h-4">Nouveau</Badge>}
                    </div>
                    <p className="text-sm text-muted-foreground">{n.message}</p>
                    <p className="text-xs text-muted-foreground mt-1">{new Date(n.timestamp).toLocaleString('fr')}</p>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
        {notifications.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">Aucune notification.</div>
        )}
      </div>
    </div>
  );
}