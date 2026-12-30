export interface Student {
  id: string;
  admissionNo: string;
  rollNo: string;
  name: string;
  fatherName: string;
  phone: string;
  address: string;
  occupation?: string;
  notes: string;
  createdAt: number;
}

export type AttendanceStatus = 'P' | 'A' | 'L';

export interface DayAttendance {
  holiday: boolean;
  locked: boolean;
  status: Record<string, AttendanceStatus>;
}

interface AssessmentSubject {
  id: string;
  name: string;
  max: number;
  /** Elective group letter ('A', 'B'…). Subjects in one group are choices: a student counts only one. */
  elective?: string;
}

export interface Assessment {
  id: string;
  name: string;
  passPercent: number;
  subjects: AssessmentSubject[];
  createdAt: number;
  locked?: boolean;
}

export interface Fund {
  id: string;
  name: string;
  amount: number;
  dueDate: string;
  createdAt: number;
}

export interface FundPayment {
  amount?: number;
  date?: string;
  note?: string;
  exempt?: boolean;
}

export type PrintSizeKey = 'xs' | 's' | 'm' | 'l' | 'xl';

export interface ClassTools {
  students: true;
  attendance: boolean;
  results: boolean;
  dailyTest: boolean;
  funds: boolean;
}

export interface AppData {
  schoolName: string;
  emisCode: string; // optional
  section: string; // optional
  academicYear: string;
  /** how the session (academic year) shows on prints: its own line, joined to the class name, or not at all */
  sessionDisplay: 'line' | 'withClass' | 'off';
  className: string;
  inchargeName: string;
  schoolLogo: string;
  printSize: PrintSizeKey;
  printNote: string;
  forceOrientation: '' | 'portrait' | 'landscape';
  students: Student[];
  attendance: Record<string, DayAttendance>;
  assessments: Assessment[];
  assessmentResults: Record<string, Record<string, Record<string, number | 'A'>>>; // asmtId -> studentId -> subId -> mark
  assessmentManualPass: Record<string, Record<string, boolean>>; // asmtId -> studentId -> boolean
  assessmentRemarks: Record<string, Record<string, string>>; // asmtId -> studentId -> remark
  funds: Fund[];
  fundPayments: Record<string, Record<string, FundPayment>>; // fundId -> studentId -> payment
  dailyTests: Record<string, Record<string, number | 'A'>>; // dateKey (YYYY-MM-DD) -> studentId -> mark (0-10) or 'A'
  tools?: ClassTools;
  /** stable id of this class across devices (assigned when a class file is first made) */
  classId?: string;
  /** management side: last class-file version sent to the teacher */
  packageVersion?: number;
  /** set on a teacher's phone: where this class came from and which file version it holds */
  teacherLink?: TeacherLink;
}

export interface TeacherLink {
  version: number;
  from: string;
  receivedAt: number;
  /** last time the teacher exported an update file */
  lastSentAt?: number;
}

export type ActiveTab = 'dashboard' | 'students' | 'attendance' | 'dailytest' | 'results' | 'funds' | 'view' | 'settings' | 'classes' | 'collect' | 'inbox' | 'board' | 'forms';

export interface ToastItem {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

export interface ConfirmDialogOptions {
  title?: string;
  icon?: string;
  yesText?: string;
  noText?: string;
  danger?: boolean;
}

export interface PromptDialogOptions {
  title?: string;
  icon?: string;
  yesText?: string;
  noText?: string;
}
