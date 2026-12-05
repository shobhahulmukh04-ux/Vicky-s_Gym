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
    hexColor: '#B83316', // Calibrated Competition Forge Ember
    accentHex: '#F4F1EA',
  },
  20: {
    weightKg: 20,
    label: '20 KG',
    radius: 0.45,
    thickness: 0.048,
    hexColor: '#25354B', // Competition Steel Blue
    accentHex: '#F4F1EA',
  },
  15: {
    weightKg: 15,
    label: '15 KG',
    radius: 0.41,
    thickness: 0.042,
    hexColor: '#B58932', // Raw Machined Brass
    accentHex: '#0B0B0A',
  },
  10: {
    weightKg: 10,
    label: '10 KG',
    radius: 0.36,
    thickness: 0.036,
    hexColor: '#242523', // Cast Iron Matte Graphite
    accentHex: '#F4F1EA',
  },
  5: {
    weightKg: 5,
    label: '5 KG',
    radius: 0.28,
    thickness: 0.028,
    hexColor: '#C9C4B8', // Chalk-Steel 5kg Change Plate
    accentHex: '#0B0B0A',
  },
};

export const LOADOUT_PRESETS: LoadoutPreset[] = [
  {
    id: '60kg',
    totalKg: 60,
    title: 'Beginner Foundation',
    programMatch: 'Day-1 Form & Posture Track',
    coachNote: '20 kg Olympic bar + 1×20 kg per side — where our floor coaches groove your squat & hinge mechanics.',
    platesPerSide: [20],
  },
  {
    id: '100kg',
    totalKg: 100,
    title: 'Hypertrophy Standard',
    programMatch: '90-Day Strength & Fat-Loss Plan',
    coachNote: 'Two 20 kg plates per side — the classic Mumbai working-set milestone built on our Kokanipada racks.',
    platesPerSide: [20, 20],
  },
  {
    id: '140kg',
    totalKg: 140,
    title: 'Serious Iron',
    programMatch: 'Strength & Hypertrophy Block',
    coachNote: '25 + 20 + 15 kg calibrated iron per side — heavy compound sets under full-floor AC and chalk grip.',
    platesPerSide: [25, 20, 15],
  },
  {
    id: '180kg',
    totalKg: 180,
    title: 'Platform Club',
    programMatch: 'Power & Conditioning Track',
    coachNote: 'Double 25 kg + 20 + 10 kg per side — deadlift platform strength backed by proper coaching and recovery.',
    platesPerSide: [25, 25, 20, 10],
  },
  {
    id: '220kg',
    totalKg: 220,
    title: 'Heavy PR Load',
    programMatch: 'Peak Strength & Personal Training',
    coachNote: 'Four 25 kg competition plates per side — 200 kg of machined steel on a 20 kg IPF-spec knurled shaft.',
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
