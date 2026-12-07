/**
 * Pure domain utility for computing live Mumbai (Asia/Kolkata, IST UTC+5:30)
 * sanctuary operating status and next-window concierge recommendations.
 * Decoupled from React UI for deterministic node:test verification.
 */

export interface SanctuaryClockState {
  formattedTime: string;
  dayName: string;
  isOpen: boolean;
  statusLabel: string;
  recommendedShiftId: 'dawn' | 'midday' | 'sunset' | 'night';
  recommendedWindowLabel: string;
}

const IST_OFFSET_MINUTES = 330; // UTC+5:30

const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'] as const;

export function getMumbaiSanctuaryClock(nowUtc: Date = new Date()): SanctuaryClockState {
  // Compute IST wall-clock components deterministically regardless of host TZ
  const istMillis = nowUtc.getTime() + IST_OFFSET_MINUTES * 60 * 1000;
  const ist = new Date(istMillis);

  const dayIdx = ist.getUTCDay();
  const hours = ist.getUTCHours();
  const minutes = ist.getUTCMinutes();
  const totalMinutes = hours * 60 + minutes;

  const isSunday = dayIdx === 0;
  // Mon–Sat: 06:00 (360) – 23:00 (1380); Sun: 07:00 (420) – 21:00 (1260)
  const openMinutes = isSunday ? 7 * 60 : 6 * 60;
  const closeMinutes = isSunday ? 21 * 60 : 23 * 60;

  const isOpen = totalMinutes >= openMinutes && totalMinutes < closeMinutes;

  const hh = String(hours).padStart(2, '0');
  const mm = String(minutes).padStart(2, '0');

  let recommendedShiftId: SanctuaryClockState['recommendedShiftId'] = 'dawn';
  let recommendedWindowLabel = '06:00 – 09:30 Morning Executive';

  if (hours >= 6 && hours < 10) {
    recommendedShiftId = 'dawn';
    recommendedWindowLabel = '06:00 – 09:30 Morning Executive';
  } else if (hours >= 10 && hours < 17) {
    recommendedShiftId = 'midday';
    recommendedWindowLabel = '10:30 – 16:30 Calm Midday & Yoga';
  } else if (hours >= 17 && hours < 21) {
    recommendedShiftId = 'sunset';
    recommendedWindowLabel = '18:00 – 21:00 Evening Track & Iron';
  } else {
    recommendedShiftId = 'night';
    recommendedWindowLabel = '21:00 – 23:00 Late Contrast Recovery';
  }

  const closeDisplay = isSunday ? '21:00' : '23:00';
  const nextOpenDisplay = dayIdx === 6 && totalMinutes >= closeMinutes ? '07:00 Sun' : '06:00';

  return {
    formattedTime: `${hh}:${mm} IST`,
    dayName: DAY_NAMES[dayIdx],
    isOpen,
    statusLabel: isOpen ? `Sanctuary Open · Until ${closeDisplay}` : `Opens ${nextOpenDisplay} IST`,
    recommendedShiftId,
    recommendedWindowLabel,
  };
}
