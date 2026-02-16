import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, Lock, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Card } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { ChadEmblem } from '@/components/ChadEmblem';
import { useAppStore } from '@/stores/app-store';
import { toast } from 'sonner';
export function LoginPage() {
  const { login, register } = useAppStore();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [contactType, setContactType] = useState<'email' | 'phone'>('email');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [showPass, setShowPass] = useState(false);
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) { toast.error('Veuillez remplir tous les champs'); return; }
    if (mode === 'register' && !name) { toast.error('Veuillez entrer votre nom'); return; }
    if (password.length < 6) { toast.error('Le mot de passe doit contenir au moins 6 caractères'); return; }
    const ok = mode === 'login' ? login(email, password) : register(email, password, name);
    if (ok) toast.success(mode === 'login' ? 'Connexion réussie' : 'Compte créé avec succès');
  };
  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-[#002664] via-[#001a45] to-[#002664] relative overflow-hidden">
      <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-[#FECB00]/10 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-1/4 w-80 h-80 bg-[#FECB00]/5 rounded-full blur-3xl" />
      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
        <Card className="w-full max-w-md p-8 bg-white/95 backdrop-blur-xl shadow-2xl">
          <div className="text-center mb-6">
            <div className="flex justify-center mb-4">
              <ChadEmblem size={72} />
            </div>
            <h1 className="font-display text-xl font-bold text-[#002664]">Système de Gestion des Agents</h1>
            <p className="text-sm text-muted-foreground mt-1">Autorité Douanière du Tchad</p>
          </div>
          <Tabs value={mode} onValueChange={(v) => setMode(v as 'login' | 'register')}>
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="login">Connexion</TabsTrigger>
              <TabsTrigger value="register">Inscription</TabsTrigger>
            </TabsList>
            <form onSubmit={handleSubmit} className="space-y-4">
              {mode === 'register' && (
                <TabsContent value="register" className="mt-0 space-y-4">
                  <div>
                    <Label>Nom complet</Label>
                    <Input value={name} onChange={e => setName(e.target.value)} placeholder="Votre nom" />
                  </div>
                </TabsContent>
              )}
              <div className="flex gap-2 mb-2">
                <Button type="button" variant={contactType === 'email' ? 'default' : 'outline'} size="sm" onClick={() => setContactType('email')}>
                  <Mail size={14} className="mr-1" /> Email
                </Button>
                <Button type="button" variant={contactType === 'phone' ? 'default' : 'outline'} size="sm" onClick={() => setContactType('phone')}>
                  <Phone size={14} className="mr-1" /> Téléphone
                </Button>
              </div>
              <div>
                <Label>{contactType === 'email' ? 'Adresse email' : 'Numéro de téléphone'}</Label>
                <Input type={contactType === 'email' ? 'email' : 'tel'} value={email} onChange={e => setEmail(e.target.value)}
                  placeholder={contactType === 'email' ? 'agent@douanes.td' : '+235 XX XX XX XX'} />
              </div>
              <div>
                <Label>Mot de passe</Label>
                <div className="relative">
                  <Input type={showPass ? 'text' : 'password'} value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" className="pr-10" />
                  <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground" onClick={() => setShowPass(!showPass)}>
                    {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>
              <Button type="submit" className="w-full bg-[#002664] hover:bg-[#001a45] text-white font-semibold">
                {mode === 'login' ? 'Se Connecter' : "S'inscrire"}
              </Button>
            </form>
          </Tabs>
          <p className="text-center text-xs text-muted-foreground mt-6">
            GeekMNG Tech — +23566035386 / 90035386
          </p>
        </Card>
      </motion.div>
    </div>
  );
}