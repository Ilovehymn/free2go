import { Law } from '../types';

export interface LawSection {
  title: string;
  laws: Law[];
  lastSynced?: string;
}

// Mock Database State
const US_STATES = [
  'Alabama', 'Alaska', 'Arizona', 'Arkansas', 'California', 'Colorado', 'Connecticut', 'Delaware', 'Florida', 'Georgia',
  'Hawaii', 'Idaho', 'Illinois', 'Indiana', 'Iowa', 'Kansas', 'Kentucky', 'Louisiana', 'Maine', 'Maryland',
  'Massachusetts', 'Michigan', 'Minnesota', 'Mississippi', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Jersey',
  'New Mexico', 'New York', 'North Carolina', 'North Dakota', 'Ohio', 'Oklahoma', 'Oregon', 'Pennsylvania', 'Rhode Island', 'South Carolina',
  'South Dakota', 'Tennessee', 'Texas', 'Utah', 'Vermont', 'Virginia', 'Washington', 'West Virginia', 'Wisconsin', 'Wyoming'
];

// Categorization for automated generation
const STOP_ID_STATES = ['Alabama', 'Arizona', 'Arkansas', 'Colorado', 'Delaware', 'Florida', 'Georgia', 'Illinois', 'Indiana', 'Kansas', 'Kentucky', 'Louisiana', 'Missouri', 'Montana', 'Nebraska', 'Nevada', 'New Hampshire', 'New Mexico', 'New York', 'North Dakota', 'Ohio', 'Rhode Island', 'Utah', 'Vermont', 'Wisconsin'];
const TWO_PARTY_STATES = ['California', 'Connecticut', 'Florida', 'Illinois', 'Maryland', 'Massachusetts', 'Montana', 'New Hampshire', 'Pennsylvania', 'Washington'];

// Static Federal Data
const FEDERAL_LAWS: Law[] = [
  { id: 'f1', title: 'Fourth Amendment', jurisdiction: 'Federal', summary: 'Protects against unreasonable searches and seizures. Police generally need a warrant or probable cause.', citation: 'U.S. Const. amend. IV', lastUpdated: '2025-01-01', verified: true },
  { id: 'f2', title: 'Fifth Amendment', jurisdiction: 'Federal', summary: 'Right to remain silent. You cannot be compelled to be a witness against yourself.', citation: 'U.S. Const. amend. V', lastUpdated: '2025-01-01', verified: true },
  { id: 'f3', title: 'Terry v. Ohio', jurisdiction: 'Federal', summary: 'Police can only "stop and frisk" if they have reasonable suspicion you are armed and dangerous.', citation: '392 U.S. 1 (1968)', lastUpdated: '2025-01-15', verified: true },
  { id: 'f4', title: 'Penn v. Mimms', jurisdiction: 'Federal', summary: 'Officers can order a driver out of a vehicle during a lawful traffic stop for safety.', citation: '434 U.S. 106 (1977)', lastUpdated: '2025-02-10', verified: true },
  { id: 'f5', title: 'Filming Police', jurisdiction: 'Federal', summary: 'You have a First Amendment right to record police in public, as long as you do not interfere.', citation: 'Glik v. Cunniffe (1st Cir)', lastUpdated: '2025-03-01', verified: true }
];

// Custom State Overrides
const CUSTOM_STATE_LAWS: Record<string, Law[]> = {
  'California': [
    { id: 'ca1', title: 'Right to Record', jurisdiction: 'State', summary: 'Civilians can record police. SB 411 specifically prohibits police from interfering simply because you are recording.', citation: 'SB 411 / Penal Code 148(g)', lastUpdated: '2025-04-12', verified: true },
    { id: 'ca2', title: 'Stop Identification', jurisdiction: 'State', summary: 'California is NOT a "stop and identify" state. You do not have to ID unless arrested or driving.', citation: 'Hiibel v. Nevada (Context)', lastUpdated: '2025-01-20', verified: true },
    { id: 'ca3', title: 'Vehicle Searches', jurisdiction: 'State', summary: 'Police cannot search your vehicle solely based on the smell of marijuana without other evidence of a crime.', citation: 'Prop 64 / Case Law', lastUpdated: '2025-03-15', verified: true }
  ],
  'Texas': [
    { id: 'tx1', title: 'Failure to ID', jurisdiction: 'State', summary: 'You must provide ID only if you are lawfully arrested. If detained, you do not have to ID, but giving a false name is a crime.', citation: 'TX Penal Code 38.02', lastUpdated: '2025-02-28', verified: true },
    { id: 'tx2', title: 'Constitutional Carry', jurisdiction: 'State', summary: 'Generally allows open/concealed carry of handguns without a license (21+), but you must not be intoxicated or a prohibited person.', citation: 'TX HB 1927', lastUpdated: '2025-01-10', verified: true }
  ],
  'New York': [
    { id: 'ny1', title: 'Stop & Frisk', jurisdiction: 'State', summary: 'Strict limitations on stop and frisk practices. Requires clear reasonable suspicion, not just hunches.', citation: 'Floyd v. City of NY', lastUpdated: '2025-03-05', verified: true },
    { id: 'ny2', title: 'Right to Know Act', jurisdiction: 'State', summary: 'Officers must identify themselves (name/rank/command) and explain the reason for interaction in many non-emergency situations.', citation: 'NYC Admin Code', lastUpdated: '2025-04-01', verified: true }
  ]
};

// Local Ordinances
const LOCAL_LAWS: Record<string, Law[]> = {
  'Cook County (IL)': [
    { id: 'cook1', title: 'Sanctuary Policy', jurisdiction: 'County', summary: 'Limits local police cooperation with federal immigration enforcement.', citation: 'County Ordinance', lastUpdated: '2025-01-05', verified: true }
  ],
  'New York City (NY)': [
    { id: 'nyc1', title: 'Right to Know Act', jurisdiction: 'County', summary: 'Officers must identify themselves (name, rank, command) and explain the reason for the stop in most non-emergency encounters.', citation: 'NYC Admin Code', lastUpdated: '2025-03-10', verified: true },
    { id: 'nyc2', title: 'Chokehold Ban', jurisdiction: 'County', summary: 'It is a crime for an officer to restrain someone in a way that restricts their diaphragm or neck.', citation: 'Admin Code 10-181', lastUpdated: '2025-02-15', verified: true }
  ],
  'Los Angeles (CA)': [
    { id: 'la1', title: 'Right to Record', jurisdiction: 'County', summary: 'LAPD officers must allow civilians to record from a reasonable distance, time, and place.', citation: 'LAPD Order', lastUpdated: '2025-04-20', verified: true },
    { id: 'la2', title: 'Pretext Stops', jurisdiction: 'County', summary: 'LAPD policy limits pretextual stops for minor equipment violations unless there is a public safety risk.', citation: 'LAPD Manual', lastUpdated: '2025-03-22', verified: true }
  ],
  'San Francisco (CA)': [
    { id: 'sf1', title: 'De-escalation', jurisdiction: 'County', summary: 'Officers are required to use de-escalation techniques (time, distance, cover) whenever possible before using force.', citation: 'SFPD DGO 5.01', lastUpdated: '2025-01-30', verified: true }
  ],
  'Harris County (TX)': [
    { id: 'hc1', title: 'Misdemeanor Bail', jurisdiction: 'County', summary: 'Most misdemeanor defendants are entitled to release on personal bond rather than cash bail.', citation: 'ODonnell Decree', lastUpdated: '2025-02-05', verified: true }
  ],
  'Seattle (WA)': [
    { id: 'sea1', title: 'Terry Stops', jurisdiction: 'County', summary: 'Officers must document the specific reasonable suspicion for every Terry stop.', citation: 'SPD Manual 6.220', lastUpdated: '2025-03-12', verified: true }
  ],
  'Miami-Dade (FL)': [
    { id: 'mia1', title: 'Civil Citations', jurisdiction: 'County', summary: 'Officers have discretion to issue civil citations instead of arrest for certain minor misdemeanors (e.g., marijuana possession).', citation: 'Civil Citation Program', lastUpdated: '2025-04-05', verified: true }
  ]
};

// Database Service Definition
export const LawDatabase = {
  
  getStates: () => US_STATES,
  
  getLocalities: () => Object.keys(LOCAL_LAWS),

  /**
   * Generates or fetches laws for a given state.
   * Logic: Checks custom overrides first, then generates standard laws based on state category (Stop ID, Two-party).
   */
  getStateLaws: (stateName: string): Law[] => {
    if (CUSTOM_STATE_LAWS[stateName]) {
      return CUSTOM_STATE_LAWS[stateName];
    }

    const laws: Law[] = [];
    const idPrefix = stateName.toLowerCase().replace(/\s/g, '');
    const today = new Date().toISOString().split('T')[0];

    // 1. Identification Law Generation
    if (STOP_ID_STATES.includes(stateName)) {
      laws.push({
        id: `${idPrefix}-id`,
        title: 'Stop & Identify Statute',
        jurisdiction: 'State',
        summary: 'Police may demand your name and address if they reasonably suspect you of a crime. In this state, you can be arrested for refusing to identify yourself during a lawful detention.',
        citation: `${stateName} Code (Stop & ID)`,
        lastUpdated: today,
        verified: true
      });
    } else {
      laws.push({
        id: `${idPrefix}-id`,
        title: 'Failure to Identify',
        jurisdiction: 'State',
        summary: 'You are generally NOT required to provide ID unless you are being lawfully arrested or driving a vehicle. Mere detention does not typically require ID.',
        citation: `${stateName} Case Law`,
        lastUpdated: today,
        verified: true
      });
    }

    // 2. Recording Law Generation
    if (TWO_PARTY_STATES.includes(stateName)) {
      laws.push({
        id: `${idPrefix}-rec`,
        title: 'Recording Police (Two-Party)',
        jurisdiction: 'State',
        summary: 'This is a "Two-Party Consent" state, but courts generally rule that recording on-duty police in public is allowed under the First Amendment. Do not interfere physically.',
        citation: 'First Amendment / Circuit Courts',
        lastUpdated: today,
        verified: true
      });
    } else {
      laws.push({
        id: `${idPrefix}-rec`,
        title: 'Right to Record',
        jurisdiction: 'State',
        summary: 'You have a First Amendment right to record police officers in public spaces as long as you do not physically interfere with their duties.',
        citation: 'First Amendment',
        lastUpdated: today,
        verified: true
      });
    }

    // 3. Firearm/Carry Placeholder
    laws.push({
      id: `${idPrefix}-carry`,
      title: 'Duty to Inform (Firearm)',
      jurisdiction: 'State',
      summary: 'Check specific local codes. Some states require immediate disclosure of a concealed firearm upon contact with law enforcement.',
      citation: `${stateName} Penal Code`,
      lastUpdated: today,
      verified: false
    });

    return laws;
  },

  getLocalLaws: (localityName: string): Law[] => {
    return LOCAL_LAWS[localityName] || [];
  },

  getFederalLaws: () => FEDERAL_LAWS,

  /**
   * Simulates a sync with the cloud database.
   * In a real app, this would fetch from an API (Supabase/Firebase).
   */
  sync: async (): Promise<{ updatedCount: number }> => {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve({ updatedCount: Math.floor(Math.random() * 3) });
      }, 1500); // 1.5s simulated delay
    });
  }
};
