/*
 * Calc - Calculadora de horas sexagesimal y decimal
 * Copyright (C) 2026 Giovanny Durán
 *
 * This program is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * This program is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with this program.  If not, see <https://www.gnu.org/licenses/>.
 */

export const SUPPORTED_LANGS = ['es', 'en'];

export const TRANSLATIONS = {
  es: {
    pageTitle: 'Calc — Calculadora de Horas Sexagesimal y Decimal',
    brandTitle: 'Calculadora de Horas',
    brandSubtitle: 'Suma y resta bloques de tiempo al instante',
    modeNormal: 'Normal',
    modeDecimal: 'Decimal',
    logButton: 'Log',
    screenModeNormal: 'HORAS NORMALES (HH:MM)',
    screenModeDecimal: 'MODO DECIMAL (0.00)',
    statusReadyAdd: 'Listo para sumar',
    statusAdding: 'Sumando bloque',
    statusReadySub: 'Listo para restar',
    statusSubbing: 'Restando bloque',
    equivDecimal: 'EQUIV. DECIMAL',
    equivHhmm: 'EQUIV. HH:MM',
    totalLabel: 'Total:',
    quickLabel: 'Rápido:',
    rangeToggle: 'Calcular bloque por hora inicio → fin',
    rangeStart: 'Inicio',
    rangeEnd: 'Fin',
    rangeDuration: 'Duración calculada:',
    rangeOvernightLong: ' (+1 día)',
    rangeOvernightShort: ' (+1d)',
    rangeAddBtn: '+ Sumar bloque',
    rangeSubBtn: '− Restar bloque',
    blocksTitle: 'Bloques registrados',
    copyBtn: 'Copiar',
    csvBtn: 'CSV',
    clearBtn: 'Limpiar',
    sumadoLabel: 'Sumado (+)',
    restadoLabel: 'Restado (−)',
    balanceLabel: 'Balance neto',
    emptyTitle: 'Sin bloques todavía',
    emptyBody: 'Escribe dígitos desde <code>00:00</code> (ej. <code>115</code> → <code>01:15</code>) y pulsa <strong>+</strong>, <strong>−</strong> o <strong>=</strong>, o usa los accesos rápidos.',
    footerTotal: 'TOTAL',
    footerTip: 'Haz clic en + / − de un bloque para invertirlo',
    kbdWrite: 'Escribir',
    kbdAddSub: 'Sumar / Restar',
    kbdEquals: 'Igual',
    kbdMode: 'Normal / Decimal',
    kbdUndo: 'Deshacer',
    quickBlockLabel: 'Acceso rápido',
    toastResetAll: 'Todo reiniciado',
    toastUndone: 'Acción deshecha',
    toastAdded: 'Sumado',
    toastSubtracted: 'Restado',
    toastRangeZero: 'Introduce un rango mayor que 00:00',
    toastNoCopy: 'No hay bloques para copiar',
    toastCopied: 'Resumen copiado',
    toastCopyError: 'No se pudo copiar',
    toastNoCsv: 'No hay bloques para exportar',
    toastCsvDone: 'Archivo CSV descargado',
    toastCleared: 'Bloques limpiados (Ctrl+Z para deshacer)',
    themeToLight: 'Cambiar a modo claro',
    themeToDark: 'Cambiar a modo oscuro',
    langSwitchTitle: 'Switch to English',
    flipSignTitle: 'Clic para invertir entre sumar y restar',
    deleteBlockTitle: 'Eliminar bloque',
    csvFilenamePrefix: 'calculadora-horas',
    csvHeaders: ['#', 'Hora registro', 'Operación', 'HH:MM', 'Decimal (h)', 'Minutos', 'Nota'],
    csvSumado: 'SUMADO (+)',
    csvRestado: 'RESTADO (-)',
    csvBalance: 'BALANCE NETO',
    updateAvailable: 'Nueva versión disponible',
    updateAction: 'Actualizar',
    editQuickTitle: 'Personalizar accesos rápidos',
    quickDialogTitle: 'Personalizar accesos rápidos',
    quickDialogDesc: 'Define las 4 duraciones de acceso rápido (entre 1 min y 24 h).',
    quickSlot: 'Botón',
    hoursLabel: 'Horas',
    minutesLabel: 'Minutos',
    restoreDefaultsBtn: 'Restaurar',
    cancelBtn: 'Cancelar',
    saveBtn: 'Guardar',
    toastQuickSaved: 'Accesos rápidos guardados',
    toastQuickReset: 'Accesos rápidos restaurados',
    toastQuickInvalid: 'Cada botón debe ser mayor que 0 min y máximo 24 h',
    duplicateBlockTitle: 'Duplicar bloque',
    multiplierTitle: 'Multiplicar bloque (×1–×99)',
    toastDuplicated: 'Bloque duplicado',
    locale: 'es-ES',
  },
  en: {
    pageTitle: 'Calc — Sexagesimal & Decimal Time Calculator',
    brandTitle: 'Time Calculator',
    brandSubtitle: 'Add and subtract time blocks instantly',
    modeNormal: 'Normal',
    modeDecimal: 'Decimal',
    logButton: 'Log',
    screenModeNormal: 'NORMAL HOURS (HH:MM)',
    screenModeDecimal: 'DECIMAL MODE (0.00)',
    statusReadyAdd: 'Ready to add',
    statusAdding: 'Adding block',
    statusReadySub: 'Ready to subtract',
    statusSubbing: 'Subtracting block',
    equivDecimal: 'DECIMAL EQUIV.',
    equivHhmm: 'HH:MM EQUIV.',
    totalLabel: 'Total:',
    quickLabel: 'Quick:',
    rangeToggle: 'Calculate block by start → end time',
    rangeStart: 'Start',
    rangeEnd: 'End',
    rangeDuration: 'Calculated duration:',
    rangeOvernightLong: ' (+1 day)',
    rangeOvernightShort: ' (+1d)',
    rangeAddBtn: '+ Add block',
    rangeSubBtn: '− Subtract block',
    blocksTitle: 'Logged blocks',
    copyBtn: 'Copy',
    csvBtn: 'CSV',
    clearBtn: 'Clear',
    sumadoLabel: 'Added (+)',
    restadoLabel: 'Subtracted (−)',
    balanceLabel: 'Net balance',
    emptyTitle: 'No blocks yet',
    emptyBody: 'Type digits from <code>00:00</code> (e.g. <code>115</code> → <code>01:15</code>) and press <strong>+</strong>, <strong>−</strong> or <strong>=</strong>, or use quick-add buttons.',
    footerTotal: 'TOTAL',
    footerTip: 'Click + / − on a block to flip its sign',
    kbdWrite: 'Type',
    kbdAddSub: 'Add / Subtract',
    kbdEquals: 'Equals',
    kbdMode: 'Normal / Decimal',
    kbdUndo: 'Undo',
    quickBlockLabel: 'Quick add',
    toastResetAll: 'All cleared',
    toastUndone: 'Action undone',
    toastAdded: 'Added',
    toastSubtracted: 'Subtracted',
    toastRangeZero: 'Enter a range greater than 00:00',
    toastNoCopy: 'No blocks to copy',
    toastCopied: 'Summary copied',
    toastCopyError: 'Could not copy',
    toastNoCsv: 'No blocks to export',
    toastCsvDone: 'CSV file downloaded',
    toastCleared: 'Blocks cleared (Ctrl+Z to undo)',
    themeToLight: 'Switch to light mode',
    themeToDark: 'Switch to dark mode',
    langSwitchTitle: 'Cambiar a Español',
    flipSignTitle: 'Click to flip between add and subtract',
    deleteBlockTitle: 'Delete block',
    csvFilenamePrefix: 'time-calculator',
    csvHeaders: ['#', 'Logged at', 'Operation', 'HH:MM', 'Decimal (h)', 'Minutes', 'Note'],
    csvSumado: 'ADDED (+)',
    csvRestado: 'SUBTRACTED (-)',
    csvBalance: 'NET BALANCE',
    updateAvailable: 'New version available',
    updateAction: 'Update',
    editQuickTitle: 'Customize quick-add buttons',
    quickDialogTitle: 'Customize quick-add buttons',
    quickDialogDesc: 'Set your 4 quick-add durations (between 1 min and 24 h).',
    quickSlot: 'Button',
    hoursLabel: 'Hours',
    minutesLabel: 'Minutes',
    restoreDefaultsBtn: 'Reset',
    cancelBtn: 'Cancel',
    saveBtn: 'Save',
    toastQuickSaved: 'Quick-add buttons saved',
    toastQuickReset: 'Quick-add buttons restored',
    toastQuickInvalid: 'Each button must be between 1 min and 24 h',
    duplicateBlockTitle: 'Duplicate block',
    multiplierTitle: 'Multiply block (×1–×99)',
    toastDuplicated: 'Block duplicated',
    locale: 'en-US',
  },
};

/**
 * Resolves initial language from saved preference or browser locale.
 * @param {string|null} savedLang
 * @param {string} browserLang
 * @returns {'es'|'en'}
 */
export function resolveLanguage(savedLang, browserLang = 'es') {
  if (savedLang && SUPPORTED_LANGS.includes(savedLang)) {
    return savedLang;
  }
  const normalized = String(browserLang || '').toLowerCase();
  return normalized.startsWith('es') ? 'es' : 'en';
}

/**
 * Looks up a translation string for the given language.
 * @param {'es'|'en'} lang
 * @param {string} key
 */
export function t(lang, key) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.es;
  return dict[key] ?? TRANSLATIONS.es[key] ?? key;
}
