/* KeepGoing — textos de la v1.74 de la Libreta: el sobresueldo se suma al presupuesto de ese mes (ES / EN). */
(function () {
  const es = {
    wn_1_74_0_1: 'El sobresueldo sube tu presupuesto|En Presupuesto, pon al lado de cada importe tu sueldo de referencia (por ejemplo, 500 € con 1.800 €). Si un mes cobras 2.200 €, ese mes tu presupuesto es 500 € + 400 € = 900 €.',
    wn_1_74_0_2: 'Lo que no gastes se ve|«Te queda» y el Acumulado ya cuentan con el sobresueldo, así ves lo que te ha sobrado de verdad. Cuentan todos tus ingresos del mes, menos los traspasos entre tus cuentas; si cobras menos, el presupuesto no baja.',
    budVerSalary: 'Sueldo de referencia', budVerSalaryPh: 'Opcional, p. ej. 1.800',
    budVerSalaryBad: 'Revisa el sueldo de referencia: escribe solo el importe.',
    budExtraLine: '{x} de sobresueldo', budSalLine: 'Sueldo de referencia {s} · este mes has cobrado {i}'
  };
  const en = {
    wn_1_74_0_1: 'Extra pay raises your budget|In Budget, add your reference salary next to each amount (for example, €500 with €1,800). If one month you earn €2,200, that month your budget is €500 + €400 = €900.',
    wn_1_74_0_2: 'What you don’t spend shows up|«Left» and the Accumulated total already include the extra pay, so you see what you really saved. All your income that month counts, except transfers between your accounts; earning less never lowers the budget.',
    budVerSalary: 'Reference salary', budVerSalaryPh: 'Optional, e.g. 1,800',
    budVerSalaryBad: 'Check the reference salary: type just the amount.',
    budExtraLine: '{x} extra pay', budSalLine: 'Reference salary {s} · earned this month {i}'
  };
  Object.assign(window.I18N.es, es);
  Object.assign(window.I18N.en, en);
})();
