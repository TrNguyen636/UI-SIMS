import React from 'react';
import { motion } from 'framer-motion';
import {
  Users,
  GraduationCap,
  BookOpen,
  TrendingUp,
  TrendingDown,
  ArrowUpRight,
  MoreVertical,
  Calendar
} from 'lucide-react';

const Dashboard = () => {
  const stats = [
    { label: 'Total Students', value: '1,245', trend: '+12.5%', isUp: true, icon: GraduationCap },
    { label: 'Total Courses', value: '86', trend: '+3.2%', isUp: true, icon: BookOpen },
    { label: 'Total Teachers', value: '120', trend: '-2.4%', isUp: false, icon: Users },
    { label: 'Active Classes', value: '42', trend: '+8.1%', isUp: true, icon: TrendingUp },
  ];

  const departmentData = [
    { name: 'IT', count: 450, color: 'var(--theme-primary)' },
    { name: 'Business', count: 320, color: 'var(--theme-primaryDark)' },
    { name: 'Design', count: 210, color: 'var(--theme-primary)' },
    { name: 'Language', count: 180, color: 'var(--theme-primaryDark)' },
    { name: 'Art', count: 85, color: 'var(--theme-primary)' },
  ];

  const topStudents = [
    { name: 'Lê Hoàng C', class: 'SE1501', gpa: '3.92', status: 'Excellent', image: 'https://ui-avatars.com/api/?name=LHC&background=aa3bff&color=fff' },
    { name: 'Phạm Thị D', class: 'BA1402', gpa: '3.85', status: 'Excellent', image: 'https://ui-avatars.com/api/?name=PTD&background=3b82f6&color=fff' },
    { name: 'Nguyễn Văn E', class: 'SE1501', gpa: '3.78', status: 'Good', image: 'https://ui-avatars.com/api/?name=NVE&background=10b981&color=fff' },
    { name: 'Trần Mỹ F', class: 'DS1203', gpa: '3.75', status: 'Good', image: 'https://ui-avatars.com/api/?name=TMF&background=f59e0b&color=fff' },
    { name: 'Đặng Quốc G', class: 'SE1501', gpa: '3.72', status: 'Good', image: 'https://ui-avatars.com/api/?name=DQG&background=ef4444&color=fff' },
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-8 text-[var(--theme-text)]"
    >
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <h2 className="text-3xl font-black tracking-tight text-[var(--theme-text)]">Overview Dashboard</h2>
          <p className="text-[var(--theme-text)]/60 mt-1 font-bold">Welcome back! Here's what's happening today.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          <button className="flex items-center justify-center gap-2 px-4 py-3 bg-[var(--theme-sidebarBg)] border border-[var(--theme-border)] rounded-[8px] text-sm font-bold text-[var(--theme-text)] hover:bg-[var(--theme-hover)] transition-all shadow-none w-full sm:w-auto">
            <Calendar size={18} />
            Oct 12 - Oct 18, 2026
          </button>
          <button className="px-6 py-3 bg-[var(--theme-primary)] text-white rounded-[8px] text-sm font-black hover:opacity-90 transition-all shadow-none w-full sm:w-auto">
            Export Report
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <motion.div
            key={idx}
            whileHover={{ y: -5 }}
            className="bg-[var(--theme-sidebarBg)] p-6 rounded-[8px] border border-[var(--theme-border)] shadow-none relative overflow-hidden group transition-all duration-300"
          >
            <div className="absolute top-0 right-0 w-24 h-24 bg-[var(--theme-primary)]/5 rounded-full -mr-8 -mt-8 transition-transform group-hover:scale-150 duration-700"></div>

            <div className="flex items-start justify-between mb-4 relative z-10">
              <div className="w-12 h-12 rounded-[8px] flex items-center justify-center text-white shadow-none bg-[var(--theme-primary)] transition-colors duration-300">
                <stat.icon size={24} />
              </div>
              <div className={`flex items-center gap-1 text-sm font-black ${stat.isUp ? 'text-green-500' : 'text-red-500'}`}>
                {stat.isUp ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
                {stat.trend}
              </div>
            </div>

            <div className="relative z-10">
              <p className="text-[var(--theme-text)]/40 text-[10px] font-black uppercase tracking-widest">{stat.label}</p>
              <h3 className="text-3xl font-black text-[var(--theme-text)] mt-1">{stat.value}</h3>
              <p className="text-[10px] text-[var(--theme-text)]/40 mt-2 flex items-center gap-1 font-bold">
                <ArrowUpRight size={12} />
                Higher than last month
              </p>
            </div>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Chart Section */}
        <div className="bg-[var(--theme-sidebarBg)] p-8 rounded-[8px] border border-[var(--theme-border)] shadow-none lg:col-span-1 flex flex-col transition-colors duration-300">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-black text-[var(--theme-text)]">Students by Dept</h3>
            <button className="text-[var(--theme-text)]/40 hover:text-[var(--theme-primary)] p-2 hover:bg-[var(--theme-hover)] rounded-[8px] transition-all">
              <MoreVertical size={20} />
            </button>
          </div>

          <div className="flex-1 flex flex-col justify-between space-y-6">
            {departmentData.map((dept, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex justify-between text-sm font-black">
                  <span className="text-[var(--theme-text)]/80">{dept.name}</span>
                  <span className="text-[var(--theme-text)]">{dept.count} students</span>
                </div>
                <div className="h-3 w-full bg-[var(--theme-hover)]/30 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${(dept.count / 450) * 100}%` }}
                    transition={{ duration: 1, delay: idx * 0.1 }}
                    className="h-full rounded-full shadow-none"
                    style={{ backgroundColor: dept.color }}
                  ></motion.div>
                </div>
              </div>
            ))}
          </div>

          <button className="mt-8 w-full py-4 bg-[var(--theme-bg)] hover:bg-[var(--theme-hover)] text-[var(--theme-text)]/70 hover:text-[var(--theme-text)] rounded-[8px] font-black text-sm transition-all border border-[var(--theme-border)]">
            View All Departments
          </button>
        </div>

        {/* Top Students Table */}
        <div className="bg-[var(--theme-sidebarBg)] p-5 sm:p-8 rounded-[8px] border border-[var(--theme-border)] shadow-none lg:col-span-2 transition-colors duration-300">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg sm:text-xl font-black text-[var(--theme-text)]">Top 5 Students (GPA)</h3>
            <div className="flex gap-2">
              <span className="px-3 py-1 bg-[var(--theme-hover)] text-[var(--theme-primary)] text-[10px] font-black uppercase tracking-wider rounded-[8px]">Fall 2026</span>
            </div>
          </div>

          <div className="overflow-x-auto -mx-1 sm:mx-0 custom-scrollbar">
            <table className="w-full min-w-[480px] text-left">
              <thead>
                <tr className="text-[var(--theme-text)]/40 text-[10px] font-black uppercase tracking-widest border-b border-[var(--theme-border)]">
                  <th className="pb-4 px-3">Student</th>
                  <th className="pb-4 px-3">Class</th>
                  <th className="pb-4 px-3">GPA</th>
                  <th className="pb-4 px-3 text-right">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--theme-border)]">
                {topStudents.map((student, idx) => (
                  <tr key={idx} className="group hover:bg-[var(--theme-hover)]/20 transition-colors hover:no-underline">
                    <td className="py-4 px-3 font-normal group-hover:no-underline">
                      <div className="flex items-center gap-3">
                        <img src={student.image} className="w-10 h-10 rounded-[8px] border-2 border-[var(--theme-sidebarBg)] flex-shrink-0" alt="" />
                        <span className="font-normal text-[var(--theme-text)] group-hover:text-[var(--theme-primary)] transition-colors whitespace-nowrap">{student.name}</span>
                      </div>
                    </td>
                    <td className="py-4 px-3 font-normal group-hover:no-underline">
                      <span className="px-2.5 py-1 bg-[var(--theme-hover)] text-[var(--theme-text)]/70 text-[10px] font-normal rounded-[8px]">{student.class}</span>
                    </td>
                    <td className="py-4 px-3 font-normal group-hover:no-underline">
                      <span className="text-lg font-normal text-[var(--theme-text)]">{student.gpa}</span>
                    </td>
                    <td className="py-4 px-3 text-right font-normal group-hover:no-underline">
                      <span className={`px-3 py-1 rounded-[8px] text-[10px] font-black uppercase tracking-tighter ${student.status === 'Excellent' ? 'bg-green-100 text-green-600' : 'bg-[var(--theme-primary)]/10 text-[var(--theme-primary)]'
                        }`}>
                        {student.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <button className="mt-8 w-full py-4 border-2 border-dashed border-[var(--theme-border)] hover:border-[var(--theme-primary)]/30 hover:bg-[var(--theme-primary)]/5 text-[var(--theme-text)]/40 hover:text-[var(--theme-primary)] rounded-[8px] font-black text-sm transition-all">
            + View Full Student Rankings
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default Dashboard;
