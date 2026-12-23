import { useNavigate } from 'react-router-dom';
import Screen from '../../components/Screen';
import ScreenHeader from '../../components/ScreenHeader';
import ProviderCard from '../care/ProviderCard';
import { SearchIcon, FilterIcon, ChevronDownIcon } from '../../components/Icons';
import { salons } from '../../data/mockData';

function FilterChip({ label, withChevron }) {
  return (
    <button
      type="button"
      className="shrink-0 flex items-center gap-1 bg-white shadow-card rounded-xl border border-black/[0.045] px-3.5 py-2 text-[10px] font-medium text-ink"
    >
      {label}
      {withChevron && <ChevronDownIcon className="size-2.5" />}
    </button>
  );
}

export default function NearbySalons() {
  const navigate = useNavigate();
  const [, ...nearby] = salons;

  return (
    <Screen>
      <ScreenHeader title="Grooming" size="md" onBack={() => navigate('/care/grooming')} />

      <div className="px-6 mt-1">
        <div className="flex items-center gap-2 bg-white rounded-xl shadow-card border border-black/[0.045] px-3.5 py-2.5">
          <SearchIcon className="size-4 text-muted" />
          <input
            type="text"
            placeholder="Search Grooming Salon"
            className="flex-1 text-xs text-ink outline-none bg-transparent placeholder:text-muted"
          />
        </div>
      </div>

      <div className="px-6 mt-3 flex items-center gap-2 overflow-x-auto no-scrollbar">
        <FilterIcon className="size-3.5 text-ink shrink-0" />
        <FilterChip label="Sort by" withChevron />
        <FilterChip label="Open now" />
        <FilterChip label="Top rated" />
        <FilterChip label="Services" withChevron />
      </div>

      <div className="px-6 mt-4 pb-4 flex flex-col gap-3">
        {nearby.map((salon) => (
          <ProviderCard key={salon.id} provider={salon} onClick={() => navigate(`/grooming/salons/${salon.id}`)} />
        ))}
      </div>
    </Screen>
  );
}
