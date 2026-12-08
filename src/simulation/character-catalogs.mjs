import {CATALOG_VERSION} from './characters.mjs';

function freeze(value) {
  if (value && typeof value === 'object') { Object.values(value).forEach(freeze); Object.freeze(value); }
  return value;
}
// MEC-002 r10: scenario parameters, not observed salaries or real legal requirements.
const educationRows = [
  ['lowerSecondary', 'Licenza media', 3, 'basic', [10,20,10,20,5,5,20,5,0,20]],
  ['academicDiploma', 'Diploma liceale', 5, 'diploma', [10,35,10,25,10,10,30,15,5,40]],
  ['technicalDiploma', 'Diploma tecnico', 5, 'diploma', [10,15,10,60,25,10,20,35,0,65]],
  ['vocationalDiploma', 'Diploma professionale', 5, 'diploma', [15,15,20,60,15,5,20,30,0,40]],
  ['economics', 'Economia', 3, 'degree', [25,25,40,45,100,25,30,75,10,80]],
  ['law', 'Giurisprudenza', 5, 'degree', [20,65,70,35,25,100,50,60,25,70]],
  ['politicalScience', 'Scienze politiche', 3, 'degree', [40,55,60,35,55,75,60,40,80,75]],
  ['engineering', 'Ingegneria', 3, 'degree', [20,15,20,75,30,10,20,35,0,95]],
  ['communication', 'Comunicazione', 3, 'degree', [30,80,40,50,15,15,100,25,15,55]],
  ['medicine', 'Medicina', 6, 'degree', [30,25,25,65,10,10,45,25,0,85]],
  ['nursing', 'Infermieristica', 3, 'degree', [25,25,25,70,10,15,55,25,0,60]],
  ['computerScience', 'Informatica', 3, 'degree', [15,10,15,60,10,5,20,20,0,95]],
  ['humanities', 'Lettere e filosofia', 3, 'degree', [20,75,35,35,10,20,70,15,10,80]],
  ['sociology', 'Sociologia', 3, 'degree', [30,50,40,40,30,30,65,20,25,80]],
  ['internationalRelations', 'Relazioni internazionali', 3, 'degree', [30,55,85,45,40,65,65,35,100,80]],
  ['management', 'Management', 3, 'degree', [90,45,70,90,75,20,55,95,20,80]],
];
export const EDUCATION = freeze(Object.fromEntries(educationRows.map(([id,label,years,level,relevance]) => [id, {id,label,years,level,relevance}])));
const professionRows = [
  ['student','Studente',0,30,[10,30,10,30,10,10,30,10,5,45]],
  ['worker','Operaio',1300,40,[15,10,20,40,10,5,15,10,0,20]],
  ['technician','Tecnico specializzato',1550,40,[25,15,25,65,20,15,20,30,0,60]],
  ['engineer','Ingegnere',1850,40,[35,25,35,75,35,15,30,45,5,90]],
  ['industrialExecutive','Dirigente industriale',3500,45,[85,55,80,95,80,30,60,90,25,85]],
  ['merchant','Commerciante',1500,45,[35,40,75,60,65,15,65,55,5,45]],
  ['entrepreneur','Imprenditore',2500,50,[80,55,85,85,90,35,65,90,25,85]],
  ['manager','Manager',2500,45,[90,45,80,95,65,10,60,85,20,80]],
  ['administrativeClerk','Impiegato amministrativo',1350,40,[15,15,25,65,40,30,25,85,0,40]],
  ['publicOfficial','Funzionario pubblico',1700,36,[40,30,50,70,45,80,35,100,15,70]],
  ['publicExecutive','Dirigente pubblico',3000,40,[85,55,80,90,65,80,65,100,30,85]],
  ['lawyer','Avvocato',1800,45,[25,75,85,35,20,100,50,35,10,65]],
  ['legalConsultant','Consulente legale',1600,40,[25,50,75,40,25,95,45,50,15,75]],
  ['economist','Economista',1800,40,[20,35,45,40,100,25,40,70,20,90]],
  ['accountant','Commercialista',1800,40,[20,25,50,65,95,70,35,95,5,75]],
  ['bankClerk','Impiegato bancario',1550,40,[20,30,50,45,80,30,50,60,5,45]],
  ['financialAdvisor','Consulente finanziario',1800,40,[25,50,75,55,95,40,65,55,10,80]],
  ['journalist','Giornalista',1400,40,[25,85,55,45,30,35,100,20,35,80]],
  ['pressOfficer','Addetto stampa',1450,40,[20,55,50,60,15,25,95,30,25,65]],
  ['communicationSpecialist','Specialista comunicazione',1650,40,[45,65,60,75,35,20,100,40,20,80]],
  ['teacher','Insegnante',1450,36,[60,90,35,60,20,10,85,35,10,50]],
  ['professor','Professore universitario',2500,40,[65,95,40,70,35,20,90,45,25,85]],
  ['doctor','Medico',2700,40,[50,45,35,65,20,20,65,45,5,80]],
  ['nurse','Infermiere',1500,38,[35,30,35,70,10,15,60,30,0,55]],
  ['itSpecialist','Informatico',1750,40,[20,15,25,65,15,5,25,30,0,95]],
  ['designer','Designer',1450,40,[25,35,45,55,20,5,80,25,5,65]],
  ['farmer','Agricoltore',1200,45,[30,20,40,70,55,15,25,50,0,45]],
  ['unionOfficial','Sindacalista',1500,40,[75,85,95,80,50,60,80,35,10,60]],
  ['socialWorker','Operatore sociale',1250,38,[40,50,60,55,20,30,75,35,10,50]],
  ['unemployed','Disoccupato',0,0,[0,0,0,0,0,0,0,0,0,0]],
];
export const PROFESSIONS = freeze(Object.fromEntries(professionRows.map(([id,label,monthlyBaseEuros,fullTimeHours,relevance]) => [id, {id,label,monthlyBaseCents: monthlyBaseEuros * 100,fullTimeHours,relevance,producesPractice: !['student','unemployed'].includes(id)}])));
export const POLITICAL_PRACTICE = freeze({
  member: {hours:2, relevance:[15,20,20,30,10,15,25,10,0,15]},
  activist: {hours:8, relevance:[45,65,45,75,15,25,80,25,5,35]},
  organizer: {hours:12, relevance:[75,50,65,95,30,35,65,75,10,55]},
  leaderPartTime: {hours:20, relevance:[95,80,90,85,45,65,85,70,35,85]},
  leaderFullTime: {hours:40, relevance:[95,80,90,85,45,65,85,70,35,85]},
});
export const TRAINING = freeze({
  core: {quality:0.70, hours:40}, mastersDegree: {quality:0.70, hours:40, months:24},
  master: {quality:0.70, hours:40, months:12}, doctorate: {quality:0.85, hours:40, months:36},
  course: {quality:0.70, hours:20}, selfStudy: {quality:0.50, hours:5},
  qualification: {quality:0.85, hours:30},
});
export const QUALIFICATIONS = freeze({
  lawyer: {educationId:'law', months:18}, accountant: {educationId:'economics', months:18},
  financialAdvisor: {educationId:'economics', months:6}, teacher: {educationId:null, months:12},
  doctor: {educationId:'medicine', months:0}, nurse: {educationId:'nursing', months:0},
  technician: {educationId:'engineering', months:6, course:true},
  socialWorker: {educationId:'sociology', months:6, course:true},
  pressOfficer: {educationId:'communication', months:6, course:true},
});
export const CHARACTER_CATALOG = freeze({version:CATALOG_VERSION, education:EDUCATION, professions:PROFESSIONS, politicalPractice:POLITICAL_PRACTICE, training:TRAINING, qualifications:QUALIFICATIONS});
