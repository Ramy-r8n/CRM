'use client';

import { Users, TrendingUp, DollarSign, Activity } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const stats = [
  {
    name: 'Total Customers',
    value: '1,250',
    icon: Users,
    change: '+12%',
    changeType: 'positive',
  },
  {
    name: 'New This Month',
    value: '45',
    icon: TrendingUp,
    change: '+8%',
    changeType: 'positive',
  },
  {
    name: 'Revenue',
    value: '$125,000',
    icon: DollarSign,
    change: '+15%',
    changeType: 'positive',
  },
  {
    name: 'Active Deals',
    value: '23',
    icon: Activity,
    change: '-2%',
    changeType: 'negative',
  },
];

const chartData = [
  { name: 'Jan', customers: 400 },
  { name: 'Feb', customers: 300 },
  { name: 'Mar', customers: 500 },
  { name: 'Apr', customers: 280 },
  { name: 'May', customers: 590 },
  { name: 'Jun', customers: 320 },
];

export default function Dashboard() {
  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Dashboard</h1>
        <p className="text-gray-600">Welcome back! Here's what's happening with your business.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
              <div className="p-3 bg-indigo-50 rounded-full">
                <stat.icon className="h-6 w-6 text-indigo-600" />
              </div>
            </div>
            <div className="mt-4">
              <span className={`text-sm font-medium ${
                stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
              }`}>
                {stat.change}
              </span>
              <span className="text-sm text-gray-600 ml-1">from last month</span>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-200">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Customer Growth</h2>
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={chartData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar dataKey="customers" fill="#4F46E5" />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
