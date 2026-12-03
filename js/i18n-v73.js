/* KeepGoing — textos de la v1.73: borradores. Si cierras la app o la pestaña con una ventana de edición abierta, lo escrito se
   guarda como borrador en este dispositivo durante 24 horas (ES / EN). */
(function () {
  const es = {
    wn_1_73_0_1: 'Borradores automáticos|Si cierras la app o la pestaña mientras editas una nota, un turno, una rutina, un hábito o cualquier otra ventana, lo que llevabas se guarda solo como borrador.',
    wn_1_73_0_2: 'Sigue donde lo dejaste|Al volver sale un aviso con «Seguir editando». Si lo dejas para luego, al abrir esa misma ventana ya viene rellena, con una franja para descartar el borrador.',
    wn_1_73_0_3: 'Desaparecen a las 24 horas|Los borradores se quedan solo en este dispositivo y se borran solos a las 24 horas, al guardar o al cerrar tú la ventana.',
    drBand: 'Borrador sin guardar ({t})', drDiscard: 'Descartar', drDropped: 'Borrador descartado',
    drAgoM: 'hace {n} min', drAgoH: 'hace {n} h',
    drOne: 'Tienes un borrador sin guardar: {x}', drMany: 'Tienes {n} borradores sin guardar', drContinue: 'Seguir editando', drSee: 'Ver',
    drTitle: 'Borradores', drHint: 'Lo que dejaste a medias al cerrar la app. Se borran solos a las 24 horas.', drNone: 'No hay borradores.',
    drSaved: 'Guardado {t} · se borra en {h} h', drUntitled: 'Ventana de edición', drGone: 'Ese borrador ya no se puede abrir (lo que editabas ya no está).',
    drK_gap: 'Nota', drK_ntp: 'Nota', drK_once: 'Turno puntual', drK_ent: 'Turno', drK_trip: 'Trayecto', drK_rn: 'Nombre del turno',
    drK_shift: 'Turno', drK_job: 'Categoría', drK_place: 'Lugar', drK_rt: 'Rutina', drK_list: 'Lista', drK_tpl: 'Nota modular',
    drK_habit: 'Hábito', drK_proj: 'Proyecto', drK_create: 'Crear', drK_hrt: 'Rutina de hábitos', drK_gyrt: 'Rutina de gimnasio'
  };
  const en = {
    wn_1_73_0_1: 'Automatic drafts|If you close the app or the tab while editing a note, a shift, a routine, a habit or any other window, what you had is saved as a draft.',
    wn_1_73_0_2: 'Pick up where you left off|When you come back you get a notice with “Keep editing”. If you leave it for later, opening that same window brings it filled in, with a strip to discard the draft.',
    wn_1_73_0_3: 'Gone after 24 hours|Drafts stay only on this device and delete themselves after 24 hours, when you save or when you close the window yourself.',
    drBand: 'Unsaved draft ({t})', drDiscard: 'Discard', drDropped: 'Draft discarded',
    drAgoM: '{n} min ago', drAgoH: '{n} h ago',
    drOne: 'You have an unsaved draft: {x}', drMany: 'You have {n} unsaved drafts', drContinue: 'Keep editing', drSee: 'See',
    drTitle: 'Drafts', drHint: 'What you left half done when the app closed. They delete themselves after 24 hours.', drNone: 'No drafts.',
    drSaved: 'Saved {t} · deleted in {h} h', drUntitled: 'Edit window', drGone: 'That draft can’t be opened anymore (what you were editing is gone).',
    drK_gap: 'Note', drK_ntp: 'Note', drK_once: 'One-off shift', drK_ent: 'Shift', drK_trip: 'Trip', drK_rn: 'Shift name',
    drK_shift: 'Shift', drK_job: 'Category', drK_place: 'Place', drK_rt: 'Routine', drK_list: 'List', drK_tpl: 'Modular note',
    drK_habit: 'Habit', drK_proj: 'Project', drK_create: 'Create', drK_hrt: 'Habit routine', drK_gyrt: 'Gym routine'
  };
  Object.assign(window.I18N.es, es);
  Object.assign(window.I18N.en, en);
})();
