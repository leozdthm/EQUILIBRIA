import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import Badge from '../../shared/components/Badge';
import Button from '../../shared/components/Button';
import Card from '../../shared/components/Card';
import Field from '../../shared/components/Field';
import Icon from '../../shared/components/Icon';
import logo from '../../shared/assets/logo.jpeg';
import { useAuth } from '../auth/useAuth';

const EquilibriumOrb = lazy(() => import('../../shared/visuals/EquilibriumOrb'));

const TABS = [
  { id: 'home', label: 'Tablero', icon: 'dashboard' },
  { id: 'agenda', label: 'Agenda', icon: 'calendar' },
  { id: 'requests', label: 'Solicitudes', icon: 'bell' },
  { id: 'patients', label: 'Mis pacientes', icon: 'users' },
  { id: 'integrations', label: 'Integraciones', icon: 'shield' },
  { id: 'virtual', label: 'Consultorio virtual', icon: 'video' },
];

const VIRTUAL_CARDS = [
  { id: 'new', title: 'Nueva sesión', detail: 'Crear y compartir enlace de reunión', icon: 'video' },
  { id: 'records', title: 'Grabaciones', detail: 'Espacio para grabaciones de las sesiones', icon: 'file' },
  { id: 'settings', title: 'Configuración', detail: 'Audio, cámara y privacidad', icon: 'settings' },
];

const STATUS_OPTIONS = [
  { id: 'all', label: 'Todos los estados' },
  { id: 'Confirmada', label: 'Confirmada' },
  { id: 'Pendiente', label: 'Pendiente' },
  { id: 'Solicitada', label: 'Solicitada' },
  { id: 'Completada', label: 'Completada' },
];

const WEEKDAY_LABELS = ['Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb', 'Dom'];

function toISODate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function relativeDate(offsetDays) {
  const date = new Date();
  date.setHours(12, 0, 0, 0);
  date.setDate(date.getDate() + offsetDays);
  return toISODate(date);
}

function parseISODate(iso) {
  const [year, month, day] = iso.split('-').map(Number);
  return new Date(year, month - 1, day, 12, 0, 0, 0);
}

function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function addMonths(date, months) {
  const next = new Date(date);
  const day = next.getDate();
  next.setDate(1);
  next.setMonth(next.getMonth() + months);
  const lastDay = new Date(next.getFullYear(), next.getMonth() + 1, 0).getDate();
  next.setDate(Math.min(day, lastDay));
  return next;
}

function startOfWeek(date) {
  return addDays(date, -((date.getDay() + 6) % 7));
}

function formatLongDate(date) {
  return new Intl.DateTimeFormat('es-CO', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(date);
}

function formatMonthTitle(date) {
  return new Intl.DateTimeFormat('es-CO', {
    month: 'long',
    year: 'numeric',
  }).format(date);
}

function formatTime(value) {
  const [hours, minutes] = value.split(':').map(Number);
  const suffix = hours >= 12 ? 'PM' : 'AM';
  const hour = hours % 12 || 12;
  return `${hour}:${String(minutes).padStart(2, '0')} ${suffix}`;
}

const INITIAL_APPOINTMENTS = [
  { id: 1, patient: 'Paciente de ejemplo 01', date: relativeDate(0), time: '10:00', timeLabel: '10:00 AM', type: 'Virtual', status: 'Confirmada' },
  { id: 2, patient: 'Paciente de ejemplo 02', date: relativeDate(0), time: '11:30', timeLabel: '11:30 AM', type: 'Presencial', status: 'Pendiente' },
  { id: 3, patient: 'Paciente de ejemplo 03', date: relativeDate(0), time: '15:00', timeLabel: '03:00 PM', type: 'Virtual', status: 'Solicitada' },
];

function statusTone(status) {
  if (status === 'Activo') return 'success';
  if (status === 'En pausa') return 'warning';
  return 'neutral';
}

function appointmentTone(status) {
  if (status === 'Confirmada') return 'success';
  if (status === 'Pendiente') return 'warning';
  if (status === 'Solicitada') return 'info';
  return 'neutral';
}

function appointmentIcon(status) {
  if (status === 'Confirmada') return 'checkCircle';
  if (status === 'Pendiente') return 'clock';
  if (status === 'Solicitada') return 'calendar';
  return 'history';
}

function PsychologistDashboard() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('home');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [appointments, setAppointments] = useState(INITIAL_APPOINTMENTS);
  const [notice, setNotice] = useState('');

  const [calendarView, setCalendarView] = useState('week');
  const [anchorDate, setAnchorDate] = useState(() => parseISODate(relativeDate(0)));
  const [selectedDate, setSelectedDate] = useState(() => relativeDate(0));
  const [focusedDate, setFocusedDate] = useState(() => relativeDate(0));
  const [statusFilter, setStatusFilter] = useState('all');
  const [expandedAppointment, setExpandedAppointment] = useState(null);
  const [isNewOpen, setIsNewOpen] = useState(false);
  const [agendaNotice, setAgendaNotice] = useState('');
  const [newAppointment, setNewAppointment] = useState({
    date: relativeDate(0),
    time: '09:00',
    type: 'Virtual',
    patient: 'Paciente de ejemplo 06',
  });
  const cellRefs = useRef({});
  const shouldFocusCell = useRef(false);
  const [requests, setRequests] = useState([
    { id: 1, patient: 'paciente-ejemplo-1@ejemplo.com', reason: 'Solicitud urgente de ejemplo. Sin detalles clínicos. Datos ficticios.', date: relativeDate(-1), urgency: 'high' },
    { id: 2, patient: 'paciente-ejemplo-2@ejemplo.com', reason: 'Solicitud de seguimiento general. Sin detalles clínicos. Datos ficticios.', date: relativeDate(-2), urgency: 'medium' },
  ]);
  const [patients] = useState([
    { id: 1, name: 'Paciente de ejemplo 01', email: 'paciente01@ejemplo.com', phone: '+34 612 345 678', status: 'Activo', joinDate: relativeDate(-400), sessions: 8, notes: 'Seguimiento de ejemplo. Sin datos clínicos. Datos ficticios.' },
    { id: 2, name: 'Paciente de ejemplo 02', email: 'paciente02@ejemplo.com', phone: '+34 623 456 789', status: 'Activo', joinDate: relativeDate(-320), sessions: 12, notes: 'Sesión de seguimiento registrada en este prototipo. Datos ficticios.' },
    { id: 3, name: 'Paciente de ejemplo 03', email: 'paciente03@ejemplo.com', phone: '+34 634 567 890', status: 'Activo', joinDate: relativeDate(-260), sessions: 5, notes: 'Primera sesión registrada en este prototipo. Datos ficticios.' },
    { id: 4, name: 'Paciente de ejemplo 04', email: 'paciente04@ejemplo.com', phone: '+34 645 678 901', status: 'En pausa', joinDate: relativeDate(-520), sessions: 15, notes: 'Seguimiento pausado registrado en este prototipo. Datos ficticios.' },
    { id: 5, name: 'Paciente de ejemplo 05', email: 'paciente05@ejemplo.com', phone: '+34 656 789 012', status: 'Completado', joinDate: relativeDate(-600), sessions: 20, notes: 'Cierre de seguimiento registrado en este prototipo. Datos ficticios.' },
  ]);
  const [sessionHistory] = useState([
    { id: 1, patient: 'Paciente de ejemplo 01', date: relativeDate(-7), duration: '50 min', notes: 'Sesión registrada en este prototipo. Sin datos clínicos. Datos ficticios.' },
    { id: 2, patient: 'Paciente de ejemplo 02', date: relativeDate(-14), duration: '45 min', notes: 'Sesión de seguimiento registrada en este prototipo. Datos ficticios.' },
    { id: 3, patient: 'Paciente de ejemplo 05', date: relativeDate(-21), duration: '60 min', notes: 'Cierre de seguimiento registrado en este prototipo. Datos ficticios.' },
    { id: 4, patient: 'Paciente de ejemplo 03', date: relativeDate(-30), duration: '40 min', notes: 'Primera sesión registrada en este prototipo. Datos ficticios.' },
  ]);
  const [contacts] = useState([
    { id: 1, name: 'Paciente de ejemplo 01', lastContact: relativeDate(-2), method: 'Mensaje', phone: '+34 612 345 678' },
    { id: 2, name: 'Paciente de ejemplo 02', lastContact: relativeDate(-4), method: 'Llamada', phone: '+34 623 456 789' },
    { id: 3, name: 'Paciente de ejemplo 04', lastContact: relativeDate(-12), method: 'Email', phone: '+34 645 678 901' },
  ]);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalType, setModalType] = useState('');
  const [modalPatient, setModalPatient] = useState(null);

  const openModal = (type, patient) => {
    setModalType(type);
    setModalPatient(patient);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setModalType('');
    setModalPatient(null);
  };

  const handleAction = (id, action) => {
    setNotice(`${action} registrado para la solicitud ${id} en este prototipo. Sin cambios fuera de memoria.`);
    setRequests(requests.filter((req) => req.id !== id));
  };

  const weekStart = useMemo(() => startOfWeek(anchorDate), [anchorDate]);
  const weekDates = useMemo(
    () => Array.from({ length: 7 }, (_, index) => addDays(weekStart, index)),
    [weekStart],
  );
  const monthDates = useMemo(() => {
    const first = new Date(anchorDate.getFullYear(), anchorDate.getMonth(), 1, 12);
    const gridStart = startOfWeek(first);
    return Array.from({ length: 42 }, (_, index) => addDays(gridStart, index));
  }, [anchorDate]);

  useEffect(() => {
    if (!shouldFocusCell.current) return;
    const cell = cellRefs.current[focusedDate];
    if (cell) cell.focus();
    shouldFocusCell.current = false;
  }, [focusedDate, calendarView, anchorDate]);

  const matchesFilter = (appointment) => (
    statusFilter === 'all' || appointment.status === statusFilter
  );

  const appointmentsFor = (isoDate) => appointments.filter(
    (appointment) => appointment.date === isoDate && matchesFilter(appointment),
  );

  const selectDay = (date) => {
    const iso = toISODate(date);
    setSelectedDate(iso);
    setFocusedDate(iso);
  };

  const focusDay = (date) => {
    const iso = toISODate(date);
    setFocusedDate(iso);
    shouldFocusCell.current = true;
    if (calendarView === 'week') {
      setAnchorDate(date);
    } else if (
      date.getMonth() !== anchorDate.getMonth()
      || date.getFullYear() !== anchorDate.getFullYear()
    ) {
      setAnchorDate(date);
    }
  };

  const handleCalendarKeyDown = (event) => {
    const current = parseISODate(focusedDate);
    let next = null;

    if (event.key === 'ArrowLeft') next = addDays(current, -1);
    else if (event.key === 'ArrowRight') next = addDays(current, 1);
    else if (event.key === 'ArrowUp') next = addDays(current, -7);
    else if (event.key === 'ArrowDown') next = addDays(current, 7);
    else if (event.key === 'Home') next = startOfWeek(current);
    else if (event.key === 'End') next = addDays(startOfWeek(current), 6);
    else if (event.key === 'PageUp') next = addMonths(current, -1);
    else if (event.key === 'PageDown') next = addMonths(current, 1);
    else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      setSelectedDate(focusedDate);
      return;
    } else {
      return;
    }

    event.preventDefault();
    focusDay(next);
  };

  const shiftPeriod = (direction) => {
    const current = parseISODate(focusedDate);
    const nextFocus = calendarView === 'week'
      ? addDays(current, 7 * direction)
      : addMonths(current, direction);
    setFocusedDate(toISODate(nextFocus));
    setSelectedDate(toISODate(
      calendarView === 'week'
        ? nextFocus
        : addMonths(parseISODate(selectedDate), direction),
    ));
    if (calendarView === 'week') setAnchorDate(nextFocus);
    else setAnchorDate(addMonths(anchorDate, direction));
  };

  const goToToday = () => {
    const today = relativeDate(0);
    setSelectedDate(today);
    setFocusedDate(today);
    setAnchorDate(parseISODate(today));
  };

  const switchCalendarView = (view) => {
    setCalendarView(view);
    setAnchorDate(parseISODate(focusedDate));
    setSelectedDate(focusedDate);
  };

  const registerAppointment = (event) => {
    event.preventDefault();
    const timeLabel = formatTime(newAppointment.time);
    const entry = {
      id: Date.now(),
      patient: newAppointment.patient,
      date: newAppointment.date,
      time: newAppointment.time,
      timeLabel,
      type: newAppointment.type,
      status: 'Solicitada',
    };
    setAppointments((previous) => [...previous, entry]);
    setAgendaNotice(`Cita ficticia registrada el ${newAppointment.date} a las ${timeLabel}. Solo en memoria.`);
    setSelectedDate(newAppointment.date);
    setFocusedDate(newAppointment.date);
    setAnchorDate(parseISODate(newAppointment.date));
    setExpandedAppointment(null);
    setIsNewOpen(false);
  };

  const renderCalendarCell = (date, isOutside = false) => {
    const iso = toISODate(date);
    const dayAppointments = appointmentsFor(iso);
    const isSelected = iso === selectedDate;
    const isToday = iso === relativeDate(0);
    const isFocused = iso === focusedDate;
    const countLabel = `${dayAppointments.length} ${dayAppointments.length === 1 ? 'cita' : 'citas'}`;

    return (
      <div
        key={iso}
        data-date={iso}
        role="gridcell"
        aria-selected={isSelected}
        aria-current={isToday ? 'date' : undefined}
        aria-label={`${formatLongDate(date)}. ${countLabel}${isSelected ? '. Seleccionado' : ''}.`}
        tabIndex={isFocused ? 0 : -1}
        ref={(node) => {
          if (node) cellRefs.current[iso] = node;
          else delete cellRefs.current[iso];
        }}
        onFocus={() => setFocusedDate(iso)}
        onClick={() => selectDay(date)}
        onKeyDown={handleCalendarKeyDown}
        className={`psych-calendar__cell ${isSelected ? 'is-selected' : ''} ${isOutside ? 'is-outside' : ''}`}
      >
        <span className="psych-calendar__day">{date.getDate()}</span>
        {isSelected && (
          <span className="psych-calendar__selected" aria-hidden="true">
            <Icon name="check" size={12} />
          </span>
        )}
        {dayAppointments.length > 0 && (
          <span className="psych-calendar__events" aria-hidden="true">
            {dayAppointments.slice(0, 3).map((appointment) => (
              <i
                key={appointment.id}
                className={`psych-calendar__dot psych-calendar__dot--${appointmentTone(appointment.status)}`}
              />
            ))}
          </span>
        )}
        <span className="psych-calendar__count">
          {dayAppointments.length === 0 ? 'Sin citas' : countLabel}
        </span>
      </div>
    );
  };

  return (
    <div className="dashboard-page dashboard-page--psychologist dashboard-page--depth">
      {isSidebarOpen && (
        <button
          type="button"
          className="dashboard-page__scrim"
          aria-label="Cerrar menú del panel"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <aside className={`dashboard-page__sidebar ${isSidebarOpen ? 'is-open' : ''}`}>
        <div className="dashboard-page__brand">
          <span className="dashboard-page__logo-chip">
            <img src={logo} alt="Logo de EquilibrIA" />
          </span>
          <span className="dashboard-page__brand-text">
            <strong>EquilibrIA</strong>
            <small>Portal especialista</small>
          </span>
          <Button
            variant="ghost"
            size="sm"
            className="dashboard-page__sidebar-close"
            aria-label="Cerrar menú del panel"
            onClick={() => setIsSidebarOpen(false)}
          >
            <Icon name="x" size={18} />
          </Button>
        </div>

        <nav id="menu-psicologa" className="dashboard-page__nav" aria-label="Secciones del panel de la psicóloga">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              className={`dashboard-page__nav-item ${activeTab === tab.id ? 'is-active' : ''}`}
              aria-current={activeTab === tab.id ? 'page' : undefined}
              onClick={() => { setActiveTab(tab.id); setIsSidebarOpen(false); }}
            >
              <Icon name={tab.icon} size={18} />
              <span className="dashboard-page__nav-label">{tab.label}</span>
              {tab.id === 'requests' && requests.length > 0 && (
                <Badge tone="warning" className="dashboard-page__nav-badge">{requests.length}</Badge>
              )}
              {tab.id === 'virtual' && <Badge tone="example" className="dashboard-page__nav-badge">Próximamente</Badge>}
            </button>
          ))}
        </nav>

        <div className="dashboard-page__ambient-card ambient-depth-slot" aria-hidden="true">
          <Suspense fallback={<div className="eq-orb eq-orb--fallback" aria-hidden="true" />}>
            <EquilibriumOrb />
          </Suspense>
        </div>

        <Button variant="secondary" className="dashboard-page__logout" onClick={logout}>
          <Icon name="logout" size={18} /> Cerrar sesión
        </Button>
      </aside>

      <header className="dashboard-page__topbar">
        <div className="dashboard-page__topbar-left">
          <Button
            variant="secondary"
            size="sm"
            className="dashboard-page__menu"
            aria-label="Abrir menú del panel"
            aria-expanded={isSidebarOpen}
            aria-controls="menu-psicologa"
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
          >
            <Icon name="menu" size={20} />
          </Button>
          <span className="dashboard-page__topbar-title">Portal especialista</span>
        </div>
        <div className="dashboard-page__user">
          <span className="dashboard-page__user-email">{user?.email}</span>
          <span className="dashboard-page__avatar" aria-hidden="true"><Icon name="user" size={18} /></span>
        </div>
      </header>

      <main id="contenido" className="dashboard-page__main">
        {activeTab === 'home' && (
          <div className="dashboard-page__tab-panel">
            <Card className="dashboard-page__hero dashboard-page__hero--compact">
              <div className="dashboard-page__hero-head psych-hero-head">
                <div className="psych-hero-copy">
                  <span className="dashboard-page__eyebrow">Panel especialista</span>
                  <h1>Bienvenida, Especialista de ejemplo</h1>
                  <p>Visión rápida de pacientes, solicitudes y sesiones del día.</p>
                </div>
                <Button variant="secondary" className="psych-hero-cta" onClick={() => setActiveTab('agenda')}>
                  Ver agenda completa <Icon name="arrowRight" size={18} />
                </Button>
              </div>
              <Badge tone="example" icon="alert" className="dashboard-page__example-pill">Datos ficticios</Badge>
            </Card>

            <section className="psych-agenda" aria-labelledby="proximas-citas-hoy">
              <div className="dashboard-page__panel-head">
                <div>
                  <span className="dashboard-page__eyebrow">Agenda de hoy</span>
                  <h2 id="proximas-citas-hoy" className="dashboard-page__section-title">Próximas citas hoy</h2>
                  <p className="dashboard-page__section-note">Tres citas de ejemplo relativas al día actual.</p>
                </div>
              </div>
              <div className="psych-agenda-list">
                {appointments.map((appointment) => (
                  <article
                    key={appointment.id}
                    className={`ui-card dashboard-page__appointment dashboard-page__timeline-item--${appointmentTone(appointment.status)}`}
                  >
                    <div className="dashboard-page__appointment-head">
                      <div>
                        <p className="dashboard-page__appointment-date">{appointment.patient}</p>
                        <p className="dashboard-page__appointment-meta">
                          {appointment.timeLabel} · {appointment.type}
                        </p>
                      </div>
                      <Badge tone={appointmentTone(appointment.status)} icon={appointmentIcon(appointment.status)}>
                        {appointment.status}
                      </Badge>
                    </div>
                    <div className="dashboard-page__button-row psych-appointment-actions">
                      <Button variant="secondary" size="sm" onClick={() => setActiveTab('agenda')}>
                        <Icon name="clipboard" size={16} /> Ver detalle
                      </Button>
                      <Badge tone="example">Próximamente</Badge>
                      <Button variant="secondary" size="sm" aria-disabled="true">
                        <Icon name="video" size={16} /> Iniciar videollamada
                      </Button>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            <section className="psych-metrics" aria-label="Indicadores del panel">
              <div className="dashboard-page__grid">
                <article className="ui-card ui-card--soft dashboard-page__stat">
                  <span className="dashboard-page__stat-icon"><Icon name="users" size={18} /></span>
                  <span className="dashboard-page__stat-label">Pacientes activos</span>
                  <strong>{patients.filter((patient) => patient.status === 'Activo').length}</strong>
                  <p>Accede al listado rápido de pacientes</p>
                </article>
                <article className="ui-card ui-card--soft dashboard-page__stat">
                  <span className="dashboard-page__stat-icon"><Icon name="calendar" size={18} /></span>
                  <span className="dashboard-page__stat-label">Citas hoy</span>
                  <strong>{appointments.filter((appointment) => appointment.date === relativeDate(0)).length}</strong>
                  <p>Revisa tus próximas sesiones del día</p>
                </article>
                <article className="ui-card ui-card--soft dashboard-page__stat">
                  <span className="dashboard-page__stat-icon"><Icon name="bell" size={18} /></span>
                  <span className="dashboard-page__stat-label">Solicitudes</span>
                  <strong>{requests.length}</strong>
                  <p>Solicitudes pendientes por revisar</p>
                </article>
                <article className="ui-card ui-card--soft dashboard-page__stat">
                  <span className="dashboard-page__stat-icon"><Icon name="history" size={18} /></span>
                  <span className="dashboard-page__stat-label">Total sesiones</span>
                  <strong>{patients.reduce((sum, patient) => sum + patient.sessions, 0)}</strong>
                  <p>Sesiones registradas en tu historial</p>
                </article>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'agenda' && (
          <div className="dashboard-page__tab-panel">
            <Card>
              <div className="dashboard-page__panel-head">
                <div>
                  <span className="dashboard-page__eyebrow">Calendario de sesiones</span>
                  <h2 className="dashboard-page__section-title">Agenda</h2>
                  <p className="dashboard-page__section-note">
                    Semana y mes con datos ficticios. Usa las flechas para moverte por las fechas.
                  </p>
                </div>
                <Badge tone="example" className="dashboard-page__example-pill">Datos ficticios</Badge>
              </div>

              <div className="psych-agenda-toolbar">
                <div className="psych-agenda-toolbar__group">
                  <div className="psych-view-switch" role="group" aria-label="Vista del calendario">
                    <Button
                      variant={calendarView === 'week' ? 'primary' : 'secondary'}
                      size="sm"
                      aria-pressed={calendarView === 'week'}
                      onClick={() => switchCalendarView('week')}
                    >
                      Semana
                    </Button>
                    <Button
                      variant={calendarView === 'month' ? 'primary' : 'secondary'}
                      size="sm"
                      aria-pressed={calendarView === 'month'}
                      onClick={() => switchCalendarView('month')}
                    >
                      Mes
                    </Button>
                  </div>
                  <div className="psych-agenda-toolbar__group">
                    <Button variant="secondary" size="sm" aria-label="Periodo anterior" onClick={() => shiftPeriod(-1)}>
                      <Icon name="arrowLeft" size={16} /> Anterior
                    </Button>
                    <Button variant="secondary" size="sm" onClick={goToToday}>Hoy</Button>
                    <Button variant="secondary" size="sm" onClick={() => shiftPeriod(1)}>
                      Siguiente <Icon name="arrowRight" size={16} />
                    </Button>
                  </div>
                </div>
                <div className="psych-agenda-toolbar__group">
                  <div className="psych-filter">
                    <label htmlFor="filtro-estado-agenda">Filtrar por estado</label>
                    <select
                      id="filtro-estado-agenda"
                      value={statusFilter}
                      onChange={(event) => setStatusFilter(event.target.value)}
                    >
                      {STATUS_OPTIONS.map((option) => (
                        <option key={option.id} value={option.id}>{option.label}</option>
                      ))}
                    </select>
                  </div>
                  <Button size="sm" aria-expanded={isNewOpen} onClick={() => setIsNewOpen(!isNewOpen)}>
                    <Icon name="plus" size={16} /> Nueva cita
                  </Button>
                </div>
              </div>

              {isNewOpen && (
                <form className="psych-form" onSubmit={registerAppointment} aria-label="Formulario de nueva cita ficticia">
                  <Field label="Fecha" required>
                    <input
                      type="date"
                      value={newAppointment.date}
                      min={relativeDate(-365)}
                      max={relativeDate(365)}
                      onChange={(event) => setNewAppointment({ ...newAppointment, date: event.target.value })}
                      required
                    />
                  </Field>
                  <Field label="Hora" required>
                    <input
                      type="time"
                      value={newAppointment.time}
                      onChange={(event) => setNewAppointment({ ...newAppointment, time: event.target.value })}
                      required
                    />
                  </Field>
                  <Field label="Tipo">
                    <select
                      value={newAppointment.type}
                      onChange={(event) => setNewAppointment({ ...newAppointment, type: event.target.value })}
                    >
                      <option value="Virtual">Virtual</option>
                      <option value="Presencial">Presencial</option>
                    </select>
                  </Field>
                  <Field label="Paciente ficticio" hint="No corresponde a una persona real.">
                    <select
                      value={newAppointment.patient}
                      onChange={(event) => setNewAppointment({ ...newAppointment, patient: event.target.value })}
                    >
                      {patients.map((patient) => (
                        <option key={patient.id} value={patient.name}>{patient.name}</option>
                      ))}
                      <option value="Paciente de ejemplo 06">Paciente de ejemplo 06</option>
                    </select>
                  </Field>
                  <div className="psych-form-actions">
                    <Button type="submit" size="sm"><Icon name="calendarCheck" size={16} /> Guardar cita</Button>
                    <Button type="button" variant="secondary" size="sm" onClick={() => setIsNewOpen(false)}>Cancelar</Button>
                    <Badge tone="example">Solo en memoria</Badge>
                  </div>
                </form>
              )}

              <div className="psych-calendar-wrap">
                <p className="psych-calendar-title" id="titulo-calendario">
                  {calendarView === 'week'
                    ? `Semana del ${formatLongDate(weekStart)}`
                    : formatMonthTitle(anchorDate)}
                </p>
                {calendarView === 'week' ? (
                  <div className="psych-week">
                    <div
                      role="grid"
                      aria-labelledby="titulo-calendario"
                      className="psych-calendar psych-calendar--week"
                    >
                      <div role="rowgroup">
                        <div role="row" className="psych-calendar__head">
                          {weekDates.map((date) => (
                            <span role="columnheader" key={toISODate(date)}>
                              {WEEKDAY_LABELS[(date.getDay() + 6) % 7]}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div role="rowgroup">
                        <div role="row" className="psych-calendar__row">
                          {weekDates.map((date) => renderCalendarCell(date))}
                        </div>
                      </div>
                    </div>
                    <div className="psych-week__mobile" aria-label="Días de la semana">
                      {weekDates.map((date) => {
                        const iso = toISODate(date);
                        const isSelected = iso === selectedDate;
                        return (
                          <button
                            type="button"
                            key={iso}
                            className={`psych-day-chip ${isSelected ? 'is-selected' : ''}`}
                            aria-pressed={isSelected}
                            onClick={() => selectDay(date)}
                          >
                            <span>{WEEKDAY_LABELS[(date.getDay() + 6) % 7]} {date.getDate()}</span>
                            {isSelected && (
                              <span className="psych-day-chip__state">
                                <Icon name="check" size={14} /> Seleccionado
                              </span>
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div
                    role="grid"
                    aria-labelledby="titulo-calendario"
                    className="psych-calendar psych-calendar--month"
                  >
                    <div role="rowgroup">
                      <div role="row" className="psych-calendar__head">
                        {WEEKDAY_LABELS.map((label) => (
                          <span role="columnheader" key={label}>{label}</span>
                        ))}
                      </div>
                    </div>
                    <div role="rowgroup">
                      {Array.from({ length: 6 }, (_, weekIndex) => (
                        <div role="row" className="psych-calendar__row" key={weekIndex}>
                          {monthDates.slice(weekIndex * 7, weekIndex * 7 + 7).map((date) => (
                            renderCalendarCell(
                              date,
                              date.getMonth() !== anchorDate.getMonth()
                              || date.getFullYear() !== anchorDate.getFullYear(),
                            )
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <section className="psych-day-detail" aria-labelledby="detalle-dia">
                <div className="dashboard-page__panel-head">
                  <div>
                    <span className="dashboard-page__eyebrow">Detalle del día</span>
                    <h3 id="detalle-dia" className="dashboard-page__section-title">
                      {formatLongDate(parseISODate(selectedDate))}
                    </h3>
                    <p className="dashboard-page__section-note">
                      {appointmentsFor(selectedDate).length} {appointmentsFor(selectedDate).length === 1 ? 'cita' : 'citas'} de ejemplo. Datos ficticios.
                    </p>
                  </div>
                </div>
                {appointmentsFor(selectedDate).length === 0 ? (
                  <p className="psych-empty-day">No hay citas para este día en el prototipo.</p>
                ) : (
                  <div className="dashboard-page__list">
                    {appointmentsFor(selectedDate).map((appointment) => (
                      <article
                        key={appointment.id}
                        className={`ui-card dashboard-page__appointment dashboard-page__timeline-item--${appointmentTone(appointment.status)}`}
                      >
                        <div className="dashboard-page__appointment-head">
                          <div>
                            <p className="dashboard-page__appointment-date">{appointment.patient}</p>
                            <p className="dashboard-page__appointment-meta">
                              {appointment.timeLabel} · {appointment.type}
                            </p>
                          </div>
                          <Badge tone={appointmentTone(appointment.status)} icon={appointmentIcon(appointment.status)}>
                            {appointment.status}
                          </Badge>
                        </div>
                        <div className="dashboard-page__button-row psych-appointment-actions">
                          <Button
                            variant="secondary"
                            size="sm"
                            aria-expanded={expandedAppointment === appointment.id}
                            onClick={() => setExpandedAppointment(
                              expandedAppointment === appointment.id ? null : appointment.id,
                            )}
                          >
                            <Icon name="clipboard" size={16} /> Ver detalle
                          </Button>
                          <Badge tone="example">Próximamente</Badge>
                          <Button variant="secondary" size="sm" aria-disabled="true">
                            <Icon name="video" size={16} /> Iniciar videollamada
                          </Button>
                        </div>
                        {expandedAppointment === appointment.id && (
                          <p className="psych-appointment-detail">
                            Cita ficticia de tipo {appointment.type}, registrada a las {appointment.timeLabel}. Sin datos clínicos ni información real.
                          </p>
                        )}
                      </article>
                    ))}
                  </div>
                )}
              </section>

              {agendaNotice && (
                <div className="dashboard-page__notice" role="status">
                  <span className="dashboard-page__notice-icon"><Icon name="checkCircle" size={20} /></span>
                  <p>{agendaNotice}</p>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="dashboard-page__notice-close"
                    aria-label="Cerrar confirmación"
                    onClick={() => setAgendaNotice('')}
                  >
                    <Icon name="x" size={18} />
                  </Button>
                </div>
              )}
            </Card>
          </div>
        )}

        {activeTab === 'requests' && (
          <div className="dashboard-page__tab-panel">
            <Card>
              <div className="dashboard-page__panel-head">
                <div>
                  <span className="dashboard-page__eyebrow">Bandeja de entrada</span>
                  <h2 className="dashboard-page__section-title">Solicitudes pendientes</h2>
                  <p className="dashboard-page__section-note">Gestiona solicitudes y prioriza urgentes.</p>
                </div>
                <Badge tone="example" className="dashboard-page__example-pill">{requests.length} ficticias</Badge>
              </div>
              <div className="dashboard-page__list">
                {requests.length === 0 ? (
                  <p>No hay solicitudes pendientes.</p>
                ) : (
                  requests.map((req) => (
                    <article key={req.id} className="ui-card ui-card--soft dashboard-page__request">
                      <div className="dashboard-page__appointment-head">
                        <div>
                          <h3>{req.patient}</h3>
                          <p>{req.reason}</p>
                        </div>
                        <Badge tone={req.urgency === 'high' ? 'error' : 'warning'}>
                          {req.urgency === 'high' ? 'Urgente' : 'Pendiente'}
                        </Badge>
                      </div>
                      <div className="dashboard-page__request-foot">
                        <span>Solicitado: {req.date}</span>
                        <div className="dashboard-page__button-row">
                          <Button size="sm" onClick={() => handleAction(req.id, 'Aceptar')}>
                            <Icon name="check" size={16} /> Aceptar
                          </Button>
                          <Button variant="secondary" size="sm" onClick={() => handleAction(req.id, 'Rechazar')}>
                            <Icon name="x" size={16} /> Rechazar
                          </Button>
                        </div>
                      </div>
                    </article>
                  ))
                )}
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'patients' && (
          <div className="dashboard-page__tab-panel">
            <Card>
              <div className="dashboard-page__panel-head">
                <div>
                  <span className="dashboard-page__eyebrow">Seguimiento</span>
                  <h2 className="dashboard-page__section-title">Mis pacientes</h2>
                  <p className="dashboard-page__section-note">Acciones rápidas y resumen clínico de cada paciente.</p>
                </div>
                <Badge tone="example" className="dashboard-page__example-pill">{patients.length} ficticios</Badge>
              </div>
              <div className="dashboard-page__list">
                {patients.map((patient) => (
                  <article key={patient.id} className="ui-card ui-card--soft dashboard-page__request">
                    <div className="dashboard-page__appointment-head">
                      <div>
                        <h3>
                          {patient.name} <Badge tone={statusTone(patient.status)}>{patient.status}</Badge>
                        </h3>
                        <p>Sesiones: <strong>{patient.sessions}</strong> · Desde: {patient.joinDate}</p>
                        <p>{patient.notes}</p>
                      </div>
                    </div>
                    <div className="dashboard-page__request-foot">
                      <span>{patient.email}</span>
                      <div className="dashboard-page__button-row">
                        <Button variant="secondary" size="sm" onClick={() => openModal('history', patient)}>
                          <Icon name="clipboard" size={16} /> Historial
                        </Button>
                        <Button variant="secondary" size="sm" onClick={() => openModal('contact', patient)}>
                          <Icon name="message" size={16} /> Contactar
                        </Button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'integrations' && (
          <div className="dashboard-page__tab-panel">
            <Card>
              <div className="dashboard-page__panel-head">
                <div>
                  <span className="dashboard-page__eyebrow">Conexiones</span>
                  <h2 className="dashboard-page__section-title">Integraciones</h2>
                  <p className="dashboard-page__section-note">Próximamente.</p>
                </div>
                <Badge tone="example" className="dashboard-page__example-pill">Datos ficticios</Badge>
              </div>
            </Card>
          </div>
        )}

        {activeTab === 'virtual' && (
          <div className="dashboard-page__tab-panel">
            <Card tone="navy" className="dashboard-page__soon-panel">
              <span className="dashboard-page__soon-icon"><Icon name="video" size={32} /></span>
              <h2 className="dashboard-page__section-title dashboard-page__section-title--light">Consultorio virtual</h2>
              <p>Herramientas para gestionar tus sesiones online.</p>
              <Badge tone="example">Próximamente</Badge>
              <div className="dashboard-page__grid dashboard-page__grid--soon">
                {VIRTUAL_CARDS.map((item) => (
                  <article key={item.id} className="ui-card dashboard-page__soon-card">
                    <span className="dashboard-page__stat-icon"><Icon name={item.icon} size={18} /></span>
                    <h3>{item.title}</h3>
                    <p>{item.detail}</p>
                    <Button variant="secondary" size="sm" aria-disabled="true">Próximamente</Button>
                  </article>
                ))}
              </div>
            </Card>
          </div>
        )}

        {notice && (
          <div className="dashboard-page__notice" role="status">
            <span className="dashboard-page__notice-icon"><Icon name="checkCircle" size={20} /></span>
            <p>{notice}</p>
            <Button
              variant="ghost"
              size="sm"
              className="dashboard-page__notice-close"
              aria-label="Cerrar confirmación"
              onClick={() => setNotice('')}
            >
              <Icon name="x" size={18} />
            </Button>
          </div>
        )}
      </main>

      {modalOpen && (
        <div className="dashboard-page__modal-wrap">
          <button
            type="button"
            className="dashboard-page__scrim dashboard-page__scrim--modal"
            aria-label="Cerrar ventana"
            onClick={closeModal}
          />
          <div
            className="ui-card dashboard-page__modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="titulo-modal"
          >
            <div className="dashboard-page__modal-head">
              <h2 id="titulo-modal">
                {modalType === 'history'
                  ? `Historial — ${modalPatient?.name}`
                  : `Contacto — ${modalPatient?.name}`}
              </h2>
              <Button
                variant="ghost"
                size="sm"
                aria-label="Cerrar ventana"
                onClick={closeModal}
              >
                <Icon name="x" size={18} />
              </Button>
            </div>

            {modalType === 'history' && (
              <div className="dashboard-page__list">
                {sessionHistory.filter((session) => session.patient === modalPatient?.name).length === 0 ? (
                  <p>No hay sesiones en el historial para este paciente.</p>
                ) : (
                  sessionHistory
                    .filter((session) => session.patient === modalPatient?.name)
                    .map((session) => (
                      <article key={session.id} className="ui-card ui-card--soft dashboard-page__request">
                        <div className="dashboard-page__appointment-head">
                          <div>
                            <span className="dashboard-page__appointment-date">
                              {session.date} · {session.duration}
                            </span>
                            <p>Paciente: {session.patient}</p>
                          </div>
                          <Button variant="secondary" size="sm" aria-disabled="true">Ver detalle</Button>
                        </div>
                        <p>{session.notes}</p>
                      </article>
                    ))
                )}
              </div>
            )}

            {modalType === 'contact' && (
              <div className="dashboard-page__list">
                <div className="dashboard-page__appointment-head">
                  <div>
                    <h3>{modalPatient?.name}</h3>
                    <p>{modalPatient?.email}</p>
                    <p>{contacts.find((contact) => contact.name === modalPatient?.name)?.phone || 'Sin teléfono'}</p>
                  </div>
                  <div className="dashboard-page__button-row">
                    <Button size="sm" aria-disabled="true"><Icon name="message" size={16} /> Mensajear</Button>
                    <Button variant="secondary" size="sm" aria-disabled="true"><Icon name="user" size={16} /> Llamar</Button>
                  </div>
                </div>
                <h3>Últimos contactos</h3>
                <ul className="dashboard-page__contacts">
                  {contacts.filter((contact) => contact.name === modalPatient?.name).map((contact) => (
                    <li key={contact.id}>{contact.method} · {contact.lastContact} · {contact.phone}</li>
                  ))}
                  {contacts.filter((contact) => contact.name === modalPatient?.name).length === 0 && (
                    <li>No hay registros</li>
                  )}
                </ul>
              </div>
            )}
          </div>
        </div>
      )}

      <footer className="dashboard-page__footer">
        © 2026 EquilibrIA · Línea de emergencia: por confirmar con el cliente
      </footer>
    </div>
  );
}

export default PsychologistDashboard;
