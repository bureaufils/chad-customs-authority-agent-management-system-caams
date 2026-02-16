import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { immer } from 'zustand/middleware/immer';
import type { Agent, Assignment, ChatMessage, Memo, AppNotification, PageView } from '@/types';
interface AuthUser {
  id: string;
  email: string;
  displayName: string;
  role: 'admin' | 'manager' | 'agent';
}
interface AppState {
  // Auth
  currentUser: AuthUser | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => boolean;
  register: (email: string, password: string, name: string) => boolean;
  logout: () => void;
  // Navigation
  currentPage: PageView;
  setPage: (page: PageView) => void;
  editingAgentId: string | null;
  setEditingAgent: (id: string | null) => void;
  // Agents
  agents: Agent[];
  addAgent: (agent: Omit<Agent, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateAgent: (id: string, data: Partial<Agent>) => void;
  deleteAgent: (id: string) => void;
  assignAgent: (id: string, department: string, province: string, placeOfAssignment: string) => void;
  // Assignments
  assignments: Assignment[];
  // Notifications
  notifications: AppNotification[];
  markNotificationRead: (id: string) => void;
  markAllRead: () => void;
  // Chat
  chatMessages: ChatMessage[];
  sendMessage: (receiverId: string, receiverName: string, content: string, isAbsence?: boolean) => void;
  activeChatContact: string | null;
  setActiveChatContact: (id: string | null) => void;
  // Channel
  memos: Memo[];
  postMemo: (title: string, content: string) => void;
  togglePinMemo: (id: string) => void;
}
const uid = () => crypto.randomUUID();
const now = () => new Date().toISOString();
function generateMockAgents(): Agent[] {
  const firstNames = ['Mahamat','Abakar','Oumar','Hissein','Adoum','Moussa','Ali','Idriss','Djibrine','Youssouf','Aïcha','Fatimé','Haoua','Mariam','Khadija','Ibrahim','Saleh','Ahmat','Brahim','Djimet','Hassan','Abdelkerim','Ngarmbatina','Djimadoum','Ndolenodji','Mbaïramadji','Togbe','Laokein','Nelngar','Kemba','Nadjita','Koumadimadji'];
  const lastNames = ['Abdoulaye','Mahamat','Ousmane','Idriss','Abakar','Saleh','Adam','Haroun','Moustapha','Bichara','Ahmat','Deby','Souleymane','Daoud','Tchari','Mbainaissem','Djondang','Miankeol','Ngarasta','Allamine','Abba','Haggar','Ndjekounkosse','Mandjita','Nadjingar','Rimtobaye','Togbai','Mbang','Madjitoloum','Ndouba','Nodjiarom','Koyassoum'];
  const agents: Agent[] = [];
  const provinces = ["N'Djaména",'Logone Occidental','Logone Oriental','Mayo-Kebbi Est','Mayo-Kebbi Ouest','Tandjilé','Mandoul','Moyen-Chari','Ouaddaï','Lac','Kanem','Guéra','Batha','Borkou','Wadi Fira','Salamat','Hadjer-Lamis','Chari-Baguirmi','Sila','Ennedi Est','Ennedi Ouest','Tibesti','Barh El Gazel'];
  const departments = ['Service du Personnel','Service de la Législation','Service Informatique','Service du Dédouanement','Service de la Valeur','Service de Lutte contre la Fraude','Service des Brigades','Service de Recouvrement','Service Comptable'];
  const directorates = ['Direction Générale des Douanes','Direction des Opérations Douanières','Direction de la Surveillance','Direction des Recettes et de la Comptabilité'];
  const cats: ('A'|'B'|'C')[] = ['A','B','C'];
  const ranksMap: Record<string,string[]> = { A:['Inspecteur Principal','Inspecteur Divisionnaire','Inspecteur'], B:['Contrôleur Principal','Contrôleur Divisionnaire','Contrôleur'], C:['Agent de Constatation Principal','Agent de Constatation','Préposé'] };
  const grades = ['Grade Exceptionnel','1er Grade','2ème Grade','3ème Grade','4ème Grade'];
  for (let i = 0; i < 35; i++) {
    const cat = cats[i % 3];
    const ranks = ranksMap[cat];
    // Make ~8 agents over 55
    const birthYear = i < 8 ? 1960 + Math.floor(Math.random() * 9) : 1975 + Math.floor(Math.random() * 20);
    const prov = provinces[i % provinces.length];
    agents.push({
      id: uid(),
      firstName: firstNames[i % firstNames.length],
      lastName: lastNames[i % lastNames.length],
      email: `${firstNames[i % firstNames.length].toLowerCase()}.${lastNames[i % lastNames.length].toLowerCase()}@douanes.td`,
      phone: `+235${60000000 + Math.floor(Math.random() * 9999999)}`,
      category: cat,
      rank: ranks[i % ranks.length],
      grade: grades[i % grades.length],
      dateOfBirth: `${birthYear}-${String((i % 12) + 1).padStart(2, '0')}-${String((i % 28) + 1).padStart(2, '0')}`,
      placeOfAssignment: `Bureau de ${prov}`,
      department: departments[i % departments.length],
      province: prov,
      directorate: directorates[i % directorates.length],
      createdAt: now(),
      updatedAt: now(),
    });
  }
  return agents;
}
export const useAppStore = create<AppState>()(
  persist(
    immer((set, get) => ({
      currentUser: null,
      isAuthenticated: false,
      login: (email, _password) => {
        set(s => {
          s.currentUser = { id: 'admin-1', email, displayName: 'Administrateur', role: 'admin' };
          s.isAuthenticated = true;
          s.currentPage = 'dashboard';
        });
        return true;
      },
      register: (email, _password, name) => {
        set(s => {
          s.currentUser = { id: uid(), email, displayName: name, role: 'admin' };
          s.isAuthenticated = true;
          s.currentPage = 'dashboard';
        });
        return true;
      },
      logout: () => set(s => { s.currentUser = null; s.isAuthenticated = false; s.currentPage = 'login'; }),
      currentPage: 'login',
      setPage: (page) => set(s => { s.currentPage = page; }),
      editingAgentId: null,
      setEditingAgent: (id) => set(s => { s.editingAgentId = id; s.currentPage = 'agent-form'; }),
      agents: generateMockAgents(),
      addAgent: (data) => set(s => {
        const agent: Agent = { ...data, id: uid(), createdAt: now(), updatedAt: now() };
        s.agents.push(agent);
        s.notifications.unshift({ id: uid(), type: 'system', title: 'Nouvel Agent', message: `${data.firstName} ${data.lastName} a été créé.`, read: false, timestamp: now() });
      }),
      updateAgent: (id, data) => set(s => {
        const idx = s.agents.findIndex(a => a.id === id);
        if (idx !== -1) { Object.assign(s.agents[idx], data, { updatedAt: now() }); }
      }),
      deleteAgent: (id) => set(s => { s.agents = s.agents.filter(a => a.id !== id); }),
      assignAgent: (id, department, province, placeOfAssignment) => set(s => {
        const idx = s.agents.findIndex(a => a.id === id);
        if (idx === -1) return;
        const agent = s.agents[idx];
        const assignment: Assignment = {
          id: uid(), agentId: id, agentName: `${agent.firstName} ${agent.lastName}`,
          fromDepartment: agent.department, toDepartment: department,
          fromProvince: agent.province, toProvince: province,
          date: now(), assignedBy: get().currentUser?.displayName || 'Admin',
        };
        s.assignments.unshift(assignment);
        agent.department = department;
        agent.province = province;
        agent.placeOfAssignment = placeOfAssignment;
        agent.updatedAt = now();
        s.notifications.unshift({
          id: uid(), type: 'assignment', title: 'Affectation',
          message: `${agent.firstName} ${agent.lastName} affecté à ${department}, ${province}`,
          read: false, timestamp: now(), agentId: id,
        });
      }),
      assignments: [],
      notifications: [
        { id: uid(), type: 'system', title: 'Bienvenue', message: 'Bienvenue dans le Système de Gestion des Agents.', read: false, timestamp: now() },
      ],
      markNotificationRead: (id) => set(s => { const n = s.notifications.find(x => x.id === id); if (n) n.read = true; }),
      markAllRead: () => set(s => { s.notifications.forEach(n => { n.read = true; }); }),
      chatMessages: [
        { id: uid(), senderId: 'agent-1', senderName: 'Mahamat Abdoulaye', receiverId: 'admin-1', receiverName: 'Administrateur', content: 'Bonjour, je souhaite signaler mon absence pour demain.', timestamp: new Date(Date.now() - 3600000).toISOString(), isAbsenceReport: true },
        { id: uid(), senderId: 'admin-1', senderName: 'Administrateur', receiverId: 'agent-1', receiverName: 'Mahamat Abdoulaye', content: 'Bien reçu. Merci de nous informer.', timestamp: new Date(Date.now() - 3000000).toISOString() },
      ],
      sendMessage: (receiverId, receiverName, content, isAbsence) => set(s => {
        const user = get().currentUser;
        if (!user) return;
        s.chatMessages.push({ id: uid(), senderId: user.id, senderName: user.displayName, receiverId, receiverName, content, timestamp: now(), isAbsenceReport: isAbsence });
      }),
      activeChatContact: null,
      setActiveChatContact: (id) => set(s => { s.activeChatContact = id; }),
      memos: [
        { id: uid(), authorId: 'admin-1', authorName: 'Direction Générale', title: 'Note de Service N°001', content: 'Tous les agents sont priés de mettre à jour leurs informations personnelles avant la fin du mois.', pinned: true, timestamp: new Date(Date.now() - 86400000).toISOString() },
        { id: uid(), authorId: 'admin-1', authorName: 'Direction Générale', title: 'Réunion Mensuelle', content: 'La réunion mensuelle se tiendra le premier lundi du mois prochain à 9h00.', pinned: false, timestamp: new Date(Date.now() - 172800000).toISOString() },
      ],
      postMemo: (title, content) => set(s => {
        const user = get().currentUser;
        s.memos.unshift({ id: uid(), authorId: user?.id || '', authorName: user?.displayName || 'Admin', title, content, pinned: false, timestamp: now() });
        s.notifications.unshift({ id: uid(), type: 'memo', title: 'Nouveau Mémo', message: title, read: false, timestamp: now() });
      }),
      togglePinMemo: (id) => set(s => { const m = s.memos.find(x => x.id === id); if (m) m.pinned = !m.pinned; }),
    })),
    { name: 'chad-customs-store', version: 1 }
  )
);