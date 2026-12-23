import Screen from '../../components/Screen';
import ScreenHeader from '../../components/ScreenHeader';
import AppointmentCard from './AppointmentCard';
import { FilterIcon, ChevronDownIcon } from '../../components/Icons';
import { appointments } from '../../data/mockData';

function FilterPill({ label }) {
  return (
    <button
      type="button"
      className="flex items-center gap-1 bg-white shadow-card rounded-xl border border-black/[0.045] px-3.5 py-2 text-[10px] font-medium text-ink"
    >
      {label}
      <ChevronDownIcon className="size-2.5" />
    </button>
  );
}

export default function CareUpcomingAppointments() {
  const upcoming = appointments.filter((a) => a.type !== 'walk');

  return (
    <Screen>
      <ScreenHeader title="Upcoming Appointments" size="md" />
      <div className="px-6 -mt-1 flex items-center gap-2">
        <FilterIcon className="size-3.5 text-ink shrink-0" />
        <FilterPill label="Appointments Type" />
        <FilterPill label="Pet" />
      </div>
      <div className="px-6 mt-4 pb-4 flex flex-col gap-3">
        {upcoming.map((appt) => (
          <AppointmentCard key={appt.id} appointment={appt} showCall={false} />
        ))}
      </div>
    </Screen>
  );
}
