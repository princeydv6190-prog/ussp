export enum UserRole {
  ADMIN = 'ADMIN',
  EMPLOYEE = 'EMPLOYEE',
}

export enum LeaveStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

export enum LeaveType {
  SICK = 'SICK',
  VACATION = 'VACATION',
  PERSONAL = 'PERSONAL',
}

export enum ExpenseStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED',
}

export enum ExpenseType {
  TRAVEL = 'TRAVEL',
  FOOD = 'FOOD',
  EQUIPMENT = 'EQUIPMENT',
  OTHER = 'OTHER',
}

export interface User {
  id: string;
  employeeCode: string; // Used for login
  password?: string;    // Used for login
  name: string;
  mobile: string;      // Replaces email
  role: UserRole;
  avatar: string;
  department: string;
  position: string;
  joinDate: string;
  salary: number;
}

export interface LeaveRequest {
  id: string;
  userId: string;
  userName: string;
  type: LeaveType;
  startDate: string;
  endDate: string;
  reason: string;
  status: LeaveStatus;
}

export interface ExpenseRequest {
  id: string;
  userId: string;
  userName: string;
  date: string;
  type: ExpenseType;
  amount: number;
  description: string;
  attachment?: string; // Base64 string of the image
  status: ExpenseStatus;
}

export interface DailyLog {
  id: string;
  userId: string;
  date: string;
  hoursWorked: number;
  tasksCompleted: string;
  mood: 'Happy' | 'Neutral' | 'Stressed' | 'Tired';
  blockers?: string;
}

export interface AttendanceRecord {
  id: string;
  userId: string;
  date: string;
  punchInTime: string;
  punchOutTime?: string;
  location: {
    lat: number;
    lng: number;
    address?: string; // Optional mock address
  };
  status: 'PRESENT' | 'ABSENT' | 'HALF_DAY';
}

export interface Payslip {
  id: string;
  userId: string;
  month: string; // e.g., "2023-10"
  basicSalary: number;
  hra: number;
  allowances: number;
  deductions: number;
  netPay: number;
  presentDays: number;
  totalWorkingDays: number;
  generatedDate: string;
}

export interface AIInsight {
  sentiment: 'Positive' | 'Neutral' | 'Negative' | 'Burnout Risk';
  summary: string;
  recommendation: string;
}