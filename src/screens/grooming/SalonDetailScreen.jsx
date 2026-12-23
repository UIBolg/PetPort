import { useState } from 'react';
import { useParams } from 'react-router-dom';
import Screen from '../../components/Screen';
import ScreenHeader from '../../components/ScreenHeader';
import { StarIcon, LocationIcon, CallIcon } from '../../components/Icons';
import { salons } from '../../data/mockData';

const TABS = ['About', 'Service', 'Photos', 'Reviews'];
const DATES = ['13 Mar', '14 Mar', '15 Mar', '16 Mar'];
const TIMES = [
  { label: '08:00' },
  { label: '08:30', unavailable: true },
  { label: '09:00' },
  { label: '09:30' },
];

function DateTimeChip({ label, selected, unavailable, onClick }) {
  return (
    <button
      type="button"
      disabled={unavailable}
      onClick={onClick}
      className={`shrink-0 rounded px-3 py-2.5 text-xs font-medium ${
        unavailable
          ? 'bg-surface-alt text-muted'
          : selected
            ? 'bg-primary-tint border border-primary text-ink'
            : 'bg-primary-tint text-ink'
      }`}
    >
      {label}
    </button>
  );
}

export default function SalonDetailScreen({ initialTab = 'About' }) {
  const { id } = useParams();
  const salon = salons.find((s) => s.id === id) || salons[0];
  const [activeTab, setActiveTab] = useState(initialTab);
  const [selectedDate, setSelectedDate] = useState(DATES[0]);
  const [selectedTime, setSelectedTime] = useState('09:00');
  const [booked, setBooked] = useState(false);

  const handleBook = () => {
    setBooked(true);
    setTimeout(() => setBooked(false), 1500);
  };

  return (
    <Screen>
      <ScreenHeader title="Grooming" size="md" />

      <div className="px-6 pb-4">
        <div className="bg-card rounded-xl shadow-card border border-black/[0.045] p-4 flex flex-col gap-3">
          <div className="flex gap-3">
            <img src={salon.image} alt={salon.name} className="w-[127px] h-[79px] rounded-lg object-cover shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-base font-medium text-ink">{salon.name}</p>
              <p className="text-xs text-muted mt-0.5">Grooming salon</p>
              <div className="flex items-center gap-1 mt-1.5">
                <span className="text-sm font-medium text-ink">{salon.rating}</span>
                <StarIcon className="size-3.5 text-primary" />
              </div>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-xs text-ink">
            <LocationIcon className="size-3 text-primary shrink-0" />
            {salon.address}
          </div>
          <div className="flex items-center gap-1.5 text-xs text-ink">
            <CallIcon className="size-2.5 text-primary shrink-0" />
            {salon.phone}
          </div>
        </div>

        <div className="bg-card rounded-xl shadow-card border border-black/[0.045] mt-4 overflow-hidden">
          <div className="flex border-b border-surface-alt px-2">
            {TABS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`flex-1 pb-2.5 pt-3.5 text-center text-[10px] font-medium border-b-2 -mb-px ${
                  activeTab === tab ? 'text-primary border-primary' : 'text-muted border-transparent'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="p-4">
            {activeTab === 'About' && <p className="text-xs text-muted leading-relaxed">{salon.about}</p>}

            {activeTab === 'Service' && (
              <div className="flex flex-col gap-2">
                {salon.services.map((service) => (
                  <div key={service.name} className="flex items-center justify-between">
                    <span className="text-xs font-medium text-ink">{service.name}</span>
                    <span className="text-xs font-medium text-primary">{service.price}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'Photos' && (
              <div className="flex gap-2 overflow-x-auto no-scrollbar">
                {salon.photos.map((photo, i) => (
                  <img
                    key={i}
                    src={photo}
                    alt={`${salon.name} photo ${i + 1}`}
                    className="h-[79px] w-[105px] rounded-lg object-cover shrink-0"
                  />
                ))}
              </div>
            )}

            {activeTab === 'Reviews' && (
              <p className="text-xs text-muted text-center py-2">
                {salon.rating} <span className="text-primary">&#9733;</span> &middot; {salon.reviews} reviews
              </p>
            )}
          </div>
        </div>

        <div className="bg-card rounded-xl shadow-card border border-black/[0.045] mt-4 p-4">
          <p className="text-xs font-medium text-ink">Working Hours</p>
          <p className="text-xs text-muted mt-1">{salon.hours}</p>

          <p className="text-xs font-medium text-ink mt-4 mb-2">Select Date</p>
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {DATES.map((date) => (
              <DateTimeChip key={date} label={date} selected={selectedDate === date} onClick={() => setSelectedDate(date)} />
            ))}
          </div>

          <p className="text-xs font-medium text-ink mt-4 mb-2">Select Time</p>
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {TIMES.map((time) => (
              <DateTimeChip
                key={time.label}
                label={time.label}
                selected={selectedTime === time.label}
                unavailable={time.unavailable}
                onClick={() => setSelectedTime(time.label)}
              />
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={handleBook}
          className="w-full h-[50px] rounded-lg text-white text-base font-medium shadow-[inset_0_1px_0_rgba(255,255,255,0.25)] mt-4"
          style={{ background: 'var(--gradient-primary)' }}
        >
          {booked ? 'Booked ✓' : 'Book Appointment'}
        </button>
      </div>
    </Screen>
  );
}
