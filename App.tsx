import React, { useState } from 'react';
import { HashRouter as Router } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import EmployeeView from './components/EmployeeView';
import AdminView from './components/AdminView';
import { MOCK_USERS, MOCK_LEAVES, MOCK_LOGS, MOCK_ATTENDANCE, MOCK_PAYSLIPS, MOCK_EXPENSES, LOGO_URL } from './constants';
import { User, LeaveRequest, DailyLog, UserRole, LeaveStatus, AttendanceRecord, Payslip, ExpenseRequest, ExpenseStatus } from './types';
import { ShieldCheck, Lock, User as UserIcon } from 'lucide-react';

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  
  // Data State
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [leaves, setLeaves] = useState<LeaveRequest[]>(MOCK_LEAVES);
  const [logs, setLogs] = useState<DailyLog[]>(MOCK_LOGS);
  const [attendance, setAttendance] = useState<AttendanceRecord[]>(MOCK_ATTENDANCE);
  const [payslips, setPayslips] = useState<Payslip[]>(MOCK_PAYSLIPS);
  const [expenses, setExpenses] = useState<ExpenseRequest[]>(MOCK_EXPENSES);
  
  const [activeTab, setActiveTab] = useState('dashboard');

  // Login Form State
  const [loginCode, setLoginCode] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginError, setLoginError] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const user = users.find(u => u.employeeCode === loginCode && u.password === loginPass);
    if (user) {
      setCurrentUser(user);
      setActiveTab('dashboard');
      setLoginError('');
    } else {
      setLoginError('Invalid Employee Code or Password');
    }
  };

  const handleLogout = () => {
    setCurrentUser(null);
    setLoginCode('');
    setLoginPass('');
    setActiveTab('dashboard');
  };

  const addLeave = (leaveData: Omit<LeaveRequest, 'id' | 'status' | 'userId' | 'userName'>) => {
    if (!currentUser) return;
    const newLeave: LeaveRequest = {
      id: `l${Date.now()}`,
      userId: currentUser.id,
      userName: currentUser.name,
      status: LeaveStatus.PENDING,
      ...leaveData
    };
    setLeaves([...leaves, newLeave]);
  };

  const addLog = (logData: Omit<DailyLog, 'id' | 'userId'>) => {
    if (!currentUser) return;
    const newLog: DailyLog = {
      id: `log${Date.now()}`,
      userId: currentUser.id,
      ...logData
    };
    setLogs([newLog, ...logs]);
  };

  const addExpense = (expData: Omit<ExpenseRequest, 'id' | 'status' | 'userId' | 'userName'>) => {
    if (!currentUser) return;
    const newExp: ExpenseRequest = {
        id: `exp${Date.now()}`,
        userId: currentUser.id,
        userName: currentUser.name,
        status: ExpenseStatus.PENDING,
        ...expData
    };
    setExpenses([newExp, ...expenses]);
  };

  const updateLeaveStatus = (id: string, status: LeaveStatus) => {
    setLeaves(leaves.map(l => l.id === id ? { ...l, status } : l));
  };

  const updateExpenseStatus = (id: string, status: ExpenseStatus) => {
    setExpenses(expenses.map(e => e.id === id ? { ...e, status } : e));
  };

  const handleGeneratePayslip = (slip: Payslip) => {
    setPayslips([slip, ...payslips]);
  };

  const handlePunch = (type: 'IN' | 'OUT', location: { lat: number; lng: number }) => {
     if (!currentUser) return;
     const now = new Date();
     const timeStr = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
     const todayStr = now.toISOString().split('T')[0];

     if (type === 'IN') {
        const newRecord: AttendanceRecord = {
          id: `att${Date.now()}`,
          userId: currentUser.id,
          date: todayStr,
          punchInTime: timeStr,
          location: { ...location, address: 'Logged via GPS' },
          status: 'PRESENT'
        };
        setAttendance([newRecord, ...attendance]);
     } else {
        setAttendance(attendance.map(a => 
          a.userId === currentUser.id && a.date === todayStr 
            ? { ...a, punchOutTime: timeStr }
            : a
        ));
     }
  };

  const addNewEmployee = (user: User) => {
    setUsers([...users, user]);
  };

  if (!currentUser) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-900 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-600/20 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px]"></div>

        <div className="bg-white w-full max-w-md p-10 rounded-3xl shadow-2xl relative z-10 animate-in fade-in zoom-in duration-300">
          <div className="flex justify-center mb-8">
            <div className="bg-indigo-600 p-4 rounded-xl shadow-lg shadow-indigo-300">
               {/* Use the same logo here as well if possible, or keep the icon */}
               <img src={LOGO_URL} className="w-12 h-12 object-contain filter brightness-0 invert" alt="Logo"/>
            </div>
          </div>
          <h1 className="text-3xl font-bold text-center text-slate-800 mb-1">USS HRMS</h1>
          <p className="text-center text-slate-500 mb-8">Secure Workforce Portal</p>
          
          <form onSubmit={handleLogin} className="space-y-5">
             <div className="relative">
               <UserIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
               <input 
                 type="text" 
                 placeholder="Employee Code" 
                 value={loginCode}
                 onChange={(e) => setLoginCode(e.target.value)}
                 className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition text-slate-800"
               />
             </div>
             <div className="relative">
               <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400" size={18} />
               <input 
                 type="password" 
                 placeholder="Password" 
                 value={loginPass}
                 onChange={(e) => setLoginPass(e.target.value)}
                 className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 transition text-slate-800"
               />
             </div>
             
             {loginError && <p className="text-red-500 text-sm text-center font-medium bg-red-50 py-2 rounded-lg">{loginError}</p>}

             <button type="submit" className="w-full bg-indigo-600 text-white font-bold py-3.5 rounded-xl hover:bg-indigo-700 transition shadow-lg shadow-indigo-200 transform active:scale-[0.98]">
               Sign In
             </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-xs text-slate-400">
              Demo Admin: USS-001 / admin <br/>
              Demo Emp: USS-101 / user123
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <Router>
      <div className="flex h-screen overflow-hidden bg-slate-50 font-sans text-slate-900">
        <Sidebar 
          role={currentUser.role} 
          activeTab={activeTab} 
          setActiveTab={setActiveTab} 
          onLogout={handleLogout} 
        />
        
        <main className="flex-1 overflow-y-auto relative">
          {currentUser.role === UserRole.EMPLOYEE && (
            <EmployeeView 
              user={currentUser} 
              leaves={leaves} 
              logs={logs}
              attendance={attendance}
              payslips={payslips}
              expenses={expenses}
              activeTab={activeTab}
              onAddLeave={addLeave} 
              onAddLog={addLog} 
              onAddExpense={addExpense}
              onPunch={handlePunch}
            />
          )}

          {currentUser.role === UserRole.ADMIN && (
            <AdminView 
              users={users} 
              leaves={leaves} 
              logs={logs}
              attendance={attendance}
              expenses={expenses}
              activeTab={activeTab}
              onUpdateLeaveStatus={updateLeaveStatus} 
              onAddEmployee={addNewEmployee}
              onGeneratePayslip={handleGeneratePayslip}
              onUpdateExpenseStatus={updateExpenseStatus}
            />
          )}
        </main>
      </div>
    </Router>
  );
};

export default App;