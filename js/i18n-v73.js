/* KeepGoing — textos de la v1.73 de la Libreta: el sobresueldo se suma al presupuesto de ese mes (ES / EN). */
(function () {
  const es = {
    wn_1_73_0_1: 'El sobresueldo sube tu presupuesto|En Presupuesto, pon al lado de cada importe tu sueldo de referencia (por ejemplo, 500 € con 1.800 €). Si un mes cobras 2.200 €, ese mes tu presupuesto es 500 € + 400 € = 900 €.',
    wn_1_73_0_2: 'Lo que no gastes se ve|«Te queda» y el Acumulado ya cuentan con el sobresueldo, así ves lo que te ha sobrado de verdad. Eliges qué ingresos cuentan como sueldo (por defecto, Nómina y Extra).',
    budVerSalary: 'Sueldo de referencia', budVerSalaryPh: 'Opcional, p. ej. 1.800',
    budVerSalaryBad: 'Revisa el sueldo de referencia: escribe solo el importe.',
    budIncLbl: 'Ingresos que cuentan como sueldo',
    budIncHint: 'Si un mes estos ingresos pasan del sueldo de referencia, lo de más se suma al presupuesto de ese mes.',
    budIncNeed: 'Elige al menos un tipo de ingreso que cuente como sueldo.',
    budExtraLine: '{x} de sobresueldo', budSalLine: 'Sueldo de referencia {s} · este mes has cobrado {i}'
  };
  const en = {
    wn_1_73_0_1: 'Extra pay raises your budget|In Budget, add your reference salary next to each amount (for example, €500 with €1,800). If one month you earn €2,200, that month your budget is €500 + €400 = €900.',
    wn_1_73_0_2: 'What you don’t spend shows up|«Left» and the Accumulated total already include the extra pay, so you see what you really saved. Choose which income counts as salary (Salary and Extra by default).',
    budVerSalary: 'Reference salary', budVerSalaryPh: 'Optional, e.g. 1,800',
    budVerSalaryBad: 'Check the reference salary: type just the amount.',
    budIncLbl: 'Income that counts as salary',
    budIncHint: 'If one month this income goes over the reference salary, the extra is added to that month’s budget.',
    budIncNeed: 'Choose at least one kind of income that counts as salary.',
    budExtraLine: '{x} extra pay', budSalLine: 'Reference salary {s} · earned this month {i}'
  };
  Object.assign(window.I18N.es, es);
  Object.assign(window.I18N.en, en);
})();
