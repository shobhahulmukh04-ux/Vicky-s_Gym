import test from 'node:test';
import assert from 'node:assert/strict';
import {
  LOADOUT_PRESETS,
  OLYMPIC_BAR_KG,
  computeBarbellTotalKg,
  computeMembershipDailyValue,
} from './forge';

test('every Iron Forge preset platesPerSide matches its declared totalKg', () => {
  assert.equal(OLYMPIC_BAR_KG, 20);
  for (const preset of LOADOUT_PRESETS) {
    assert.equal(
      computeBarbellTotalKg(preset.platesPerSide),
      preset.totalKg,
      `Preset ${preset.id} totalKg mismatch`
    );
  }
});

test('computeMembershipDailyValue calculates exact daily costs and savings vs monthly ₹3,000', () => {
  const result = computeMembershipDailyValue(3000, [
    { id: 'monthly', name: 'Monthly', price: 3000, months: 1 },
    { id: 'quarterly', name: 'Quarterly', price: 5500, months: 3 },
    { id: 'half-yearly', name: 'Half-Yearly', price: 8000, months: 6 },
    { id: 'annual', name: 'Annual', price: 11000, months: 12 },
  ]);

  assert.equal(result[0].costPerDay, 100);
  assert.equal(result[0].savingsVsMonthly, 0);

  assert.equal(result[1].costPerDay, 61);
  assert.equal(result[1].savingsVsMonthly, 3500);
  assert.equal(result[1].savingsPercent, 39);

  assert.equal(result[2].costPerDay, 44);
  assert.equal(result[2].savingsVsMonthly, 10000);
  assert.equal(result[2].savingsPercent, 56);

  assert.equal(result[3].costPerDay, 31);
  assert.equal(result[3].savingsVsMonthly, 25000);
  assert.equal(result[3].savingsPercent, 69);
});
