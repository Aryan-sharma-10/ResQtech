import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Activity, Users, Truck, AlertOctagon, TrendingUp, Search, Clock, ShieldCheck, MapPin, Zap } from 'lucide-react';
import {
  AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip,
  ResponsiveContainer, Legend, RadialBarChart, RadialBar
} from 'recharts';

// Mock Data
const responseTimeData = [
  { name: 'Jan', avgTime: 12.5, incidents: 180 },
  { name: 'Feb', avgTime: 11.2, incidents: 210 },
  { name: 'Mar', avgTime: 10.8, incidents: 245 },
  { name: 'Apr', avgTime: 9.5, incidents: 290 },
  { name: 'May', avgTime: 8.7, incidents: 310 },
  { name: 'Jun', avgTime: 8.1, incidents: 330 },
  { name: 'Jul', avgTime: 7.6, incidents: 358 },
  { name: 'Aug', avgTime: 7.2, incidents: 380 },
];

const emergencyTypeData = [
  { name: 'Cardiac', value: 28, color: '#E53E3E' },
  { name: 'Accident', value: 24, color: '#3182CE' },
  { name: 'Maternity', value: 18, color: '#38A169' },
  { name: 'Snake Bite', value: 12, color: '#D69E2E' },
  { name: 'Breathing', value: 10, color: '#805AD5' },
  { name: 'Other', value: 8, color: '#718096' },
];

const dailyDispatchData = [
  { day: 'Mon', dispatches: 42, resolved: 40 },
  { day: 'Tue', dispatches: 38, resolved: 37 },
  { day: 'Wed', dispatches: 55, resolved: 52 },
  { day: 'Thu', dispatches: 47, resolved: 45 },
  { day: 'Fri', dispatches: 61, resolved: 58 },
  { day: 'Sat', dispatches: 34, resolved: 33 },
  { day: 'Sun', dispatches: 29, resolved: 28 },
];

const hourlyActivityData = [
  { hour: '00', calls: 5 }, { hour: '02', calls: 3 }, { hour: '04', calls: 4 },
  { hour: '06', calls: 12 }, { hour: '08', calls: 28 }, { hour: '10', calls: 35 },
  { hour: '12', calls: 22 }, { hour: '14', calls: 30 }, { hour: '16', calls: 38 },
  { hour: '18', calls: 45 }, { hour: '20', calls: 32 }, { hour: '22', calls: 15 },
];

const fleetStatusData = [
  { name: 'Active', value: 86, fill: '#38A169' },
  { name: 'Busy', value: 42, fill: '#E53E3E' },
  { name: 'Maintenance', value: 12, fill: '#D69E2E' },
  { name: 'Offline', value: 20, fill: '#4A5568' },
];

const districtPerformance = [
  { district: 'Pune', score: 94, dispatches: 580, avgTime: '6.2m' },
  { district: 'Nashik', score: 89, dispatches: 420, avgTime: '7.1m' },
  { district: 'Thane', score: 91, dispatches: 510, avgTime: '6.8m' },
  { district: 'Kolhapur', score: 86, dispatches: 310, avgTime: '8.4m' },
  { district: 'Raigad', score: 82, dispatches: 220, avgTime: '9.1m' },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#12121a] border border-white/10 rounded-xl p-3 shadow-2xl text-sm">
        <p className="text-slate-400 mb-1 font-medium">{label}</p>
        {payload.map((entry, i) => (
          <p key={i} style={{ color: entry.color }} className="font-semibold">
            {entry.name}: {entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    { title: "Active Emergencies", value: "14", icon: AlertOctagon, color: "text-resq-red", bg: "bg-resq-red/10", trend: "+2 this hour", trendUp: true },
    { title: "Available Drivers", value: "86", icon: Truck, color: "text-resq-green", bg: "bg-resq-green/10", trend: "12 busy", trendUp: false },
    { title: "Total Users", value: "12.4k", icon: Users, color: "text-blue-400", bg: "bg-blue-400/10", trend: "+120 today", trendUp: true },
    { title: "Avg Response", value: "7.2m", icon: Clock, color: "text-purple-400", bg: "bg-purple-400/10", trend: "-0.5m this week", trendUp: true },
  ];

  const recentIncidents = [
    { id: "INC-001", type: "Cardiac Arrest", location: "Sector 4, Pune", driver: "MH 14 AB 1234", status: "In Progress", time: "10 mins ago" },
    { id: "INC-002", type: "Road Accident", location: "Highway 66", driver: "MH 12 XY 9088", status: "Resolved", time: "1 hour ago" },
    { id: "INC-003", type: "Maternity", location: "Khed Village", driver: "MH 04 PQ 1122", status: "Dispatched", time: "2 mins ago" },
    { id: "INC-004", type: "Fire Burn", location: "MIDC Bhosari", driver: "MH 14 MN 3344", status: "Resolved", time: "3 hours ago" },
    { id: "INC-005", type: "Snake Bite", location: "Taluka Junnar", driver: "MH 04 AB 7788", status: "In Progress", time: "8 mins ago" },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12 px-4 bg-[#050508]">
      <div className="max-w-7xl mx-auto space-y-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Central Dispatch Hub</h1>
            <p className="text-slate-400">System overview, analytics, and live monitoring.</p>
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
              <input 
                type="text" 
                placeholder="Search incidents, drivers..." 
                className="bg-white/5 border border-white/10 rounded-xl py-2.5 pl-10 pr-4 text-white focus:outline-none focus:border-resq-blue/50 w-full md:w-72"
              />
            </div>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex gap-2 bg-white/5 border border-white/10 p-1.5 rounded-2xl w-fit">
          {['overview', 'analytics', 'operations'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 rounded-xl font-medium capitalize text-sm transition-all ${
                activeTab === tab 
                  ? 'bg-resq-blue text-white shadow-[0_0_15px_rgba(49,130,206,0.3)]' 
                  : 'text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Stats Grid — Always visible */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {stats.map((stat, index) => (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.08 }}
              key={index} 
              className="bg-white/5 border border-white/10 rounded-3xl p-6 relative overflow-hidden group hover:border-white/20 transition-all"
            >
              <div className="absolute top-0 right-0 p-5 opacity-10 transform group-hover:scale-110 transition-transform">
                <stat.icon className={`w-16 h-16 ${stat.color}`} />
              </div>
              <div className={`w-11 h-11 ${stat.bg} rounded-2xl flex items-center justify-center mb-4`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
              <h3 className="text-slate-400 font-medium text-sm mb-1">{stat.title}</h3>
              <div className="text-3xl font-bold text-white mb-2">{stat.value}</div>
              <div className={`text-xs font-medium flex items-center gap-1 ${stat.trendUp ? 'text-resq-green' : 'text-slate-500'}`}>
                <TrendingUp className="w-3.5 h-3.5" /> {stat.trend}
              </div>
            </motion.div>
          ))}
        </div>

        {/* ════════════ OVERVIEW TAB ════════════ */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            {/* Two charts side by side */}
            <div className="grid lg:grid-cols-2 gap-6">
              {/* Response Time Trend */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white/5 border border-white/10 rounded-3xl p-6"
              >
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h3 className="text-lg font-bold text-white">Response Time Trend</h3>
                    <p className="text-slate-500 text-sm">Avg response time in minutes (last 8 months)</p>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-resq-green bg-resq-green/10 px-3 py-1 rounded-full">
                    <TrendingUp className="w-4 h-4" /> -42% improved
                  </div>
                </div>
                <ResponsiveContainer width="100%" height={260}>
                  <AreaChart data={responseTimeData}>
                    <defs>
                      <linearGradient id="colorTime" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3182CE" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#3182CE" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1a1a2e" />
                    <XAxis dataKey="name" stroke="#475569" fontSize={12} />
                    <YAxis stroke="#475569" fontSize={12} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="avgTime" name="Avg Minutes" stroke="#3182CE" fill="url(#colorTime)" strokeWidth={3} />
                  </AreaChart>
                </ResponsiveContainer>
              </motion.div>

              {/* Emergency Types Breakdown */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white/5 border border-white/10 rounded-3xl p-6"
              >
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-white">Emergency Types</h3>
                  <p className="text-slate-500 text-sm">Distribution of emergency cases</p>
                </div>
                <div className="flex items-center gap-4">
                  <ResponsiveContainer width="50%" height={220}>
                    <PieChart>
                      <Pie 
                        data={emergencyTypeData} 
                        cx="50%" cy="50%" 
                        innerRadius={55} outerRadius={85} 
                        paddingAngle={4}
                        dataKey="value"
                      >
                        {emergencyTypeData.map((entry, i) => (
                          <Cell key={i} fill={entry.color} stroke="transparent" />
                        ))}
                      </Pie>
                      <Tooltip content={<CustomTooltip />} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="space-y-2.5 flex-1">
                    {emergencyTypeData.map((item, i) => (
                      <div key={i} className="flex items-center justify-between text-sm">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                          <span className="text-slate-300">{item.name}</span>
                        </div>
                        <span className="text-white font-semibold">{item.value}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Incidents Table */}
            <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
              <div className="px-6 py-5 border-b border-white/10 flex justify-between items-center">
                <h2 className="text-lg font-bold text-white">Live Operations</h2>
                <span className="text-xs text-slate-500 bg-white/5 px-3 py-1 rounded-full">{recentIncidents.length} active</span>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-white/[0.03] border-b border-white/10 text-slate-500 text-xs uppercase tracking-wider">
                      <th className="p-4 pl-6 font-medium">ID</th>
                      <th className="p-4 font-medium">Type / Location</th>
                      <th className="p-4 font-medium">Driver Unit</th>
                      <th className="p-4 font-medium">Status</th>
                      <th className="p-4 pr-6 font-medium text-right">Time</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {recentIncidents.map((inc, i) => (
                      <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                        <td className="p-4 pl-6 font-mono text-slate-400 text-sm">{inc.id}</td>
                        <td className="p-4">
                          <div className="font-medium text-white text-sm">{inc.type}</div>
                          <div className="text-xs text-slate-500 flex items-center gap-1 mt-0.5"><MapPin className="w-3 h-3" />{inc.location}</div>
                        </td>
                        <td className="p-4 text-slate-300 text-sm">
                          <div className="flex items-center gap-2"><Truck className="w-4 h-4 text-slate-500" /> {inc.driver}</div>
                        </td>
                        <td className="p-4">
                          <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider
                            ${inc.status === 'In Progress' ? 'bg-orange-500/10 text-orange-400 border border-orange-500/20' : 
                              inc.status === 'Resolved' ? 'bg-resq-green/10 text-resq-green border border-resq-green/20' : 
                              'bg-resq-red/10 text-resq-red border border-resq-red/20'}
                          `}>
                            {inc.status}
                          </span>
                        </td>
                        <td className="p-4 pr-6 text-right text-slate-500 text-xs">{inc.time}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* ════════════ ANALYTICS TAB ════════════ */}
        {activeTab === 'analytics' && (
          <div className="space-y-8">
            {/* Weekly dispatches */}
            <div className="grid lg:grid-cols-3 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="lg:col-span-2 bg-white/5 border border-white/10 rounded-3xl p-6"
              >
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-white">Weekly Dispatch Report</h3>
                  <p className="text-slate-500 text-sm">Dispatches vs Resolved emergencies this week</p>
                </div>
                <ResponsiveContainer width="100%" height={280}>
                  <BarChart data={dailyDispatchData} barGap={4}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1a1a2e" />
                    <XAxis dataKey="day" stroke="#475569" fontSize={12} />
                    <YAxis stroke="#475569" fontSize={12} />
                    <Tooltip content={<CustomTooltip />} />
                    <Legend iconType="circle" wrapperStyle={{ fontSize: '12px', color: '#94a3b8' }} />
                    <Bar dataKey="dispatches" name="Dispatched" fill="#E53E3E" radius={[6, 6, 0, 0]} barSize={20} />
                    <Bar dataKey="resolved" name="Resolved" fill="#38A169" radius={[6, 6, 0, 0]} barSize={20} />
                  </BarChart>
                </ResponsiveContainer>
              </motion.div>

              {/* Fleet Status Radial */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white/5 border border-white/10 rounded-3xl p-6"
              >
                <div className="mb-4">
                  <h3 className="text-lg font-bold text-white">Fleet Status</h3>
                  <p className="text-slate-500 text-sm">Vehicle availability</p>
                </div>
                <ResponsiveContainer width="100%" height={200}>
                  <RadialBarChart
                    cx="50%" cy="50%" innerRadius="30%" outerRadius="90%"
                    data={fleetStatusData} startAngle={90} endAngle={-270}
                  >
                    <RadialBar background={{ fill: '#1a1a2e' }} dataKey="value" cornerRadius={6} />
                    <Tooltip content={<CustomTooltip />} />
                  </RadialBarChart>
                </ResponsiveContainer>
                <div className="grid grid-cols-2 gap-2 mt-2">
                  {fleetStatusData.map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: item.fill }}></div>
                      <span className="text-slate-400">{item.name}</span>
                      <span className="text-white font-semibold ml-auto">{item.value}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            {/* Hourly Activity */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/5 border border-white/10 rounded-3xl p-6"
            >
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h3 className="text-lg font-bold text-white">Hourly SOS Activity</h3>
                  <p className="text-slate-500 text-sm">Peak emergency hours during the day</p>
                </div>
                <div className="text-sm text-slate-400 bg-white/5 px-3 py-1 rounded-full">
                  Peak: <span className="text-resq-red font-semibold">6 PM</span>
                </div>
              </div>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={hourlyActivityData}>
                  <defs>
                    <linearGradient id="colorCalls" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#E53E3E" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#E53E3E" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1a1a2e" />
                  <XAxis dataKey="hour" stroke="#475569" fontSize={11} />
                  <YAxis stroke="#475569" fontSize={11} />
                  <Tooltip content={<CustomTooltip />} />
                  <Line type="monotone" dataKey="calls" name="SOS Calls" stroke="#E53E3E" strokeWidth={3} dot={{ fill: '#E53E3E', strokeWidth: 0, r: 4 }} activeDot={{ r: 6 }} />
                </LineChart>
              </ResponsiveContainer>
            </motion.div>

            {/* District Table */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden"
            >
              <div className="px-6 py-5 border-b border-white/10">
                <h3 className="text-lg font-bold text-white">District Performance</h3>
                <p className="text-sm text-slate-500">Ranked by efficiency score</p>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-white/[0.03] border-b border-white/10 text-slate-500 text-xs uppercase tracking-wider">
                      <th className="p-4 pl-6 font-medium">District</th>
                      <th className="p-4 font-medium">Score</th>
                      <th className="p-4 font-medium">Total Dispatches</th>
                      <th className="p-4 font-medium">Avg Response</th>
                      <th className="p-4 pr-6 font-medium">Performance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {districtPerformance.map((d, i) => (
                      <tr key={i} className="hover:bg-white/[0.02] transition-colors">
                        <td className="p-4 pl-6 text-white font-semibold text-sm flex items-center gap-2">
                          <MapPin className="w-4 h-4 text-slate-500" /> {d.district}
                        </td>
                        <td className="p-4">
                          <span className={`font-bold text-sm ${d.score >= 90 ? 'text-resq-green' : d.score >= 85 ? 'text-blue-400' : 'text-orange-400'}`}>
                            {d.score}/100
                          </span>
                        </td>
                        <td className="p-4 text-slate-300 text-sm">{d.dispatches}</td>
                        <td className="p-4 text-slate-300 text-sm">{d.avgTime}</td>
                        <td className="p-4 pr-6">
                          <div className="w-full bg-white/5 rounded-full h-2.5">
                            <div 
                              className={`h-2.5 rounded-full ${d.score >= 90 ? 'bg-resq-green' : d.score >= 85 ? 'bg-blue-400' : 'bg-orange-400'}`}
                              style={{ width: `${d.score}%` }}
                            ></div>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </motion.div>
          </div>
        )}

        {/* ════════════ OPERATIONS TAB ════════════ */}
        {activeTab === 'operations' && (
          <div className="space-y-8">
            {/* Infographic Cards */}
            <div className="grid md:grid-cols-3 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-gradient-to-br from-resq-red/20 to-transparent border border-resq-red/20 rounded-3xl p-8 text-center"
              >
                <div className="w-16 h-16 bg-resq-red/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <AlertOctagon className="w-8 h-8 text-resq-red" />
                </div>
                <div className="text-4xl font-black text-white mb-1">2,450+</div>
                <div className="text-sm text-slate-400 mb-4">Lives Saved to Date</div>
                <div className="w-full bg-white/5 rounded-full h-2">
                  <div className="bg-resq-red h-2 rounded-full" style={{ width: '78%' }}></div>
                </div>
                <div className="text-xs text-slate-500 mt-2">78% towards Q4 Goal (3,150)</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-gradient-to-br from-resq-green/20 to-transparent border border-resq-green/20 rounded-3xl p-8 text-center"
              >
                <div className="w-16 h-16 bg-resq-green/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <ShieldCheck className="w-8 h-8 text-resq-green" />
                </div>
                <div className="text-4xl font-black text-white mb-1">97.2%</div>
                <div className="text-sm text-slate-400 mb-4">Mission Success Rate</div>
                <div className="w-full bg-white/5 rounded-full h-2">
                  <div className="bg-resq-green h-2 rounded-full" style={{ width: '97%' }}></div>
                </div>
                <div className="text-xs text-slate-500 mt-2">Industry-leading reliability</div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-gradient-to-br from-blue-500/20 to-transparent border border-blue-500/20 rounded-3xl p-8 text-center"
              >
                <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Zap className="w-8 h-8 text-blue-400" />
                </div>
                <div className="text-4xl font-black text-white mb-1">1,200+</div>
                <div className="text-sm text-slate-400 mb-4">Villages Covered</div>
                <div className="w-full bg-white/5 rounded-full h-2">
                  <div className="bg-blue-500 h-2 rounded-full" style={{ width: '60%' }}></div>
                </div>
                <div className="text-xs text-slate-500 mt-2">60% of target coverage (2,000)</div>
              </motion.div>
            </div>

            {/* Two charts */}
            <div className="grid lg:grid-cols-2 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white/5 border border-white/10 rounded-3xl p-6"
              >
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-white">Monthly Incidents Growth</h3>
                  <p className="text-slate-500 text-sm">Volume trend as coverage expands</p>
                </div>
                <ResponsiveContainer width="100%" height={260}>
                  <AreaChart data={responseTimeData}>
                    <defs>
                      <linearGradient id="colorInc" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#38A169" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#38A169" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1a1a2e" />
                    <XAxis dataKey="name" stroke="#475569" fontSize={12} />
                    <YAxis stroke="#475569" fontSize={12} />
                    <Tooltip content={<CustomTooltip />} />
                    <Area type="monotone" dataKey="incidents" name="Incidents" stroke="#38A169" fill="url(#colorInc)" strokeWidth={3} />
                  </AreaChart>
                </ResponsiveContainer>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="bg-white/5 border border-white/10 rounded-3xl p-6"
              >
                <div className="mb-6">
                  <h3 className="text-lg font-bold text-white">Response Time Improvement</h3>
                  <p className="text-slate-500 text-sm">Average minutes from SOS to arrival</p>
                </div>
                <ResponsiveContainer width="100%" height={260}>
                  <LineChart data={responseTimeData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1a1a2e" />
                    <XAxis dataKey="name" stroke="#475569" fontSize={12} />
                    <YAxis stroke="#475569" fontSize={12} domain={[5, 15]} />
                    <Tooltip content={<CustomTooltip />} />
                    <Line type="monotone" dataKey="avgTime" name="Minutes" stroke="#805AD5" strokeWidth={3} dot={{ fill: '#805AD5', strokeWidth: 0, r: 5 }} />
                  </LineChart>
                </ResponsiveContainer>
              </motion.div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default AdminDashboard;
