import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Save, ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAppStore } from '@/stores/app-store';
import { PROVINCES, DIRECTORATES, RANKS, GRADES, DEPARTMENTS } from '@/lib/chad-data';
import { toast } from 'sonner';
export function AgentFormPage() {
  const { editingAgentId, agents, addAgent, updateAgent, assignAgent, setPage } = useAppStore();
  const existing = editingAgentId ? agents.find(a => a.id === editingAgentId) : null;
  const [form, setForm] = useState({
    firstName: '', lastName: '', email: '', phone: '', category: 'A' as 'A'|'B'|'C',
    rank: '', grade: '', dateOfBirth: '', placeOfAssignment: '', department: '', province: '', directorate: '',
  });
  useEffect(() => {
    if (existing) setForm({
      firstName: existing.firstName, lastName: existing.lastName, email: existing.email, phone: existing.phone,
      category: existing.category, rank: existing.rank, grade: existing.grade, dateOfBirth: existing.dateOfBirth,
      placeOfAssignment: existing.placeOfAssignment, department: existing.department, province: existing.province,
      directorate: existing.directorate,
    });
  }, [existing]);
  const set = (k: string, v: string) => setForm(prev => ({ ...prev, [k]: v }));
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.firstName || !form.lastName || !form.email) { toast.error('Veuillez remplir les champs obligatoires'); return; }
    if (existing) {
      const deptChanged = form.department !== existing.department || form.province !== existing.province;
      updateAgent(existing.id, form);
      if (deptChanged) {
        assignAgent(existing.id, form.department, form.province, form.placeOfAssignment);
      }
      toast.success('Agent mis à jour');
    } else {
      addAgent(form);
      toast.success('Agent créé avec succès');
    }
    setPage('agents');
  };
  return (
    <div className="p-4 md:p-6 max-w-3xl mx-auto">
      <Button variant="ghost" size="sm" className="mb-4" onClick={() => setPage('agents')}><ArrowLeft size={16} className="mr-1" /> Retour</Button>
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        <Card>
          <CardHeader>
            <CardTitle className="font-display">{existing ? 'Modifier l\'Agent' : 'Nouvel Agent'}</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div><Label>Prénom *</Label><Input value={form.firstName} onChange={e => set('firstName', e.target.value)} /></div>
                <div><Label>Nom *</Label><Input value={form.lastName} onChange={e => set('lastName', e.target.value)} /></div>
                <div><Label>Email *</Label><Input type="email" value={form.email} onChange={e => set('email', e.target.value)} /></div>
                <div><Label>Téléphone</Label><Input value={form.phone} onChange={e => set('phone', e.target.value)} /></div>
                <div><Label>Date de Naissance</Label><Input type="date" value={form.dateOfBirth} onChange={e => set('dateOfBirth', e.target.value)} /></div>
                <div>
                  <Label>Catégorie</Label>
                  <Select value={form.category} onValueChange={v => { set('category', v); set('rank', ''); }}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="A">Catégorie A</SelectItem>
                      <SelectItem value="B">Catégorie B</SelectItem>
                      <SelectItem value="C">Catégorie C</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Rang</Label>
                  <Select value={form.rank} onValueChange={v => set('rank', v)}>
                    <SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger>
                    <SelectContent>{RANKS[form.category]?.map(r => <SelectItem key={r} value={r}>{r}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Grade</Label>
                  <Select value={form.grade} onValueChange={v => set('grade', v)}>
                    <SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger>
                    <SelectContent>{GRADES.map(g => <SelectItem key={g} value={g}>{g}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Direction</Label>
                  <Select value={form.directorate} onValueChange={v => set('directorate', v)}>
                    <SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger>
                    <SelectContent>{DIRECTORATES.map(d => <SelectItem key={d.id} value={d.name}>{d.name}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Département / Service</Label>
                  <Select value={form.department} onValueChange={v => set('department', v)}>
                    <SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger>
                    <SelectContent>{DEPARTMENTS.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Province</Label>
                  <Select value={form.province} onValueChange={v => set('province', v)}>
                    <SelectTrigger><SelectValue placeholder="Sélectionner" /></SelectTrigger>
                    <SelectContent>{PROVINCES.map(p => <SelectItem key={p.id} value={p.name}>{p.name}</SelectItem>)}</SelectContent>
                  </Select>
                </div>
                <div><Label>Lieu d'Affectation</Label><Input value={form.placeOfAssignment} onChange={e => set('placeOfAssignment', e.target.value)} /></div>
              </div>
              <div className="flex gap-3 pt-4">
                <Button type="submit" className="bg-[#002664] hover:bg-[#001a45]"><Save size={16} className="mr-1" /> {existing ? 'Enregistrer' : 'Créer l\'Agent'}</Button>
                <Button type="button" variant="outline" onClick={() => setPage('agents')}>Annuler</Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}