import type { Province, Directorate } from '@/types';
export const PROVINCES: Province[] = [
  { id: 'p1', name: "N'Djaména", capital: "N'Djaména", offices: ['Bureau Principal', 'Aéroport', 'Port Fluvial'] },
  { id: 'p2', name: 'Logone Occidental', capital: 'Moundou', offices: ['Bureau de Moundou', 'Poste Frontière Sud'] },
  { id: 'p3', name: 'Logone Oriental', capital: 'Doba', offices: ['Bureau de Doba', 'Poste Pétrolier'] },
  { id: 'p4', name: 'Mayo-Kebbi Est', capital: 'Bongor', offices: ['Bureau de Bongor'] },
  { id: 'p5', name: 'Mayo-Kebbi Ouest', capital: 'Pala', offices: ['Bureau de Pala'] },
  { id: 'p6', name: 'Tandjilé', capital: 'Laï', offices: ['Bureau de Laï'] },
  { id: 'p7', name: 'Mandoul', capital: 'Koumra', offices: ['Bureau de Koumra'] },
  { id: 'p8', name: 'Moyen-Chari', capital: 'Sarh', offices: ['Bureau de Sarh'] },
  { id: 'p9', name: 'Salamat', capital: 'Am Timan', offices: ['Bureau de Am Timan'] },
  { id: 'p10', name: 'Guéra', capital: 'Mongo', offices: ['Bureau de Mongo'] },
  { id: 'p11', name: 'Batha', capital: 'Ati', offices: ['Bureau de Ati'] },
  { id: 'p12', name: 'Hadjer-Lamis', capital: 'Massakory', offices: ['Bureau de Massakory'] },
  { id: 'p13', name: 'Chari-Baguirmi', capital: 'Massenya', offices: ['Bureau de Massenya'] },
  { id: 'p14', name: 'Lac', capital: 'Bol', offices: ['Bureau de Bol', 'Poste Lacustre'] },
  { id: 'p15', name: 'Kanem', capital: 'Mao', offices: ['Bureau de Mao'] },
  { id: 'p16', name: 'Barh El Gazel', capital: 'Moussoro', offices: ['Bureau de Moussoro'] },
  { id: 'p17', name: 'Wadi Fira', capital: 'Biltine', offices: ['Bureau de Biltine'] },
  { id: 'p18', name: 'Ouaddaï', capital: 'Abéché', offices: ['Bureau de Abéché', 'Poste Frontière Est'] },
  { id: 'p19', name: 'Sila', capital: 'Goz Beïda', offices: ['Bureau de Goz Beïda'] },
  { id: 'p20', name: 'Borkou', capital: 'Faya-Largeau', offices: ['Bureau de Faya'] },
  { id: 'p21', name: 'Ennedi Est', capital: 'Amdjarass', offices: ['Bureau de Amdjarass'] },
  { id: 'p22', name: 'Ennedi Ouest', capital: 'Fada', offices: ['Bureau de Fada'] },
  { id: 'p23', name: 'Tibesti', capital: 'Bardaï', offices: ['Bureau de Bardaï'] },
];
export const DIRECTORATES: Directorate[] = [
  {
    id: 'd1', name: 'Direction Générale des Douanes',
    services: [
      { id: 's1', name: 'Service du Personnel', units: ['Unité Recrutement', 'Unité Formation', 'Unité Carrières'] },
      { id: 's2', name: 'Service de la Législation', units: ['Unité Réglementation', 'Unité Contentieux'] },
      { id: 's3', name: 'Service Informatique', units: ['Unité Développement', 'Unité Infrastructure'] },
    ],
  },
  {
    id: 'd2', name: 'Direction des Opérations Douanières',
    services: [
      { id: 's4', name: 'Service du Dédouanement', units: ['Unité Import', 'Unité Export', 'Unité Transit'] },
      { id: 's5', name: 'Service de la Valeur', units: ['Unité Évaluation', 'Unité Contrôle'] },
    ],
  },
  {
    id: 'd3', name: 'Direction de la Surveillance',
    services: [
      { id: 's6', name: 'Service de Lutte contre la Fraude', units: ['Unité Enquêtes', 'Unité Renseignement'] },
      { id: 's7', name: 'Service des Brigades', units: ['Brigade Mobile', 'Brigade Fluviale'] },
    ],
  },
  {
    id: 'd4', name: 'Direction des Recettes et de la Comptabilité',
    services: [
      { id: 's8', name: 'Service de Recouvrement', units: ['Unité Perception', 'Unité Contentieux Fiscal'] },
      { id: 's9', name: 'Service Comptable', units: ['Unité Budget', 'Unité Audit'] },
    ],
  },
];
export const CATEGORIES = ['A', 'B', 'C'] as const;
export const RANKS: Record<string, string[]> = {
  A: ['Inspecteur Principal', 'Inspecteur Divisionnaire', 'Inspecteur'],
  B: ['Contrôleur Principal', 'Contrôleur Divisionnaire', 'Contrôleur'],
  C: ['Agent de Constatation Principal', 'Agent de Constatation', 'Préposé'],
};
export const GRADES = ['Grade Exceptionnel', '1er Grade', '2ème Grade', '3ème Grade', '4ème Grade'];
export const DEPARTMENTS = DIRECTORATES.flatMap(d => d.services.map(s => s.name));