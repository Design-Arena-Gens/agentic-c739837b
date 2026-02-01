'use client'

import { useState } from 'react'
import {
  Server, Users, Briefcase, Shield, Heart, DollarSign,
  Plane, Building, Car, Wrench, Coffee, ShoppingBag,
  TrendingUp, AlertTriangle, Settings, FileText, Activity,
  Cpu, HardDrive, Zap, Database, Globe, Lock
} from 'lucide-react'

export default function Home() {
  const [language, setLanguage] = useState<'en' | 'ar'>('en')
  const [activeTab, setActiveTab] = useState('overview')

  const content = {
    en: {
      title: 'Desert Life RP',
      subtitle: 'Server Management Dashboard',
      overview: 'Overview',
      systems: 'Systems',
      economy: 'Economy',
      jobs: 'Jobs',
      business: 'Business',
      security: 'Security',
      settings: 'Settings',
    },
    ar: {
      title: 'حياة الصحراء',
      subtitle: 'لوحة إدارة الخادم',
      overview: 'نظرة عامة',
      systems: 'الأنظمة',
      economy: 'الاقتصاد',
      jobs: 'الوظائف',
      business: 'الأعمال',
      security: 'الأمان',
      settings: 'الإعدادات',
    }
  }

  const t = content[language]

  return (
    <div className={`min-h-screen gradient-bg ${language === 'ar' ? 'rtl' : ''}`}>
      {/* Header */}
      <header className="bg-dark/50 backdrop-blur-md border-b border-primary/20 sticky top-0 z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center">
                <Server className="w-6 h-6 text-dark" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-primary">{t.title}</h1>
                <p className="text-sm text-gray-400">{t.subtitle}</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <button
                onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
                className="px-4 py-2 bg-primary/10 hover:bg-primary/20 rounded-lg transition-colors border border-primary/30"
              >
                {language === 'en' ? 'العربية' : 'English'}
              </button>
              <div className="flex items-center gap-2 px-4 py-2 bg-green-500/10 rounded-lg border border-green-500/30">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                <span className="text-sm text-green-500">Server Online</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="bg-dark/30 backdrop-blur-sm border-b border-primary/10">
        <div className="container mx-auto px-6">
          <div className="flex gap-2 overflow-x-auto scrollbar-thin py-2">
            {[
              { id: 'overview', icon: Activity, label: t.overview },
              { id: 'systems', icon: Cpu, label: t.systems },
              { id: 'economy', icon: DollarSign, label: t.economy },
              { id: 'jobs', icon: Briefcase, label: t.jobs },
              { id: 'business', icon: Building, label: t.business },
              { id: 'security', icon: Lock, label: t.security },
              { id: 'settings', icon: Settings, label: t.settings },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-primary text-dark font-semibold'
                    : 'bg-dark/50 text-gray-400 hover:bg-dark hover:text-white'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-6 py-8">
        {activeTab === 'overview' && <OverviewTab language={language} />}
        {activeTab === 'systems' && <SystemsTab language={language} />}
        {activeTab === 'economy' && <EconomyTab language={language} />}
        {activeTab === 'jobs' && <JobsTab language={language} />}
        {activeTab === 'business' && <BusinessTab language={language} />}
        {activeTab === 'security' && <SecurityTab language={language} />}
        {activeTab === 'settings' && <SettingsTab language={language} />}
      </main>

      {/* Footer */}
      <footer className="bg-dark/30 border-t border-primary/10 mt-16">
        <div className="container mx-auto px-6 py-6 text-center text-gray-400 text-sm">
          <p>Desert Life RP | حياة الصحراء © 2026 - Professional FiveM Roleplay Server</p>
          <p className="mt-2">Built on QBCore Framework with OneSync Infinity</p>
        </div>
      </footer>
    </div>
  )
}

function OverviewTab({ language }: { language: 'en' | 'ar' }) {
  const stats = [
    { icon: Users, label: language === 'en' ? 'Active Players' : 'اللاعبون النشطون', value: '247', color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { icon: Server, label: language === 'en' ? 'Server Status' : 'حالة الخادم', value: '98.5%', color: 'text-green-500', bg: 'bg-green-500/10' },
    { icon: Activity, label: language === 'en' ? 'Performance' : 'الأداء', value: 'Optimal', color: 'text-primary', bg: 'bg-primary/10' },
    { icon: Database, label: language === 'en' ? 'Database Load' : 'حمل قاعدة البيانات', value: '42%', color: 'text-purple-500', bg: 'bg-purple-500/10' },
  ]

  const resources = [
    { name: 'CPU Usage', value: 45, max: 100, color: 'bg-blue-500' },
    { name: 'RAM Usage', value: 68, max: 100, color: 'bg-green-500' },
    { name: 'Storage', value: 32, max: 100, color: 'bg-primary' },
    { name: 'Network', value: 56, max: 100, color: 'bg-purple-500' },
  ]

  return (
    <div className="space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-dark/50 rounded-xl p-6 border border-primary/10 card-hover">
            <div className={`w-12 h-12 rounded-lg ${stat.bg} flex items-center justify-center mb-4`}>
              <stat.icon className={`w-6 h-6 ${stat.color}`} />
            </div>
            <p className="text-gray-400 text-sm mb-1">{stat.label}</p>
            <p className={`text-2xl font-bold ${stat.color}`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Resource Usage */}
      <div className="bg-dark/50 rounded-xl p-6 border border-primary/10">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Cpu className="w-5 h-5 text-primary" />
          {language === 'en' ? 'Resource Usage' : 'استخدام الموارد'}
        </h3>
        <div className="space-y-4">
          {resources.map((resource, idx) => (
            <div key={idx}>
              <div className="flex justify-between mb-2">
                <span className="text-sm text-gray-400">{resource.name}</span>
                <span className="text-sm font-semibold">{resource.value}%</span>
              </div>
              <div className="w-full bg-darker rounded-full h-2">
                <div
                  className={`${resource.color} h-2 rounded-full transition-all duration-300`}
                  style={{ width: `${resource.value}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="bg-dark/50 rounded-xl p-6 border border-primary/10">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Activity className="w-5 h-5 text-primary" />
          {language === 'en' ? 'Recent Activity' : 'النشاط الأخير'}
        </h3>
        <div className="space-y-3">
          {[
            { type: 'player', msg: 'Player [Ahmed_Hassan] joined the server', time: '2 mins ago', color: 'text-green-500' },
            { type: 'crime', msg: 'Bank heist started at Pacific Standard', time: '5 mins ago', color: 'text-red-500' },
            { type: 'business', msg: 'New business registered: Desert Motors', time: '12 mins ago', color: 'text-primary' },
            { type: 'police', msg: 'Officer [Sarah_Ali] arrested suspect', time: '18 mins ago', color: 'text-blue-500' },
          ].map((activity, idx) => (
            <div key={idx} className="flex items-start gap-3 p-3 bg-darker/50 rounded-lg">
              <div className={`w-2 h-2 rounded-full ${activity.color} mt-2`} />
              <div className="flex-1">
                <p className="text-sm">{activity.msg}</p>
                <p className="text-xs text-gray-500 mt-1">{activity.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function SystemsTab({ language }: { language: 'en' | 'ar' }) {
  const systems = [
    {
      name: language === 'en' ? 'Character System' : 'نظام الشخصيات',
      icon: Users,
      status: 'active',
      description: language === 'en' ? 'Multiple characters per account, full customization' : 'شخصيات متعددة لكل حساب، تخصيص كامل'
    },
    {
      name: language === 'en' ? 'Inventory System' : 'نظام الحقيبة',
      icon: ShoppingBag,
      status: 'active',
      description: language === 'en' ? 'Modern slot-based inventory with weight system' : 'حقيبة حديثة بنظام الخانات والوزن'
    },
    {
      name: language === 'en' ? 'Skills System' : 'نظام المهارات',
      icon: TrendingUp,
      status: 'active',
      description: language === 'en' ? 'Progression-based skills with passive bonuses' : 'مهارات تقدمية مع مكافآت سلبية'
    },
    {
      name: language === 'en' ? 'Phone System' : 'نظام الهاتف',
      icon: Globe,
      status: 'active',
      description: language === 'en' ? 'Advanced smartphone with apps and messaging' : 'هاتف ذكي متقدم مع تطبيقات ورسائل'
    },
    {
      name: language === 'en' ? 'Police MDT' : 'نظام الشرطة',
      icon: Shield,
      status: 'active',
      description: language === 'en' ? 'Mobile Data Terminal for law enforcement' : 'محطة بيانات متنقلة لإنفاذ القانون'
    },
    {
      name: language === 'en' ? 'EMS System' : 'نظام الإسعاف',
      icon: Heart,
      status: 'active',
      description: language === 'en' ? 'Medical treatment and injury system' : 'نظام العلاج الطبي والإصابات'
    },
    {
      name: language === 'en' ? 'Vehicle System' : 'نظام المركبات',
      icon: Car,
      status: 'active',
      description: language === 'en' ? 'Custom vehicles with tuning and ownership' : 'مركبات مخصصة مع التعديل والملكية'
    },
    {
      name: language === 'en' ? 'Crafting System' : 'نظام التصنيع',
      icon: Wrench,
      status: 'active',
      description: language === 'en' ? 'Item crafting with skill requirements' : 'تصنيع العناصر مع متطلبات المهارة'
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {systems.map((system, idx) => (
        <div key={idx} className="bg-dark/50 rounded-xl p-6 border border-primary/10 card-hover">
          <div className="flex items-start justify-between mb-4">
            <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
              <system.icon className="w-6 h-6 text-primary" />
            </div>
            <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
              system.status === 'active'
                ? 'bg-green-500/10 text-green-500'
                : 'bg-gray-500/10 text-gray-500'
            }`}>
              {system.status === 'active' ? (language === 'en' ? 'Active' : 'نشط') : (language === 'en' ? 'Inactive' : 'غير نشط')}
            </div>
          </div>
          <h3 className="text-lg font-bold mb-2">{system.name}</h3>
          <p className="text-sm text-gray-400">{system.description}</p>
        </div>
      ))}
    </div>
  )
}

function EconomyTab({ language }: { language: 'en' | 'ar' }) {
  const economyData = [
    { label: language === 'en' ? 'Total Cash in Circulation' : 'النقد الإجمالي المتداول', value: '$45,892,340', icon: DollarSign, color: 'text-green-500' },
    { label: language === 'en' ? 'Bank Deposits' : 'الودائع المصرفية', value: '$128,456,920', icon: Database, color: 'text-blue-500' },
    { label: language === 'en' ? 'Black Money' : 'الأموال السوداء', value: '$8,234,560', icon: AlertTriangle, color: 'text-red-500' },
    { label: language === 'en' ? 'Average Player Wealth' : 'متوسط ثروة اللاعب', value: '$245,680', icon: TrendingUp, color: 'text-primary' },
  ]

  const transactions = [
    { from: 'Ahmed Hassan', to: 'Sarah Ali', amount: '$5,000', type: 'transfer', time: '5 mins ago' },
    { from: 'Mohamed Khalid', to: 'Desert Motors', amount: '$125,000', type: 'purchase', time: '12 mins ago' },
    { from: 'System', to: 'Ali Ahmad', amount: '$2,500', type: 'salary', time: '25 mins ago' },
    { from: 'Fatima Omar', to: 'Gas Station #3', amount: '$850', type: 'purchase', time: '31 mins ago' },
  ]

  return (
    <div className="space-y-6">
      {/* Economy Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {economyData.map((item, idx) => (
          <div key={idx} className="bg-dark/50 rounded-xl p-6 border border-primary/10 card-hover">
            <div className="flex items-center gap-3 mb-3">
              <item.icon className={`w-5 h-5 ${item.color}`} />
              <p className="text-sm text-gray-400">{item.label}</p>
            </div>
            <p className={`text-2xl font-bold ${item.color}`}>{item.value}</p>
          </div>
        ))}
      </div>

      {/* Recent Transactions */}
      <div className="bg-dark/50 rounded-xl p-6 border border-primary/10">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Activity className="w-5 h-5 text-primary" />
          {language === 'en' ? 'Recent Transactions' : 'المعاملات الأخيرة'}
        </h3>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-primary/10">
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">
                  {language === 'en' ? 'From' : 'من'}
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">
                  {language === 'en' ? 'To' : 'إلى'}
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">
                  {language === 'en' ? 'Amount' : 'المبلغ'}
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">
                  {language === 'en' ? 'Type' : 'النوع'}
                </th>
                <th className="text-left py-3 px-4 text-sm font-semibold text-gray-400">
                  {language === 'en' ? 'Time' : 'الوقت'}
                </th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx, idx) => (
                <tr key={idx} className="border-b border-primary/5 hover:bg-darker/50 transition-colors">
                  <td className="py-3 px-4 text-sm">{tx.from}</td>
                  <td className="py-3 px-4 text-sm">{tx.to}</td>
                  <td className="py-3 px-4 text-sm font-semibold text-green-500">{tx.amount}</td>
                  <td className="py-3 px-4">
                    <span className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                      {tx.type}
                    </span>
                  </td>
                  <td className="py-3 px-4 text-sm text-gray-400">{tx.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}

function JobsTab({ language }: { language: 'en' | 'ar' }) {
  const jobs = [
    {
      name: language === 'en' ? 'Police Officer' : 'ضابط شرطة',
      icon: Shield,
      workers: 34,
      salary: '$3,500/hr',
      color: 'text-blue-500',
      bg: 'bg-blue-500/10'
    },
    {
      name: language === 'en' ? 'EMS Paramedic' : 'مسعف',
      icon: Heart,
      workers: 18,
      salary: '$2,800/hr',
      color: 'text-red-500',
      bg: 'bg-red-500/10'
    },
    {
      name: language === 'en' ? 'Mechanic' : 'ميكانيكي',
      icon: Wrench,
      workers: 22,
      salary: '$2,200/hr',
      color: 'text-primary',
      bg: 'bg-primary/10'
    },
    {
      name: language === 'en' ? 'Taxi Driver' : 'سائق تاكسي',
      icon: Car,
      workers: 15,
      salary: '$1,800/hr',
      color: 'text-yellow-500',
      bg: 'bg-yellow-500/10'
    },
    {
      name: language === 'en' ? 'Delivery Driver' : 'سائق توصيل',
      icon: ShoppingBag,
      workers: 28,
      salary: '$1,500/hr',
      color: 'text-green-500',
      bg: 'bg-green-500/10'
    },
    {
      name: language === 'en' ? 'Trucker' : 'سائق شاحنة',
      icon: Activity,
      workers: 19,
      salary: '$2,500/hr',
      color: 'text-purple-500',
      bg: 'bg-purple-500/10'
    },
  ]

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {jobs.map((job, idx) => (
          <div key={idx} className="bg-dark/50 rounded-xl p-6 border border-primary/10 card-hover">
            <div className={`w-12 h-12 rounded-lg ${job.bg} flex items-center justify-center mb-4`}>
              <job.icon className={`w-6 h-6 ${job.color}`} />
            </div>
            <h3 className="text-lg font-bold mb-2">{job.name}</h3>
            <div className="flex items-center justify-between mt-4">
              <div>
                <p className="text-xs text-gray-400">{language === 'en' ? 'Workers' : 'العمال'}</p>
                <p className="text-lg font-semibold">{job.workers}</p>
              </div>
              <div>
                <p className="text-xs text-gray-400">{language === 'en' ? 'Salary' : 'الراتب'}</p>
                <p className={`text-lg font-semibold ${job.color}`}>{job.salary}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

function BusinessTab({ language }: { language: 'en' | 'ar' }) {
  const businesses = [
    {
      name: 'Desert Motors',
      type: language === 'en' ? 'Car Dealership' : 'معرض سيارات',
      owner: 'Ahmed Hassan',
      income: '$125,000',
      employees: 5,
      icon: Car,
      color: 'text-blue-500'
    },
    {
      name: 'Oasis Café',
      type: language === 'en' ? 'Restaurant' : 'مطعم',
      owner: 'Sarah Ali',
      income: '$45,000',
      employees: 8,
      icon: Coffee,
      color: 'text-primary'
    },
    {
      name: 'Quick Fix Garage',
      type: language === 'en' ? 'Mechanic Shop' : 'ورشة ميكانيك',
      owner: 'Mohamed Khalid',
      income: '$68,000',
      employees: 4,
      icon: Wrench,
      color: 'text-red-500'
    },
    {
      name: 'Sandy Shores Gas',
      type: language === 'en' ? 'Gas Station' : 'محطة وقود',
      owner: 'Ali Ahmad',
      income: '$92,000',
      employees: 3,
      icon: Zap,
      color: 'text-yellow-500'
    },
    {
      name: 'Desert Mart',
      type: language === 'en' ? 'Grocery Store' : 'بقالة',
      owner: 'Fatima Omar',
      income: '$38,000',
      employees: 6,
      icon: ShoppingBag,
      color: 'text-green-500'
    },
  ]

  return (
    <div className="space-y-6">
      <div className="bg-dark/50 rounded-xl p-6 border border-primary/10">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Building className="w-5 h-5 text-primary" />
          {language === 'en' ? 'Active Businesses' : 'الأعمال النشطة'}
        </h3>
        <div className="space-y-4">
          {businesses.map((business, idx) => (
            <div key={idx} className="bg-darker/50 rounded-lg p-4 border border-primary/5 hover:border-primary/20 transition-all">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4">
                  <div className={`w-10 h-10 rounded-lg ${business.color.replace('text-', 'bg-')}/10 flex items-center justify-center`}>
                    <business.icon className={`w-5 h-5 ${business.color}`} />
                  </div>
                  <div>
                    <h4 className="font-bold">{business.name}</h4>
                    <p className="text-sm text-gray-400">{business.type}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {language === 'en' ? 'Owner' : 'المالك'}: {business.owner}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-400">{language === 'en' ? 'Monthly Income' : 'الدخل الشهري'}</p>
                  <p className={`text-lg font-bold ${business.color}`}>{business.income}</p>
                  <p className="text-xs text-gray-500 mt-1">
                    {business.employees} {language === 'en' ? 'employees' : 'موظفين'}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function SecurityTab({ language }: { language: 'en' | 'ar' }) {
  const securityMetrics = [
    { label: language === 'en' ? 'Failed Login Attempts' : 'محاولات تسجيل دخول فاشلة', value: '3', status: 'good' },
    { label: language === 'en' ? 'Suspicious Activities' : 'أنشطة مشبوهة', value: '0', status: 'good' },
    { label: language === 'en' ? 'Resource Exploits Blocked' : 'استغلالات محظورة', value: '12', status: 'warning' },
    { label: language === 'en' ? 'Active Bans' : 'الحظر النشط', value: '47', status: 'info' },
  ]

  const recentLogs = [
    { type: 'warning', msg: 'Player [Unknown_123] attempted SQL injection', time: '10 mins ago' },
    { type: 'success', msg: 'Anti-cheat blocked unauthorized resource access', time: '23 mins ago' },
    { type: 'info', msg: 'Player [Hacker_456] permanently banned', time: '1 hour ago' },
    { type: 'warning', msg: 'Unusual transaction detected and flagged', time: '2 hours ago' },
  ]

  return (
    <div className="space-y-6">
      {/* Security Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {securityMetrics.map((metric, idx) => (
          <div key={idx} className="bg-dark/50 rounded-xl p-6 border border-primary/10 card-hover">
            <div className="flex items-center gap-3 mb-3">
              <Lock className={`w-5 h-5 ${
                metric.status === 'good' ? 'text-green-500' :
                metric.status === 'warning' ? 'text-yellow-500' :
                'text-blue-500'
              }`} />
              <p className="text-sm text-gray-400">{metric.label}</p>
            </div>
            <p className={`text-2xl font-bold ${
              metric.status === 'good' ? 'text-green-500' :
              metric.status === 'warning' ? 'text-yellow-500' :
              'text-blue-500'
            }`}>
              {metric.value}
            </p>
          </div>
        ))}
      </div>

      {/* Security Logs */}
      <div className="bg-dark/50 rounded-xl p-6 border border-primary/10">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Shield className="w-5 h-5 text-primary" />
          {language === 'en' ? 'Security Logs' : 'سجلات الأمان'}
        </h3>
        <div className="space-y-3">
          {recentLogs.map((log, idx) => (
            <div key={idx} className="flex items-start gap-3 p-3 bg-darker/50 rounded-lg">
              <div className={`w-2 h-2 rounded-full mt-2 ${
                log.type === 'success' ? 'bg-green-500' :
                log.type === 'warning' ? 'bg-yellow-500' :
                'bg-blue-500'
              }`} />
              <div className="flex-1">
                <p className="text-sm">{log.msg}</p>
                <p className="text-xs text-gray-500 mt-1">{log.time}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Security Features */}
      <div className="bg-dark/50 rounded-xl p-6 border border-primary/10">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Lock className="w-5 h-5 text-primary" />
          {language === 'en' ? 'Active Security Features' : 'ميزات الأمان النشطة'}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { name: language === 'en' ? 'Anti-Cheat System' : 'نظام مكافحة الغش', status: true },
            { name: language === 'en' ? 'SQL Injection Protection' : 'حماية SQL', status: true },
            { name: language === 'en' ? 'Event Protection' : 'حماية الأحداث', status: true },
            { name: language === 'en' ? 'Resource Encryption' : 'تشفير الموارد', status: true },
            { name: language === 'en' ? 'DDoS Protection' : 'حماية DDoS', status: true },
            { name: language === 'en' ? 'Automated Backups' : 'نسخ احتياطية تلقائية', status: true },
          ].map((feature, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 bg-darker/50 rounded-lg">
              <span className="text-sm">{feature.name}</span>
              <div className={`px-3 py-1 rounded-full text-xs font-semibold ${
                feature.status
                  ? 'bg-green-500/10 text-green-500'
                  : 'bg-red-500/10 text-red-500'
              }`}>
                {feature.status ? (language === 'en' ? 'Active' : 'نشط') : (language === 'en' ? 'Inactive' : 'غير نشط')}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

function SettingsTab({ language }: { language: 'en' | 'ar' }) {
  const serverConfig = [
    {
      category: language === 'en' ? 'General Settings' : 'الإعدادات العامة',
      settings: [
        { name: language === 'en' ? 'Server Name' : 'اسم الخادم', value: 'Desert Life RP | حياة الصحراء' },
        { name: language === 'en' ? 'Max Players' : 'الحد الأقصى للاعبين', value: '256' },
        { name: language === 'en' ? 'OneSync' : 'OneSync', value: 'Infinity' },
        { name: language === 'en' ? 'Framework' : 'الإطار', value: 'QBCore' },
      ]
    },
    {
      category: language === 'en' ? 'Performance' : 'الأداء',
      settings: [
        { name: language === 'en' ? 'Database' : 'قاعدة البيانات', value: 'oxmysql' },
        { name: language === 'en' ? 'Streaming' : 'البث', value: 'Optimized' },
        { name: language === 'en' ? 'Resource Monitoring' : 'مراقبة الموارد', value: 'Enabled' },
      ]
    },
    {
      category: language === 'en' ? 'Security' : 'الأمان',
      settings: [
        { name: language === 'en' ? 'Anti-Cheat' : 'مكافحة الغش', value: 'Enabled' },
        { name: language === 'en' ? 'Event Protection' : 'حماية الأحداث', value: 'Enabled' },
        { name: language === 'en' ? 'Automated Bans' : 'الحظر التلقائي', value: 'Enabled' },
      ]
    },
  ]

  return (
    <div className="space-y-6">
      {serverConfig.map((section, idx) => (
        <div key={idx} className="bg-dark/50 rounded-xl p-6 border border-primary/10">
          <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
            <Settings className="w-5 h-5 text-primary" />
            {section.category}
          </h3>
          <div className="space-y-3">
            {section.settings.map((setting, sIdx) => (
              <div key={sIdx} className="flex items-center justify-between p-3 bg-darker/50 rounded-lg">
                <span className="text-sm text-gray-400">{setting.name}</span>
                <span className="text-sm font-semibold text-primary">{setting.value}</span>
              </div>
            ))}
          </div>
        </div>
      ))}

      {/* Resource Structure */}
      <div className="bg-dark/50 rounded-xl p-6 border border-primary/10">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <FileText className="w-5 h-5 text-primary" />
          {language === 'en' ? 'Resource Structure' : 'هيكل الموارد'}
        </h3>
        <div className="bg-darker/50 rounded-lg p-4 font-mono text-sm overflow-x-auto">
          <pre className="text-gray-300">
{`resources/
 ├── [core]        # framework, base systems
 ├── [ui]          # HUD, phone, menus
 ├── [jobs]        # police, ems, legal jobs
 ├── [illegal]     # crimes, gangs, heists
 ├── [business]    # ownership & companies
 ├── [maps]        # MLOs & custom maps
 ├── [vehicles]    # vehicles & tuning
 ├── [clothes]     # EUP / RDR clothing
 ├── [admin]       # staff & moderation
 └── [assets]      # shared assets`}
          </pre>
        </div>
      </div>

      {/* Technical Specifications */}
      <div className="bg-dark/50 rounded-xl p-6 border border-primary/10">
        <h3 className="text-xl font-bold mb-6 flex items-center gap-2">
          <Cpu className="w-5 h-5 text-primary" />
          {language === 'en' ? 'Technical Specifications' : 'المواصفات التقنية'}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            { label: language === 'en' ? 'OS' : 'نظام التشغيل', value: 'Linux (Ubuntu)' },
            { label: language === 'en' ? 'CPU Cores' : 'أنوية المعالج', value: '6 Real Cores' },
            { label: language === 'en' ? 'RAM' : 'الذاكرة', value: '16 GB' },
            { label: language === 'en' ? 'Storage' : 'التخزين', value: 'NVMe SSD' },
            { label: language === 'en' ? 'txAdmin' : 'txAdmin', value: 'Enabled' },
            { label: language === 'en' ? 'Backup System' : 'نظام النسخ الاحتياطي', value: 'Automated' },
          ].map((spec, idx) => (
            <div key={idx} className="flex items-center justify-between p-3 bg-darker/50 rounded-lg">
              <span className="text-sm text-gray-400">{spec.label}</span>
              <span className="text-sm font-semibold">{spec.value}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
