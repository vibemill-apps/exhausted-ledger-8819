export interface LogEntry {
  id: string;
  medication: string;
  symptom: string;
  timestamp: string; // ISO date
  timeAfterDose: string; // e.g., "2 hours"
  severity: 'mild' | 'moderate' | 'severe';
  notes: string;
}

export const logs: LogEntry[] = [
  {
    id: '1',
    medication: 'Adderall XR',
    symptom: 'Headache',
    timestamp: '2025-03-10T10:00:00Z',
    timeAfterDose: '2 hours',
    severity: 'moderate',
    notes: 'Took 20mg at 8am. Dull headache started around 10am, lasted 1 hour.'
  },
  {
    id: '2',
    medication: 'Adderall XR',
    symptom: 'Dry mouth',
    timestamp: '2025-03-10T09:30:00Z',
    timeAfterDose: '1.5 hours',
    severity: 'mild',
    notes: 'Noticed dry mouth shortly after onset. Drank water.'
  },
  {
    id: '3',
    medication: 'Caffeine (200mg)',
    symptom: 'Anxiety',
    timestamp: '2025-03-10T14:00:00Z',
    timeAfterDose: '45 minutes',
    severity: 'moderate',
    notes: 'Drank coffee at 1:15pm. Felt jittery and anxious by 2pm.'
  },
  {
    id: '4',
    medication: 'Caffeine (200mg)',
    symptom: 'Improved mood',
    timestamp: '2025-03-11T08:00:00Z',
    timeAfterDose: '30 minutes',
    severity: 'mild',
    notes: 'Morning coffee helped focus and mood. No anxiety.'
  },
  {
    id: '5',
    medication: 'Birth control (Yaz)',
    symptom: 'Nausea',
    timestamp: '2025-03-11T09:00:00Z',
    timeAfterDose: '1 hour',
    severity: 'mild',
    notes: 'Took pill with breakfast. Slight nausea for 20 minutes.'
  },
  {
    id: '6',
    medication: 'Adderall XR',
    symptom: 'Headache',
    timestamp: '2025-03-11T10:30:00Z',
    timeAfterDose: '2.5 hours',
    severity: 'severe',
    notes: 'Same dose as before but headache was intense. Took ibuprofen.'
  },
  {
    id: '7',
    medication: 'Magnesium supplement',
    symptom: 'Better sleep',
    timestamp: '2025-03-12T07:00:00Z',
    timeAfterDose: '8 hours',
    severity: 'mild',
    notes: 'Took 400mg at night. Woke up feeling rested.'
  },
  {
    id: '8',
    medication: 'Adderall XR',
    symptom: 'Fatigue',
    timestamp: '2025-03-12T16:00:00Z',
    timeAfterDose: '8 hours',
    severity: 'moderate',
    notes: 'Crash in afternoon despite normal dose. Felt exhausted.'
  },
  {
    id: '9',
    medication: 'Caffeine (200mg)',
    symptom: 'Headache',
    timestamp: '2025-03-12T11:00:00Z',
    timeAfterDose: '2 hours',
    severity: 'mild',
    notes: 'Coffee at 9am. Mild headache by 11am, went away after lunch.'
  },
  {
    id: '10',
    medication: 'Birth control (Yaz)',
    symptom: 'Mood swings',
    timestamp: '2025-03-13T18:00:00Z',
    timeAfterDose: '10 hours',
    severity: 'moderate',
    notes: 'Felt irritable and emotional in the evening. Unusual.'
  },
  {
    id: '11',
    medication: 'Adderall XR',
    symptom: 'Increased focus',
    timestamp: '2025-03-13T09:00:00Z',
    timeAfterDose: '1 hour',
    severity: 'mild',
    notes: 'Good focus on 20mg. No side effects.'
  },
  {
    id: '12',
    medication: 'Caffeine (200mg)',
    symptom: 'Palpitations',
    timestamp: '2025-03-14T07:30:00Z',
    timeAfterDose: '45 minutes',
    severity: 'severe',
    notes: 'Heart racing after coffee on empty stomach. Lasted 30 min.'
  },
  {
    id: '13',
    medication: 'Adderall XR',
    symptom: 'Headache',
    timestamp: '2025-03-14T10:15:00Z',
    timeAfterDose: '2 hours 15 min',
    severity: 'moderate',
    notes: 'Another headache. Pattern seems consistent with Adderall.'
  },
  {
    id: '14',
    medication: 'Magnesium supplement',
    symptom: 'Digestive upset',
    timestamp: '2025-03-14T20:00:00Z',
    timeAfterDose: '2 hours',
    severity: 'mild',
    notes: 'Stomach discomfort after magnesium. Might need different form.'
  },
  {
    id: '15',
    medication: 'Birth control (Yaz)',
    symptom: 'Nausea',
    timestamp: '2025-03-15T08:30:00Z',
    timeAfterDose: '30 minutes',
    severity: 'mild',
    notes: 'Same as before. Nausea brief.'
  },
  {
    id: '16',
    medication: 'Caffeine (200mg)',
    symptom: 'Improved mood',
    timestamp: '2025-03-15T09:00:00Z',
    timeAfterDose: '30 minutes',
    severity: 'mild',
    notes: 'Mood lift on days without Adderall. Possible correlation.'
  },
  {
    id: '17',
    medication: 'Adderall XR',
    symptom: 'Insomnia',
    timestamp: '2025-03-15T23:00:00Z',
    timeAfterDose: '15 hours',
    severity: 'moderate',
    notes: 'Took dose at 8am, still awake at 11pm.'
  },
  {
    id: '18',
    medication: 'Adderall XR',
    symptom: 'Headache',
    timestamp: '2025-03-16T10:00:00Z',
    timeAfterDose: '2 hours',
    severity: 'moderate',
    notes: 'Third headache this week. Pattern confirmed.'
  },
  {
    id: '19',
    medication: 'Caffeine (200mg)',
    symptom: 'Headache',
    timestamp: '2025-03-16T12:00:00Z',
    timeAfterDose: '3 hours',
    severity: 'mild',
    notes: 'Headache after caffeine withdrawal? Not sure.'
  },
  {
    id: '20',
    medication: 'Birth control (Yaz)',
    symptom: 'No side effects',
    timestamp: '2025-03-16T08:00:00Z',
    timeAfterDose: '1 hour',
    severity: 'mild',
    notes: 'All good today.'
  },
];

export const medications = [...new Set(logs.map(l => l.medication))];
export const symptoms = [...new Set(logs.map(l => l.symptom))];
// tweak
// works
// works
