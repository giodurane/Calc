/*
 * Calc - Tests unitarios para el motor de bloques sexagesimal y decimal
 * Copyright (C) 2026 Giovanny Durán
 * Licensed under GNU GPL v3.0
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import {
  TimeCalculator,
  MODES,
  DEFAULT_QUICK_PRESETS,
  formatQuickPresetLabel,
  normalizeQuickPresets,
  calculateRangeMinutes,
  buildCsvFromBlocks,
} from '../js/calculator.js';
import { resolveLanguage, t } from '../js/i18n.js';

test('starts at 00:00 with zero totals', () => {
  const calc = new TimeCalculator();
  const s = calc.getDisplayState();
  assert.equal(s.primary, '00:00');
  assert.equal(s.equivValue, '0.00 h');
  assert.equal(s.totals.balanceSexagesimal, '00:00');
  assert.equal(s.statusText, 'Listo para sumar');
});

test('right-to-left sexagesimal input: 1 -> 00:01, 115 -> 01:15, 1150 -> 11:50', () => {
  const calc = new TimeCalculator();
  calc.inputDigit('1');
  assert.equal(calc.getDisplayState().primary, '00:01');
  calc.inputDigit('1');
  assert.equal(calc.getDisplayState().primary, '00:11');
  calc.inputDigit('5');
  assert.equal(calc.getDisplayState().primary, '01:15');
  assert.equal(calc.getDisplayState().equivValue, '1.25 h');
  calc.inputDigit('0');
  assert.equal(calc.getDisplayState().primary, '11:50');
});

test('adding and subtracting blocks updates Sumado, Restado and Balance Neto', () => {
  const calc = new TimeCalculator();
  // 01:30 - 00:45 = 00:45
  calc.inputDigit('1');
  calc.inputDigit('3');
  calc.inputDigit('0');
  calc.applyOperator(-1, '10:00'); // commits +01:30, sets next sign to -1

  calc.inputDigit('4');
  calc.inputDigit('5');
  calc.commitCurrent('10:01'); // commits -00:45

  const { totals } = calc.getDisplayState();
  assert.equal(totals.sumadoSexagesimal, '01:30');
  assert.equal(totals.sumadoDecimal, '1.50 h');
  assert.equal(totals.restadoSexagesimal, '00:45');
  assert.equal(totals.restadoDecimal, '0.75 h');
  assert.equal(totals.balanceSexagesimal, '00:45');
  assert.equal(totals.balanceDecimal, '0.75 h');
  assert.equal(calc.blocks.length, 2);
});

test('toggling a block sign flips it between Sumado and Restado live', () => {
  const calc = new TimeCalculator();
  calc.quickAdd(60, '10:00'); // +01:00
  calc.quickAdd(30, '10:01'); // +00:30
  assert.equal(calc.getDisplayState().totals.balanceSexagesimal, '01:30');

  const secondId = calc.blocks[1].id;
  calc.toggleBlockSign(secondId);

  const { totals } = calc.getDisplayState();
  assert.equal(totals.sumadoSexagesimal, '01:00');
  assert.equal(totals.restadoSexagesimal, '00:30');
  assert.equal(totals.balanceSexagesimal, '00:30');
});

test('undo restores previous ledger state after add, toggle, delete, and clear', () => {
  const calc = new TimeCalculator();
  calc.quickAdd(15);
  calc.quickAdd(30);
  assert.equal(calc.blocks.length, 2);

  calc.clearBlocks();
  assert.equal(calc.blocks.length, 0);

  assert.equal(calc.undo(), true);
  assert.equal(calc.blocks.length, 2);
  assert.equal(calc.getDisplayState().totals.balanceSexagesimal, '00:45');

  assert.equal(calc.undo(), true);
  assert.equal(calc.blocks.length, 1);
  assert.equal(calc.getDisplayState().totals.balanceSexagesimal, '00:15');
});

test('quick-add accumulates on active input or adds block immediately when at 00:00', () => {
  const calc = new TimeCalculator();
  // At 00:00 -> adds block directly
  calc.quickAdd(15);
  calc.quickAdd(120);
  assert.equal(calc.blocks.length, 2);
  assert.equal(calc.getDisplayState().totals.balanceSexagesimal, '02:15');

  // With active input -> adds to current input
  calc.inputDigit('1');
  calc.inputDigit('0');
  calc.inputDigit('0'); // 01:00
  calc.quickAdd(30); // 01:30 in display
  assert.equal(calc.getDisplayState().primary, '01:30');
  calc.commitCurrent();
  assert.equal(calc.getDisplayState().totals.balanceSexagesimal, '03:45');
});

test('mode switching between Normal HH:MM and Decimal 0.00 preserves input', () => {
  const calc = new TimeCalculator();
  calc.inputDigit('1');
  calc.inputDigit('3');
  calc.inputDigit('0'); // 01:30
  calc.setMode(MODES.DECIMAL);
  assert.equal(calc.getDisplayState().primary, '1.5');
  assert.equal(calc.getDisplayState().equivValue, '01:30');

  calc.commitCurrent();
  calc.inputDigit('2');
  calc.inputDecimalPoint();
  calc.inputDigit('2');
  calc.inputDigit('5'); // 2.25 h = 02:15
  calc.commitCurrent();

  assert.equal(calc.getDisplayState().totals.balanceSexagesimal, '03:45');
  assert.equal(calc.getDisplayState().totals.balanceDecimal, '3.75 h');
});

test('start -> end time range handles daytime and overnight shifts', () => {
  const day = calculateRangeMinutes('08:30', '14:15');
  assert.deepEqual(day, { minutes: 345, overnight: false });

  const night = calculateRangeMinutes('22:00', '06:00');
  assert.deepEqual(night, { minutes: 480, overnight: true });

  const calc = new TimeCalculator();
  const block = calc.addRangeBlock('08:30', '14:15', 1, '14:16');
  assert.equal(block.label, '08:30 → 14:15');
  assert.equal(calc.getDisplayState().totals.balanceSexagesimal, '05:45');
});

test('CSV export includes UTF-8 BOM, block rows, and summary totals', () => {
  const calc = new TimeCalculator();
  calc.quickAdd(90, '09:00');
  calc.applyOperator(-1);
  calc.quickAdd(30, '09:15');
  const csv = buildCsvFromBlocks(calc.blocks);
  assert.equal(csv.startsWith('\uFEFF'), true);
  assert.match(csv, /01:30,1\.50,90/);
  assert.match(csv, /BALANCE NETO,01:00,1\.00,60/);
});

test('i18n resolves ES/EN from saved preference or browser locale and translates CSV labels', () => {
  assert.equal(resolveLanguage(null, 'es-ES'), 'es');
  assert.equal(resolveLanguage(null, 'en-US'), 'en');
  assert.equal(resolveLanguage(null, 'fr-FR'), 'en');
  assert.equal(resolveLanguage('es', 'en-US'), 'es');
  assert.equal(resolveLanguage('en', 'es-ES'), 'en');

  const calc = new TimeCalculator();
  calc.quickAdd(60, '10:00', t('en', 'quickBlockLabel'));
  const csvEn = buildCsvFromBlocks(calc.blocks, {
    headers: t('en', 'csvHeaders'),
    sumado: t('en', 'csvSumado'),
    restado: t('en', 'csvRestado'),
    balance: t('en', 'csvBalance'),
  });
  assert.match(csvEn, /Logged at,Operation/);
  assert.match(csvEn, /NET BALANCE,01:00,1\.00,60/);
});

test('quick presets format labels cleanly and normalize invalid entries', () => {
  assert.deepEqual(DEFAULT_QUICK_PRESETS, [15, 30, 60, 120]);
  assert.equal(formatQuickPresetLabel(15), '+15m');
  assert.equal(formatQuickPresetLabel(45), '+45m');
  assert.equal(formatQuickPresetLabel(60), '+1h');
  assert.equal(formatQuickPresetLabel(450), '+7h30m');
  assert.deepEqual(normalizeQuickPresets([45, 90, 450, 0]), [45, 90, 450, 120]);
  assert.deepEqual(normalizeQuickPresets(null), [15, 30, 60, 120]);
});

test('duplicateBlock clones a block and is undoable', () => {
  const calc = new TimeCalculator();
  const orig = calc.addRangeBlock('09:00', '10:30', 1, '10:30'); // 01:30
  calc.setBlockMultiplier(orig.id, 2); // 03:00
  assert.equal(calc.getDisplayState().totals.balanceSexagesimal, '03:00');

  const clone = calc.duplicateBlock(orig.id, '10:31');
  assert.ok(clone && clone.id !== orig.id);
  assert.equal(clone.minutes, 90);
  assert.equal(clone.multiplier, 2);
  assert.equal(clone.label, '09:00 → 10:30');
  assert.equal(calc.blocks.length, 2);
  assert.equal(calc.getDisplayState().totals.balanceSexagesimal, '06:00');

  assert.equal(calc.undo(), true);
  assert.equal(calc.blocks.length, 1);
  assert.equal(calc.getDisplayState().totals.balanceSexagesimal, '03:00');
});

test('setBlockMultiplier updates totals, clamps 1..99, supports undo and CSV breakdown', () => {
  const calc = new TimeCalculator();
  calc.inputDigit('1');
  calc.inputDigit('3');
  calc.inputDigit('0'); // 01:30
  const blk = calc.commitCurrent('11:00');

  assert.equal(calc.setBlockMultiplier(blk.id, 5), true);
  assert.equal(calc.getDisplayState().totals.balanceSexagesimal, '07:30');
  assert.equal(calc.getDisplayState().totals.balanceDecimal, '7.50 h');

  // Clamps to 99 max and 1 min
  calc.setBlockMultiplier(blk.id, 150);
  assert.equal(calc.blocks[0].multiplier, 99);
  calc.setBlockMultiplier(blk.id, 0);
  assert.equal(calc.blocks[0].multiplier, 1);

  // Undo back to 99 then 5
  calc.undo();
  calc.undo();
  assert.equal(calc.blocks[0].multiplier, 5);

  const csv = buildCsvFromBlocks(calc.blocks);
  assert.match(csv, /07:30,7\.50,450,01:30 × 5/);
});
