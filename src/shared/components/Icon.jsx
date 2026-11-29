import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  Bell,
  Brain,
  BriefcaseBusiness,
  CalendarCheck,
  CalendarDays,
  Check,
  CheckCircle2,
  ChevronRight,
  ClipboardList,
  Clock,
  Eye,
  EyeOff,
  FileText,
  HeartHandshake,
  HeartPulse,
  History,
  LayoutDashboard,
  LockKeyhole,
  LogOut,
  Mail,
  Menu,
  MessageCircle,
  Plus,
  School,
  Search,
  Settings,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  UserRound,
  Users,
  Video,
  X,
} from 'lucide-react';

const ICONS = {
  alert: AlertCircle,
  arrowLeft: ArrowLeft,
  arrowRight: ArrowRight,
  arrowUp: ArrowUp,
  bell: Bell,
  brain: Brain,
  briefcase: BriefcaseBusiness,
  calendarCheck: CalendarCheck,
  calendar: CalendarDays,
  check: Check,
  checkCircle: CheckCircle2,
  chevronRight: ChevronRight,
  clipboard: ClipboardList,
  clock: Clock,
  eye: Eye,
  eyeOff: EyeOff,
  file: FileText,
  handshake: HeartHandshake,
  heartPulse: HeartPulse,
  history: History,
  dashboard: LayoutDashboard,
  lock: LockKeyhole,
  logout: LogOut,
  mail: Mail,
  menu: Menu,
  message: MessageCircle,
  plus: Plus,
  school: School,
  search: Search,
  settings: Settings,
  shield: ShieldCheck,
  sparkles: Sparkles,
  stethoscope: Stethoscope,
  user: UserRound,
  users: Users,
  video: Video,
  x: X,
};

function Icon({ name = 'sparkles', size = 20, className = '', ...props }) {
  const IconComponent = ICONS[name] ?? Sparkles;

  return (
    <IconComponent
      size={size}
      strokeWidth={1.8}
      className={`ui-icon ${className}`.trim()}
      aria-hidden="true"
      focusable="false"
      {...props}
    />
  );
}

export default Icon;
