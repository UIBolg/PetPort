import { useNavigate, useParams } from 'react-router-dom';
import Screen from '../../components/Screen';
import { PlusIcon, EditIcon, ChevronRightIcon } from '../../components/Icons';
import { pets, reminders, medicalHistory } from '../../data/mockData';

function InfoTile({ label, value }) {
  return (
    <div className="bg-primary-tint rounded-xl shadow-card border border-black/[0.045] px-4 py-3.5">
      <p className="text-xs font-medium text-ink">{label}</p>
      <p className="text-[10px] text-ink mt-1.5">{value}</p>
    </div>
  );
}

function ActivityRing({ percent }) {
  const r = 28;
  const c = 2 * Math.PI * r;
  const offset = c - (percent / 100) * c;
  return (
    <svg viewBox="0 0 70 70" className="size-[70px]">
      <circle cx="35" cy="35" r={r} fill="none" stroke="var(--color-primary-soft)" strokeWidth="7" />
      <circle
        cx="35"
        cy="35"
        r={r}
        fill="none"
        stroke="var(--color-success)"
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray={c}
        strokeDashoffset={offset}
        transform="rotate(-90 35 35)"
      />
      <text x="35" y="39" textAnchor="middle" className="fill-[var(--color-success)] text-[12px] font-bold">
        {percent}%
      </text>
    </svg>
  );
}

export default function PetDashboard() {
  const navigate = useNavigate();
  const { petId } = useParams();
  const pet = pets.find((p) => p.id === petId) || pets[0];
  const history = medicalHistory[pet.id];
  const petReminders = reminders.filter((r) => r.petId === pet.id);
  const noAllergies = history.allergies.length === 0 || history.allergies[0] === 'None known';
  const weightBars = pet.weightTrend ?? [40, 55, 70, 60, 45, 85];

  return (
    <Screen>
      <div className="px-6 pt-4">
        <h1 className="text-xl font-medium text-ink">Profile</h1>
      </div>

      <div className="px-6 mt-4 flex items-center gap-4">
        {pets.map((p) => (
          <button
            key={p.id}
            type="button"
            onClick={() => navigate(`/profile/${p.id}`)}
            className={`rounded-full ${p.id === pet.id ? 'p-[2px] opacity-100' : 'opacity-70'}`}
            style={p.id === pet.id ? { background: 'var(--gradient-primary)' } : undefined}
          >
            <img
              src={p.avatar}
              alt={p.name}
              className={`size-12 rounded-full object-cover block ${p.id === pet.id ? 'ring-2 ring-card' : ''}`}
            />
          </button>
        ))}
        <span className="size-5 rounded-full border border-muted text-muted flex items-center justify-center shrink-0">
          <PlusIcon className="size-3" />
        </span>
      </div>

      <div className="px-6 mt-5 flex items-center justify-between">
        <h2 className="text-sm font-medium text-ink">Basic Information</h2>
        <span className="flex items-center gap-1 text-[10px] font-medium text-primary">
          <EditIcon className="size-3" />
          Edit
        </span>
      </div>
      <div className="px-6 mt-2 grid grid-cols-2 gap-3">
        <InfoTile label="Name" value={pet.name} />
        <InfoTile label="Breed" value={pet.breed} />
        <InfoTile label="Gender" value={pet.gender} />
        <InfoTile label="Age" value={`${pet.age} \u00b7 ${pet.birthdate}`} />
      </div>

      <div className="px-6 mt-3 grid grid-cols-2 gap-3">
        <div className="bg-primary-tint rounded-xl shadow-card border border-black/[0.045] p-4 flex flex-col items-center">
          <p className="text-xs font-medium text-ink self-start">Activity Level</p>
          <ActivityRing percent={pet.activityPercent} />
          <p className="text-[10px] font-medium text-ink mt-1">{pet.stepsToday} Steps Today</p>
        </div>
        <div className="bg-primary-tint rounded-xl shadow-card border border-black/[0.045] p-4">
          <p className="text-xs font-medium text-ink">
            Weight <span className="font-bold">{pet.weight}</span>
          </p>
          <div className="flex items-end gap-1.5 h-16 mt-3">
            {weightBars.map((h, i) => (
              <span
                key={i}
                className={`flex-1 rounded-sm ${i === weightBars.length - 1 ? 'bg-primary' : 'bg-primary-soft'}`}
                style={{ height: `${h}%` }}
              />
            ))}
          </div>
          <p className="text-[10px] font-medium mt-2">
            <span style={{ color: 'var(--color-success)' }}>{pet.weightChange}</span>{' '}
            <span className="text-ink">Last month</span>
          </p>
        </div>
      </div>

      <div className="px-6 mt-5 flex items-center justify-between">
        <h2 className="text-sm font-medium text-ink">Reminders</h2>
        <button
          type="button"
          onClick={() => navigate('/calendar')}
          className="flex items-center gap-0.5 text-[10px] font-medium text-primary"
        >
          View All
          <ChevronRightIcon className="size-3" />
        </button>
      </div>
      <div className="px-6 mt-2 flex flex-col gap-2">
        {petReminders.length === 0 && <p className="text-xs text-muted">No reminders set.</p>}
        {petReminders.map((r) => (
          <div key={r.id} className="bg-card rounded-xl shadow-card border border-black/[0.045] p-4 flex items-center gap-3">
            <span className="size-6 rounded-full bg-primary-tint shrink-0" />
            <div>
              <p className="text-sm font-medium text-ink">{r.title}</p>
              <p className="text-xs text-muted mt-0.5">{r.time}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="px-6 mt-5 pb-4">
        <h2 className="text-sm font-medium text-ink mb-2">Health Information</h2>
        <button
          type="button"
          onClick={() => navigate(`/profile/${pet.id}/medical`)}
          className="w-full bg-card rounded-xl shadow-card border border-black/[0.045] px-4 py-3 flex items-center justify-between text-left"
        >
          <span className="text-xs font-medium text-ink">Medical History</span>
          <span className="flex items-center gap-0.5 text-[10px] font-medium text-primary">
            View All
            <ChevronRightIcon className="size-3" />
          </span>
        </button>

        <div className="bg-card rounded-xl shadow-card border border-black/[0.045] px-4 py-3 mt-2">
          <p className="text-xs font-medium text-ink mb-2">Allergies</p>
          <div className="flex flex-wrap gap-2">
            {noAllergies ? (
              <span className="text-[10px] text-muted">None known</span>
            ) : (
              history.allergies.map((a) => (
                <span key={a} className="text-[10px] font-medium text-ink bg-primary-tint rounded px-2.5 py-1">
                  {a}
                </span>
              ))
            )}
          </div>
        </div>
      </div>
    </Screen>
  );
}
