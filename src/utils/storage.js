const STORAGE_KEY = 'digifillit_state_v1';

export function createEmptyState() {
  return {
    activeStudentId: null,
    students: {},
  };
}

export function loadAppState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createEmptyState();
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || !parsed.students) {
      return createEmptyState();
    }
    return parsed;
  } catch {
    return createEmptyState();
  }
}

export function saveAppState(state) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.error('Hindi ma-save sa localStorage:', err);
  }
}

export function createStudentId(profile) {
  const key = `${profile.fullName}-${profile.gradeLevel}-${profile.section}-${profile.subject}`
    .trim()
    .toLowerCase()
    .replace(/\s+/g, '-');
  return key || `student-${Date.now()}`;
}

export function normalizeAnswer(value) {
  return String(value || '')
    .trim()
    .toLowerCase()
    .replace(/\s+/g, ' ');
}

export function formatDateTimePH(isoString) {
  if (!isoString) return '—';
  try {
    return new Intl.DateTimeFormat('fil-PH', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    }).format(new Date(isoString));
  } catch {
    return new Date(isoString).toLocaleString();
  }
}

export function formatShortDatePH(isoString) {
  if (!isoString) return '—';
  try {
    return new Intl.DateTimeFormat('fil-PH', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    }).format(new Date(isoString));
  } catch {
    return new Date(isoString).toLocaleDateString();
  }
}
