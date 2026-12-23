import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import Screen from '../../components/Screen';
import ScreenHeader from '../../components/ScreenHeader';
import { SyringeIcon, ClipboardIcon, ScissorsIcon } from '../../components/Icons';
import { pets, medicalHistory } from '../../data/mockData';

const categoryIcons = {
  Vaccine: SyringeIcon,
  Checkup: ClipboardIcon,
  Surgery: ScissorsIcon,
};

function FilterChip({ category, active, onClick }) {
  const Icon = categoryIcons[category];
  return (
    <button
      type="button"
      onClick={onClick}
      className={`flex items-center gap-1 text-[10px] font-medium rounded px-2 py-1 shrink-0 ${
        active ? 'bg-primary text-white' : 'bg-primary-tint text-primary'
      }`}
    >
      <Icon className="size-3" />
      {category}
    </button>
  );
}

function CategoryBadge({ category }) {
  const Icon = categoryIcons[category];
  return (
    <span className="flex items-center gap-1 bg-primary-tint text-primary text-[10px] font-medium rounded px-2 py-1 shrink-0">
      <Icon className="size-3" />
      {category}
    </span>
  );
}

export default function MedicalHistory() {
  const navigate = useNavigate();
  const { petId } = useParams();
  const pet = pets.find((p) => p.id === petId) || pets[0];
  const history = medicalHistory[pet.id];
  const [filter, setFilter] = useState(null);

  const records = [
    ...history.vaccinations.map((v) => ({ id: `vac-${v.name}`, title: v.name, date: v.date, category: 'Vaccine' })),
    ...history.visits.map((v) => ({
      id: `visit-${v.id}`,
      title: v.title,
      date: v.date,
      category: v.title.toLowerCase().includes('surg') ? 'Surgery' : 'Checkup',
    })),
  ];
  const filtered = filter ? records.filter((r) => r.category === filter) : records;

  return (
    <Screen>
      <ScreenHeader title="Medical History" size="md" onBack={() => navigate(`/profile/${pet.id}`)} />
      <div className="px-6 -mt-1 flex items-center gap-2">
        {Object.keys(categoryIcons).map((cat) => (
          <FilterChip key={cat} category={cat} active={filter === cat} onClick={() => setFilter(filter === cat ? null : cat)} />
        ))}
      </div>

      <div className="px-6 mt-4 pb-4 flex flex-col gap-3">
        {filtered.map((r) => (
          <div key={r.id} className="bg-white rounded-xl shadow-card border border-black/[0.045] overflow-hidden flex">
            <span className="w-1 bg-primary shrink-0" />
            <div className="flex-1 p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-medium text-ink">{r.title}</p>
                <p className="text-[10px] text-muted mt-0.5">{r.date}</p>
              </div>
              <CategoryBadge category={r.category} />
            </div>
          </div>
        ))}
        {filtered.length === 0 && <p className="text-xs text-muted text-center mt-6">No records in this category.</p>}
      </div>
    </Screen>
  );
}
