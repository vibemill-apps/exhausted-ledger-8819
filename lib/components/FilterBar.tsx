'use client';

interface FilterBarProps {
  medications: string[];
  symptoms: string[];
  selectedMedication: string;
  selectedSymptom: string;
  searchQuery: string;
  sortDir: 'asc' | 'desc';
  onMedicationChange: (val: string) => void;
  onSymptomChange: (val: string) => void;
  onSearchChange: (val: string) => void;
  onSortToggle: () => void;
}

export default function FilterBar({
  medications,
  symptoms,
  selectedMedication,
  selectedSymptom,
  searchQuery,
  sortDir,
  onMedicationChange,
  onSymptomChange,
  onSearchChange,
  onSortToggle,
}: FilterBarProps) {
  return (
    <div className="flex flex-wrap gap-3 items-center mb-6">
      {/* Search */}
      <input
        type="text"
        placeholder="Search notes, meds, symptoms…"
        className="border border-gray-300 rounded-lg px-3 py-2 text-sm w-64 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      {/* Medication filter */}
      <select
        className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
        value={selectedMedication}
        onChange={(e) => onMedicationChange(e.target.value)}
      >
        <option value="">All medications</option>
        {medications.map((med) => (
          <option key={med} value={med}>{med}</option>
        ))}
      </select>

      {/* Symptom filter */}
      <select
        className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
        value={selectedSymptom}
        onChange={(e) => onSymptomChange(e.target.value)}
      >
        <option value="">All symptoms</option>
        {symptoms.map((sym) => (
          <option key={sym} value={sym}>{sym}</option>
        ))}
      </select>

      {/* Sort toggle */}
      <button
        onClick={onSortToggle}
        className="border border-gray-300 rounded-lg px-3 py-2 text-sm bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-indigo-400"
      >
        Sort by date {sortDir === 'asc' ? '↑' : '↓'}
      </button>
    </div>
  );
}
