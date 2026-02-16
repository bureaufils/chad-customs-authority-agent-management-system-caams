import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Search, Trash2, Edit, AlertTriangle, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { useAppStore } from '@/stores/app-store';
import { PROVINCES } from '@/lib/chad-data';
function getAge(dob: string) { return Math.floor((Date.now() - new Date(dob).getTime()) / 31557600000); }
export function AgentsPage() {
  const { agents, deleteAgent, setEditingAgent } = useAppStore();
  const [search, setSearch] = useState('');
  const [filterProvince, setFilterProvince] = useState('all');
  const [filterCategory, setFilterCategory] = useState('all');
  const filtered = useMemo(() => {
    return agents.filter(a => {
      const s = search.toLowerCase();
      const matchSearch = !s || `${a.firstName} ${a.lastName} ${a.email} ${a.phone}`.toLowerCase().includes(s);
      const matchProv = filterProvince === 'all' || a.province === filterProvince;
      const matchCat = filterCategory === 'all' || a.category === filterCategory;
      return matchSearch && matchProv && matchCat;
    });
  }, [agents, search, filterProvince, filterCategory]);
  return (
    <div className="p-4 md:p-6 space-y-4">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-2xl font-bold">Agents</h2>
          <p className="text-sm text-muted-foreground">{filtered.length} agent(s) trouvé(s)</p>
        </div>
        <Button onClick={() => setEditingAgent(null)} className="bg-[#002664] hover:bg-[#001a45]">+ Nouvel Agent</Button>
      </div>
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input placeholder="Rechercher par nom, email, téléphone..." className="pl-9" value={search} onChange={e => setSearch(e.target.value)} />
        </div>
        <Select value={filterProvince} onValueChange={setFilterProvince}>
          <SelectTrigger className="w-full sm:w-48"><Filter size={14} className="mr-1" /><SelectValue placeholder="Province" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Toutes les provinces</SelectItem>
            {PROVINCES.map(p => <SelectItem key={p.id} value={p.name}>{p.name}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={filterCategory} onValueChange={setFilterCategory}>
          <SelectTrigger className="w-full sm:w-36"><SelectValue placeholder="Catégorie" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Toutes</SelectItem>
            <SelectItem value="A">Cat. A</SelectItem>
            <SelectItem value="B">Cat. B</SelectItem>
            <SelectItem value="C">Cat. C</SelectItem>
          </SelectContent>
        </Select>
      </div>
      <div className="grid gap-3">
        {filtered.map((agent, i) => {
          const age = getAge(agent.dateOfBirth);
          const isRetiring = age >= 55;
          return (
            <motion.div key={agent.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.02 }}>
              <Card className={`p-4 ${isRetiring ? 'border-orange-300 bg-orange-50/30' : ''}`}>
                <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold">{agent.firstName} {agent.lastName}</span>
                      <Badge variant="outline" className="text-xs">Cat. {agent.category}</Badge>
                      {isRetiring && <Badge variant="destructive" className="text-xs flex items-center gap-1"><AlertTriangle size={10} /> {age} ans</Badge>}
                    </div>
                    <p className="text-sm text-muted-foreground mt-0.5">{agent.rank} — {agent.grade}</p>
                    <p className="text-xs text-muted-foreground">{agent.department} • {agent.province}</p>
                    <p className="text-xs text-muted-foreground">{agent.email} • {agent.phone}</p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <Button size="sm" variant="outline" onClick={() => setEditingAgent(agent.id)}><Edit size={14} className="mr-1" /> Modifier</Button>
                    <AlertDialog>
                      <AlertDialogTrigger asChild>
                        <Button size="sm" variant="destructive"><Trash2 size={14} /></Button>
                      </AlertDialogTrigger>
                      <AlertDialogContent>
                        <AlertDialogHeader>
                          <AlertDialogTitle>Supprimer cet agent?</AlertDialogTitle>
                          <AlertDialogDescription>Cette action est irréversible. L'agent {agent.firstName} {agent.lastName} sera définitivement supprimé.</AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                          <AlertDialogCancel>Annuler</AlertDialogCancel>
                          <AlertDialogAction onClick={() => deleteAgent(agent.id)}>Supprimer</AlertDialogAction>
                        </AlertDialogFooter>
                      </AlertDialogContent>
                    </AlertDialog>
                  </div>
                </div>
              </Card>
            </motion.div>
          );
        })}
        {filtered.length === 0 && (
          <div className="text-center py-12 text-muted-foreground">Aucun agent trouvé.</div>
        )}
      </div>
    </div>
  );
}