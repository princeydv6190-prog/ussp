import { User, UserRole, LeaveStatus, LeaveType, LeaveRequest, DailyLog, AttendanceRecord, Payslip, ExpenseRequest, ExpenseType, ExpenseStatus } from './types';

// Placeholder for the attached logo. Since I cannot directly access the file upload, 
// I am using a generic professional abstract logo URL. 
// If you provided a specific URL, replace it here.
export const LOGO_URL = "https://raw.githubusercontent.com/Tarikul-Islam-Anik/Animated-Fluent-Emojis/master/Emojis/Objects/Briefcase.png"; 

export const MOCK_USERS: User[] = [
  {
    id: 'u1',
    employeeCode: 'USS-001',
    password: 'admin',
    name: 'Sarah Connor',
    mobile: '555-0101',
    role: UserRole.ADMIN,
    avatar: 'https://picsum.photos/200/200?random=1',
    department: 'Human Resources',
    position: 'HR Director',
    joinDate: '2020-01-15',
    salary: 120000
  },
  {
    id: 'u2',
    employeeCode: 'USS-101',
    password: 'user123',
    name: 'John Smith',
    mobile: '555-0102',
    role: UserRole.EMPLOYEE,
    avatar: 'https://picsum.photos/200/200?random=2',
    department: 'Engineering',
    position: 'Senior Frontend Dev',
    joinDate: '2021-03-10',
    salary: 95000
  },
  {
    id: 'u3',
    employeeCode: 'USS-102',
    password: 'user123',
    name: 'Emily Chen',
    mobile: '555-0103',
    role: UserRole.EMPLOYEE,
    avatar: 'https://picsum.photos/200/200?random=3',
    department: 'Design',
    position: 'Product Designer',
    joinDate: '2022-06-01',
    salary: 88000
  },
];

export const MOCK_LEAVES: LeaveRequest[] = [
  {
    id: 'l1',
    userId: 'u2',
    userName: 'John Smith',
    type: LeaveType.VACATION,
    startDate: '2023-11-15',
    endDate: '2023-11-20',
    reason: 'Family trip to Hawaii',
    status: LeaveStatus.APPROVED,
  },
  {
    id: 'l2',
    userId: 'u3',
    userName: 'Emily Chen',
    type: LeaveType.SICK,
    startDate: '2023-12-01',
    endDate: '2023-12-02',
    reason: 'Flu symptoms',
    status: LeaveStatus.PENDING,
  },
];

export const MOCK_EXPENSES: ExpenseRequest[] = [
  {
    id: 'e1',
    userId: 'u2',
    userName: 'John Smith',
    date: '2023-10-20',
    type: ExpenseType.TRAVEL,
    amount: 150.00,
    description: 'Uber to Client Meeting',
    status: ExpenseStatus.PENDING,
  },
  {
    id: 'e2',
    userId: 'u3',
    userName: 'Emily Chen',
    date: '2023-10-18',
    type: ExpenseType.EQUIPMENT,
    amount: 45.99,
    description: 'Wireless Mouse',
    status: ExpenseStatus.APPROVED,
  }
];

export const MOCK_LOGS: DailyLog[] = [
  {
    id: 'log1',
    userId: 'u2',
    date: '2023-10-25',
    hoursWorked: 8,
    tasksCompleted: 'Fixed login bug, updated README, attended standup.',
    mood: 'Happy',
  },
  {
    id: 'log2',
    userId: 'u2',
    date: '2023-10-26',
    hoursWorked: 9,
    tasksCompleted: 'Deployed production build. Encountered merge conflicts.',
    mood: 'Stressed',
    blockers: 'Waiting for API docs',
  },
];

export const MOCK_ATTENDANCE: AttendanceRecord[] = [
  {
    id: 'att1',
    userId: 'u2',
    date: new Date().toISOString().split('T')[0], // Today
    punchInTime: '09:00 AM',
    location: { lat: 37.7749, lng: -122.4194, address: 'San Francisco HQ' },
    status: 'PRESENT'
  },
  {
    id: 'att2',
    userId: 'u2',
    date: '2023-10-25',
    punchInTime: '09:15 AM',
    punchOutTime: '06:00 PM',
    location: { lat: 37.7749, lng: -122.4194, address: 'Remote' },
    status: 'PRESENT'
  },
  {
    id: 'att3',
    userId: 'u3',
    date: '2023-10-25',
    punchInTime: '09:00 AM',
    punchOutTime: '05:00 PM',
    location: { lat: 37.7749, lng: -122.4194, address: 'Office' },
    status: 'PRESENT'
  }
];

export const MOCK_PAYSLIPS: Payslip[] = [
  {
    id: 'pay1',
    userId: 'u2',
    month: '2023-09',
    basicSalary: 5000,
    hra: 2000,
    allowances: 500,
    deductions: 400,
    netPay: 7100,
    presentDays: 22,
    totalWorkingDays: 22,
    generatedDate: '2023-09-30'
  },
  {
    id: 'pay2',
    userId: 'u2',
    month: '2023-08',
    basicSalary: 5000,
    hra: 2000,
    allowances: 500,
    deductions: 400,
    netPay: 7100,
    presentDays: 23,
    totalWorkingDays: 23,
    generatedDate: '2023-08-31'
  }
];