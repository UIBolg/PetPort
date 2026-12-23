import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Screen from '../components/Screen';
import {
  BellIcon,
  SyringeIcon,
  PillIcon,
  ScissorsIcon,
  PlusIcon,
  CalendarIcon,
  ClockIcon,
  LocationIcon,
  ArrowRightIcon,
  SparkleIcon,
  CheckIcon,
} from '../components/Icons';
import { pets, appointments, reminders, dailyActivity, lastOrder } from '../data/mockData';
import { useAppState } from '../context/AppState';

function formatDate(isoDate) {
  return new Date(`${isoDate}T00:00:00`).toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function Dashboard() {
  const navigate = useNavigate();
  const { setSelectedPetId, addToCart } = useAppState();
  const [doneReminders, setDoneReminders] = useState([]);
  const nextAppointment = appointments[0];
  const nextPet = pets.find((p) => p.id === nextAppointment.petId);

  return (
    <Screen>
      <div className="px-6 pt-2 pb-6">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-medium text-ink">Hi pets owner 🐶</h1>
          <button type="button" className="text-ink">
            <BellIcon className="size-6" />
          </button>
        </div>

        <div className="flex items-center gap-4 mt-6">
          {pets.map((pet) => (
            <button
              key={pet.id}
              type="button"
              onClick={() => {
                setSelectedPetId(pet.id);
                navigate(`/profile/${pet.id}`);
              }}
              className="shrink-0 rounded-full p-[2px]"
              style={{ background: 'var(--gradient-primary)' }}
            >
              <img
                src={pet.avatar}
                alt={pet.name}
                className="size-12 rounded-full object-cover ring-2 ring-card block"
              />
            </button>
          ))}
          <button
            type="button"
            onClick={() => navigate('/profile')}
            className="size-5 flex items-center justify-center text-primary"
          >
            <PlusIcon className="size-5" />
          </button>
        </div>

        <section className="mt-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-medium text-ink">Upcoming Appointments</h2>
            <button type="button" onClick={() => navigate('/care/upcoming')} className="text-xs font-medium text-primary">
              See All
            </button>
          </div>
          <div className="relative w-full bg-primary rounded-[22px] p-4 overflow-hidden">
            <SparkleIcon className="absolute top-3.5 right-16 size-3 text-white/50" />
            <SparkleIcon className="absolute top-9 right-7 size-2 text-white/35" />
            <SyringeIcon className="absolute -right-3 top-1/2 -translate-y-1/2 size-24 text-white/10 rotate-12" />

            <button type="button" onClick={() => navigate('/care/upcoming')} className="relative w-full text-left">
              <span className="inline-flex items-center gap-1.5 bg-white/15 rounded-full px-2.5 py-1 text-[9px] font-semibold uppercase tracking-wide text-white">
                <span className="size-1 rounded-full bg-white shrink-0" />
                Next up for {nextPet?.name ?? 'your pet'}
              </span>

              <h3 className="mt-2.5 text-lg font-bold text-white leading-tight">{nextAppointment.title}</h3>
              {nextAppointment.tagline && <p className="mt-0.5 text-xs text-white/80">{nextAppointment.tagline}</p>}

              <div className="mt-3 flex items-center gap-4">
                <span className="flex items-center gap-1 text-[11px] font-medium text-white/90">
                  <CalendarIcon className="size-3.5" />
                  {formatDate(nextAppointment.date)}
                </span>
                <span className="flex items-center gap-1 text-[11px] font-medium text-white/90">
                  <ClockIcon className="size-3.5" />
                  {nextAppointment.time}
                </span>
              </div>

              <div className="mt-3 pt-3 border-t border-white/20 flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-[11px] font-medium text-white/90 min-w-0">
                  <LocationIcon className="size-3.5 shrink-0" />
                  <span className="truncate">{nextAppointment.clinic}</span>
                </span>
                <span className="size-7 rounded-full bg-white/20 flex items-center justify-center text-white shrink-0">
                  <ArrowRightIcon className="size-3.5" />
                </span>
              </div>
            </button>
          </div>
        </section>

        <section className="mt-6">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <h2 className="text-base font-medium text-ink">Today's Reminders</h2>
              <span className="size-4.5 rounded-full bg-primary-tint text-primary text-[10px] font-semibold flex items-center justify-center">
                {reminders.length}
              </span>
            </div>
            <button type="button" onClick={() => navigate('/calendar')} className="text-xs font-medium text-primary">
              See All
            </button>
          </div>
          <div className="flex flex-col gap-3">
            {reminders.map((reminder) => {
              const isMedication = reminder.type === 'medication';
              const Icon = isMedication ? PillIcon : ScissorsIcon;
              const isDone = doneReminders.includes(reminder.id);
              return (
                <div
                  key={reminder.id}
                  className="w-full bg-card rounded-xl shadow-card border border-black/[0.045] p-4 flex items-center gap-3"
                >
                  <span
                    className="size-9 rounded-full flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: isMedication ? 'var(--color-accent-blue-tint)' : 'var(--color-accent-pink-tint)',
                      color: isMedication ? 'var(--color-accent-blue)' : 'var(--color-accent-pink)',
                    }}
                  >
                    <Icon className="size-4" />
                  </span>
                  <button type="button" onClick={() => navigate('/calendar')} className="flex-1 min-w-0 text-left">
                    <p className="text-sm font-semibold text-ink">{reminder.title}</p>
                    {reminder.subtitle && (
                      <p className="text-xs truncate" style={{ color: 'var(--color-warm-text)' }}>
                        {reminder.subtitle}
                      </p>
                    )}
                  </button>
                  <div className="flex flex-col items-end gap-1.5 shrink-0">
                    <span className="text-xs font-medium text-ink">{reminder.time}</span>
                    <button
                      type="button"
                      aria-label={isDone ? 'Mark as not done' : 'Mark as done'}
                      onClick={() =>
                        setDoneReminders((prev) =>
                          prev.includes(reminder.id) ? prev.filter((id) => id !== reminder.id) : [...prev, reminder.id],
                        )
                      }
                      className="size-5 rounded-full border-2 flex items-center justify-center"
                      style={{
                        borderColor: isDone ? 'var(--color-success)' : 'var(--color-card-border)',
                        backgroundColor: isDone ? 'var(--color-success)' : 'transparent',
                      }}
                    >
                      {isDone && <CheckIcon className="size-3 text-white" />}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="mt-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-base font-medium text-ink">Last Order</h2>
            <button type="button" onClick={() => navigate('/store')} className="text-xs font-medium text-primary">
              Go store
            </button>
          </div>
          <div className="w-full bg-card rounded-xl shadow-card border border-black/[0.045] p-4 flex items-center gap-3">
            <span className="size-6 rounded-full bg-primary-tint flex items-center justify-center text-primary shrink-0 text-sm">
              🦴
            </span>
            <div className="flex-1">
              <p className="text-sm font-medium text-ink">{lastOrder.title}</p>
              <p className="text-xs text-ink">{lastOrder.subtitle}</p>
            </div>
            <button
              type="button"
              onClick={() => addToCart('dry-dog-food')}
              className="text-xs font-medium text-primary"
            >
              Order Again
            </button>
          </div>
        </section>

        <section className="mt-6">
          <h2 className="text-base font-medium text-ink mb-3">Daily Activity</h2>
          <div className="flex flex-col gap-3">
            {dailyActivity.map((activity) => (
              <div key={activity.id} className="flex items-center gap-3">
                <div className="w-11 text-center text-sm font-medium text-ink shrink-0">
                  <div>{activity.time}</div>
                  <div className="text-xs">{activity.period}</div>
                </div>
                <div className="flex-1 bg-primary-tint rounded-xl shadow-card border border-black/[0.045] px-4 py-3">
                  <p className="text-sm font-medium text-ink">{activity.title}</p>
                  <p className="text-xs text-ink">{activity.duration}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </Screen>
  );
}
