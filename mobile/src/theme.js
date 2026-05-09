export const COLORS = {
  primary:       '#1a237e',
  primaryLight:  '#3949ab',
  accent:        '#1a73e8',
  accentLight:   '#e8f0fe',
  success:       '#1e8e3e',
  successLight:  '#e6f4ea',
  warning:       '#f9ab00',
  warningLight:  '#fef7e0',
  danger:        '#d93025',
  dangerLight:   '#fce8e6',
  white:         '#ffffff',
  bg:            '#f8f9fa',
  surface:       '#ffffff',
  border:        '#dadce0',
  textPrimary:   '#202124',
  textSecondary: '#5f6368',
  textMuted:     '#9aa0a6',

  // Role colors
  doctor:        '#1a73e8',
  receptionist:  '#f9ab00',
  patient:       '#1e8e3e',
};

export const FONTS = {
  regular: 'System',
  medium:  'System',
  bold:    'System',
};

export const SIZES = {
  xs:   10,
  sm:   12,
  base: 14,
  md:   16,
  lg:   18,
  xl:   22,
  xxl:  28,
  radius:   8,
  radiusSm: 4,
  padding:  16,
};

export const SHADOWS = {
  sm: {
    shadowColor:   '#000',
    shadowOffset:  { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius:  2,
    elevation:     2,
  },
  md: {
    shadowColor:   '#000',
    shadowOffset:  { width: 0, height: 2 },
    shadowOpacity: 0.12,
    shadowRadius:  4,
    elevation:     4,
  },
};

export const STATUS_COLORS = {
  pending:   { bg: '#fef7e0', text: '#7a4900' },
  confirmed: { bg: '#e8f0fe', text: '#1a73e8' },
  completed: { bg: '#e6f4ea', text: '#1e8e3e' },
  cancelled: { bg: '#fce8e6', text: '#d93025' },
};

export const ATTENDANCE_COLORS = {
  present:  { bg: '#e6f4ea', text: '#1e8e3e', icon: '✅' },
  absent:   { bg: '#fce8e6', text: '#d93025', icon: '❌' },
  leave:    { bg: '#fef7e0', text: '#7a4900', icon: '🟡' },
  half_day: { bg: '#e8f0fe', text: '#1a73e8', icon: '🔶' },
};