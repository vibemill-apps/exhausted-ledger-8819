import { LogEntry } from '@/lib/data';
import { formatDate, formatTime, getSeverityColor } from '@/lib/utils';

export default function Card({ entry }: { entry: LogEntry }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm hover:shadow-md transition-shadow flex flex-col">
      <div className="flex items-start justify-between mb-2">
        <h3 className="text-sm font-semibold text-gray-900 leading-tight">
          {entry.medication} — {entry.symptom}
        </h3>
        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${getSeverityColor(entry.severity)}`}>
          {entry.severity}
        </span>
      </div>
      <p className="text-xs text-gray-600 mb-3 line-clamp-3">{entry.notes}</p>
      <div className="mt-auto flex items-center justify-between text-xs text-gray-400">
        <span>{formatDate(entry.timestamp)}</span>
        <span>{entry.timeAfterDose} after dose</span>
      </div>
      <div className="text-[10px] text-gray-300 mt-1">Student log</div>
    </div>
  );
}
