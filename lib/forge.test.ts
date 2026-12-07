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

test('computeMembershipDailyValue calculates exact daily costs and savings vs monthly ₹5,500', () => {
  const result = computeMembershipDailyValue(5500, [
    { id: 'monthly', name: 'Monthly', price: 5500, months: 1 },
    { id: 'quarterly', name: 'Quarterly', price: 13500, months: 3 },
    { id: 'half-yearly', name: 'Half-Yearly', price: 22000, months: 6 },
    { id: 'annual', name: 'Annual', price: 36000, months: 12 },
  ]);

  assert.equal(result[0].costPerDay, 183);
  assert.equal(result[0].savingsVsMonthly, 0);

  assert.equal(result[1].costPerDay, 150);
  assert.equal(result[1].savingsVsMonthly, 3000);
  assert.equal(result[1].savingsPercent, 18);

  assert.equal(result[2].costPerDay, 122);
  assert.equal(result[2].savingsVsMonthly, 11000);
  assert.equal(result[2].savingsPercent, 33);

  assert.equal(result[3].costPerDay, 100);
  assert.equal(result[3].savingsVsMonthly, 30000);
  assert.equal(result[3].savingsPercent, 45);
});
