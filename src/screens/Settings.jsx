import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Screen from '../components/Screen';
import ScreenHeader from '../components/ScreenHeader';
import {
  BellIcon,
  CalendarIcon,
  LockIcon,
  HelpIcon,
  InfoIcon,
  EditIcon,
  PlusIcon,
  ChevronRightIcon,
  LogoutIcon,
  StarIcon,
} from '../components/Icons';
import { pets } from '../data/mockData';
import ownerAvatar from '../assets/owner-avatar.png';

function Toggle({ checked, onChange }) {
  return (
    <button
      type="button"
      onClick={() => onChange(!checked)}
      className={`w-10 h-6 rounded-full relative transition-colors shrink-0 ${checked ? 'bg-primary' : 'bg-surface-alt'}`}
    >
      <span
        className={`absolute top-0.5 size-5 rounded-full bg-card shadow transition-transform ${
          checked ? 'translate-x-[18px]' : 'translate-x-0.5'
        }`}
      />
    </button>
  );
}

function Card({ title, children }) {
  return (
    <div className="bg-card rounded-xl shadow-card border border-black/[0.045] overflow-hidden">
      <h2 className="text-sm font-medium text-ink px-4 pt-3.5 pb-2">{title}</h2>
      {children}
    </div>
  );
}

function SettingsRow({ icon: Icon, label, onClick }) {
  return (
    <div
      role="button"
      tabIndex={0}
      onClick={onClick}
      onKeyDown={onClick ? (e) => (e.key === 'Enter' || e.key === ' ') && onClick() : undefined}
      className="w-full flex items-center gap-3 px-4 py-3.5 border-t border-surface-alt text-left cursor-pointer"
    >
      <Icon className="size-4 text-primary shrink-0" />
      <span className="flex-1 text-xs font-medium text-ink">{label}</span>
      <ChevronRightIcon className="size-3.5 text-muted" />
    </div>
  );
}

function ToggleRow({ icon: Icon, label, checked, onChange }) {
  return (
    <div className="w-full flex items-center gap-3 px-4 py-3.5 border-t border-surface-alt">
      <Icon className="size-4 text-primary shrink-0" />
      <span className="flex-1 text-xs font-medium text-ink">{label}</span>
      <Toggle checked={checked} onChange={onChange} />
    </div>
  );
}

export default function Settings() {
  const navigate = useNavigate();
  const [dailyReminders, setDailyReminders] = useState(true);
  const [appointmentReminders, setAppointmentReminders] = useState(true);

  return (
    <Screen nav={false}>
      <ScreenHeader title="Settings" size="md" />

      <div className="px-6 pb-4 flex flex-col gap-2">
        <div className="bg-card rounded-xl shadow-card border border-black/[0.045] p-4 flex items-center gap-3">
          <img src={ownerAvatar} alt="Hanna Franci" className="size-13 rounded-full object-cover shrink-0" />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-ink truncate">Hanna Franci</p>
            <span
              className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-full text-[10px] font-semibold text-white"
              style={{ background: 'var(--gradient-gold)' }}
            >
              <StarIcon className="size-2.5" />
              Premium Member
            </span>
          </div>
          <button
            type="button"
            aria-label="Edit profile"
            className="size-9 rounded-full bg-primary-tint text-primary flex items-center justify-center shrink-0"
          >
            <EditIcon className="size-4" />
          </button>
        </div>

        <div className="bg-card rounded-xl shadow-card border border-black/[0.045] p-4">
          <h2 className="text-sm font-medium text-ink mb-3">My Pets</h2>
          <div className="flex items-center gap-2">
            {pets.map((pet) => (
              <img key={pet.id} src={pet.avatar} alt={pet.name} className="size-12 rounded-full object-cover" />
            ))}
            <button type="button" aria-label="Add pet" className="text-primary flex items-center justify-center shrink-0">
              <PlusIcon className="size-5" />
            </button>
          </div>
        </div>

        <Card title="Notification Preferences">
          <ToggleRow icon={BellIcon} label="Daily Reminders" checked={dailyReminders} onChange={setDailyReminders} />
          <ToggleRow
            icon={CalendarIcon}
            label="Appointment Reminders"
            checked={appointmentReminders}
            onChange={setAppointmentReminders}
          />
        </Card>

        <Card title="Account Settings">
          <SettingsRow icon={LockIcon} label="Privacy Settings" />
          <SettingsRow icon={HelpIcon} label="Help & Support" />
          <SettingsRow icon={InfoIcon} label="About" />
        </Card>

        <button
          type="button"
          onClick={() => navigate('/login')}
          className="bg-card rounded-xl shadow-card border border-black/[0.045] p-4 flex items-center justify-center gap-2 text-danger text-sm font-medium"
        >
          <LogoutIcon className="size-4" />
          Log Out
        </button>
      </div>
    </Screen>
  );
}
