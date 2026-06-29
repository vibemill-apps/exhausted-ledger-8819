'use client';

import { useState, useMemo } from 'react';
import { logs, medications, symptoms, LogEntry } from '@/lib/data';
import Card from '@/lib/components/Card';
import FilterBar from '@/lib/components/FilterBar';

export default function HomePage() {
  const [selectedMedication, setSelectedMedication] = useState('');
  const [selectedSymptom, setSelectedSymptom] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortDir, setSortDir] = useState<'asc' | 'desc'>('desc');
  const [visibleCount, setVisibleCount] = useState(12);

  const filtered = useMemo(() => {
    let result = [...logs];

    if (selectedMedication) {
      result = result.filter((l) => l.medication === selectedMedication);
    }
    if (selectedSymptom) {
      result = result.filter((l) => l.symptom === selectedSymptom);
    }
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (l) =>
          l.medication.toLowerCase().includes(q) ||
          l.symptom.toLowerCase().includes(q) ||
          l.notes.toLowerCase().includes(q) ||
          l.timeAfterDose.toLowerCase().includes(q)
      );
    }

    result.sort((a, b) => {
      const da = new Date(a.timestamp).getTime();
      const db = new Date(b.timestamp).getTime();
      return sortDir === 'asc' ? da - db : db - da;
    });

    return result;
  }, [selectedMedication, selectedSymptom, searchQuery, sortDir]);

  const visibleLogs = filtered.slice(0, visibleCount);
  const hasMore = visibleCount < filtered.length;

  return (
    <main className="max-w-7xl mx-auto px-3 py-6">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">
          Medication Side Effect Tracker
        </h1>
        <p className="text-sm text-gray-500 mt-1">
          Track daily medications and physical/mental side effects to surface patterns.
        </p>
      </header>

      <FilterBar
        medications={medications}
        symptoms={symptoms}
        selectedMedication={selectedMedication}
        selectedSymptom={selectedSymptom}
        searchQuery={searchQuery}
        sortDir={sortDir}
        onMedicationChange={setSelectedMedication}
        onSymptomChange={setSelectedSymptom}
        onSearchChange={setSearchQuery}
        onSortToggle={() => setSortDir((d) => (d === 'asc' ? 'desc' : 'asc'))}
      />

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {visibleLogs.map((entry) => (
          <Card key={entry.id} entry={entry} />
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="text-center text-gray-400 mt-10">No logs match your filters.</p>
      )}

      {hasMore && (
        <div className="flex justify-center mt-8">
          <button
            onClick={() => setVisibleCount((c) => c + 8)}
            className="px-6 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors text-sm"
          >
            Load more ({filtered.length - visibleCount} remaining)
          </button>
        </div>
      )}
    </main>
  );
}
// hmm
