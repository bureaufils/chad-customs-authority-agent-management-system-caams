import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Users, AlertTriangle, MapPin, ArrowRightLeft, Clock } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useAppStore } from '@/stores/app-store';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
function getAge(dob: string) {
  const diff = Date.now() - new Date(dob).getTime();
  return Math.floor(diff / 31557600000);
}
const COLORS = ['#002664', '#FECB00', '#CE1126', '#10b981', '#8b5cf6'];
export function DashboardPage() {
  const { agents, assignments } = useAppStore();
  const stats = useMemo(() => {
    const retiring = agents.filter(a => getAge(a.dateOfBirth) >= 55);
    const provinces = new Set(agents.map(a => a.province));
    const catData = ['A', 'B', 'C'].map(c => ({ name: `Cat. ${c}`, count: agents.filter(a => a.category === c).length }));
    const topProvinces = Object.entries(agents.reduce((acc, a) => { acc[a.province] = (acc[a.province] || 0) + 1; return acc; }, {} as Record<string, number>))
      .sort((a, b) => b[1] - a[1]).slice(0, 8).map(([name, count]) => ({ name: name.length > 12 ? name.slice(0, 12) + '…' : name, count }));
    return { total: agents.length, retiring, provinceCount: provinces.size, recentAssignments: assignments.slice(0, 5), catData, topProvinces };
  }, [agents, assignments]);
  const cards = [
    { icon: Users, label: 'Total Agents', value: stats.total, color: 'bg-[#002664]' },
    { icon: AlertTriangle, label: 'Retraite Proche (55+)', value: stats.retiring.length, color: 'bg-[#CE1126]' },
    { icon: MapPin, label: 'Provinces Couvertes', value: stats.provinceCount, color: 'bg-emerald-600' },
    { icon: ArrowRightLeft, label: 'Affectations Récentes', value: stats.recentAssignments.length, color: 'bg-[#FECB00] text-[#002664]' },
  ];
  return (
    <div className="p-4 md:p-6 space-y-6">
      <div>
        <h2 className="font-display text-2xl font-bold">Tableau de Bord</h2>
        <p className="text-sm text-muted-foreground">Vue d'ensemble du système</p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c, i) => (
          <motion.div key={c.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}>
            <Card>
              <CardContent className="p-4 flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl ${c.color} flex items-center justify-center text-white shrink-0`}>
                  <c.icon size={22} />
                </div>
                <div>
                  <p className="text-2xl font-display font-bold">{c.value}</p>
                  <p className="text-xs text-muted-foreground">{c.label}</p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle className="text-base">Agents par Province</CardTitle></CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={stats.topProvinces}>
                <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#002664" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader><CardTitle className="text-base">Répartition par Catégorie</CardTitle></CardHeader>
          <CardContent className="flex justify-center">
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie data={stats.catData} cx="50%" cy="50%" innerRadius={50} outerRadius={90} dataKey="count" nameKey="name" label>
                  {stats.catData.map((_, i) => <Cell key={i} fill={COLORS[i]} />)}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
      {/* Retiring agents */}
      {stats.retiring.length > 0 && (
        <Card className="border-orange-200 bg-orange-50/50">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2">
              <AlertTriangle size={18} className="text-orange-500" /> Agents en Approche de Retraite (55+ ans)
            </CardTitle>
            <CardDescription>Ces agents atteindront bientôt l'âge de la retraite</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {stats.retiring.slice(0, 10).map(a => (
                <div key={a.id} className="flex items-center justify-between p-2 rounded-lg bg-white border text-sm">
                  <div>
                    <span className="font-medium">{a.firstName} {a.lastName}</span>
                    <span className="text-muted-foreground ml-2">— {a.department}, {a.province}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className="text-orange-600 border-orange-300">Cat. {a.category}</Badge>
                    <Badge variant="destructive">{getAge(a.dateOfBirth)} ans</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
      {/* Recent assignments */}
      {stats.recentAssignments.length > 0 && (
        <Card>
          <CardHeader><CardTitle className="text-base flex items-center gap-2"><Clock size={18} /> Affectations Récentes</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-2">
              {stats.recentAssignments.map(a => (
                <div key={a.id} className="flex items-center justify-between p-2 rounded-lg bg-muted/50 text-sm">
                  <span className="font-medium">{a.agentName}</span>
                  <span className="text-muted-foreground text-xs">{a.fromProvince} → {a.toProvince}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}