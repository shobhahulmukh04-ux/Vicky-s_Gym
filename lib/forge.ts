export type PlateWeightKg = 25 | 20 | 15 | 10 | 5;

export interface PlateSpec {
  weightKg: PlateWeightKg;
  label: string;
  radius: number;
  thickness: number;
  hexColor: string;
  accentHex: string;
}

export interface LoadoutPreset {
  id: '60kg' | '100kg' | '140kg' | '180kg' | '220kg';
  totalKg: number;
  title: string;
  programMatch: string;
  coachNote: string;
  platesPerSide: PlateWeightKg[];
}

export const OLYMPIC_BAR_KG = 20;

export const PLATE_SPECS: Record<PlateWeightKg, PlateSpec> = {
  25: {
    weightKg: 25,
    label: '25 KG',
    radius: 0.45,
    thickness: 0.056,
    hexColor: '#C62828', // IPF Competition Crimson Red
    accentHex: '#F6F5F2',
  },
  20: {
    weightKg: 20,
    label: '20 KG',
    radius: 0.45,
    thickness: 0.048,
    hexColor: '#1565C0', // IPF Competition Cobalt Blue
    accentHex: '#F6F5F2',
  },
  15: {
    weightKg: 15,
    label: '15 KG',
    radius: 0.41,
    thickness: 0.042,
    hexColor: '#D99B00', // IPF Competition Signal Yellow
    accentHex: '#0B0B0A',
  },
  10: {
    weightKg: 10,
    label: '10 KG',
    radius: 0.36,
    thickness: 0.036,
    hexColor: '#1E7E45', // IPF Competition Emerald Green
    accentHex: '#F6F5F2',
  },
  5: {
    weightKg: 5,
    label: '5 KG',
    radius: 0.28,
    thickness: 0.028,
    hexColor: '#E5E7EB', // Machined Chrome White Change Plate
    accentHex: '#0B0B0A',
  },
};

export const LOADOUT_PRESETS: LoadoutPreset[] = [
  {
    id: '60kg',
    totalKg: 60,
    title: 'Precision Foundation',
    programMatch: 'Biomechanical Onboarding Track',
    coachNote: '20 kg Olympic bar + 1×20 kg per side — establishing pristine hinge, squat, and breath mechanics.',
    platesPerSide: [20],
  },
  {
    id: '100kg',
    totalKg: 100,
    title: 'Executive Hypertrophy',
    programMatch: '90-Day Strength + Contrast Recovery',
    coachNote: 'Two 20 kg plates per side — controlled hypertrophy paired with post-session cold plunge & red-light sauna.',
    platesPerSide: [20, 20],
  },
  {
    id: '140kg',
    totalKg: 140,
    title: 'Performance Iron',
    programMatch: 'Strength & Indoor Track Conditioning',
    coachNote: '25 + 20 + 15 kg calibrated plates per side — heavy compound blocks backed by indoor track sled work.',
    platesPerSide: [25, 20, 15],
  },
  {
    id: '180kg',
    totalKg: 180,
    title: 'Platform Club',
    programMatch: 'Athletic Power & Longevity Block',
    coachNote: 'Double 25 kg + 20 + 10 kg per side — high-output pulling followed by SYRO Eats recovery nutrition.',
    platesPerSide: [25, 25, 20, 10],
  },
  {
    id: '220kg',
    totalKg: 220,
    title: 'Peak PR Load',
    programMatch: '1-on-1 Bespoke Coaching & Diagnostics',
    coachNote: 'Four 25 kg crimson IPF competition plates per side — 200 kg of calibrated load on an IPF-spec knurled shaft.',
    platesPerSide: [25, 25, 25, 25],
  },
];

export function computeBarbellTotalKg(platesPerSide: readonly PlateWeightKg[]): number {
  const oneSide = platesPerSide.reduce((sum, kg) => sum + kg, 0);
  return OLYMPIC_BAR_KG + oneSide * 2;
}

export interface MembershipDailyMath {
  id: string;
  name: string;
  totalPrice: number;
  days: number;
  costPerDay: number;
  savingsVsMonthly: number;
  savingsPercent: number;
}

export function computeMembershipDailyValue(
  monthlyPrice: number,
  plans: ReadonlyArray<{ id: string; name: string; price: number; months: number }>
): MembershipDailyMath[] {
  return plans.map((plan) => {
    const days = plan.months * 30;
    const baseline = monthlyPrice * plan.months;
    const savingsVsMonthly = Math.max(0, baseline - plan.price);
    const savingsPercent = baseline > 0 ? Math.round((savingsVsMonthly / baseline) * 100) : 0;
    return {
      id: plan.id,
      name: plan.name,
      totalPrice: plan.price,
      days,
      costPerDay: Math.round(plan.price / days),
      savingsVsMonthly,
      savingsPercent,
    };
  });
}
