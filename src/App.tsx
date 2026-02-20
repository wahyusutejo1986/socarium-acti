import { useState, useMemo, useEffect } from 'react';
import './App.css';
import { NationalDashboard } from './components/NationalDashboard';
import { LoginPage } from './components/LoginPage';
import { 
  intelligenceCompanies,
  threatActors,
  getThreatStats,
  getRecentThreatIndicators,
  getCriticalVulnerabilities,
  type IntelligenceCompany,
  type ThreatIndicator,
  type Vulnerability,
  type SecurityIncident
} from './data/intelligence';
import {
  ispData,
  getISPStats,
  getIXPStats,
  getSubmarineCableStats,
  type ISP
} from './data/ispData';
import {
  securityIncidents,
  getIncidentStats,
  type Incident
} from './data/incidents';
import {
  osintSources,
  osintFeeds,
  getOSINTStats,
  getFeedStats,
  type OSINTSource
} from './data/osintSources';
import {
  activeAlerts,
  sensors,
  detectionRules,
  getAlertStats,
  getSensorStats,
  getRuleStats,
  getAlertTrendData,
  type Alert,
  type Sensor
} from './data/monitoring';
import { 
  Shield,
  ShieldAlert,
  ShieldCheck,
  Activity,
  Search,
  AlertTriangle,
  AlertOctagon,
  AlertCircle,
  CheckCircle2,
  Globe,
  Server,
  Eye,
  Bug,
  Skull,
  ChevronRight,
  ChevronLeft,
  X,
  Bell,
  Settings,
  User,
  LogOut,
  Download,
  MapPin,
  Clock,
  ExternalLink,
  Copy,
  RefreshCw,
  Radar,
  Target,
  Hash,
  Link2,
  Mail,
  FolderOpen,
  Building2,
  Network,
  Database,
  Cable,
  Wifi,
  Router,
  Radio,
  Cpu,
  TrendingUp,
  MessageSquare,
  Rss,
  BookOpen,
  Lock,
  Monitor,
  ChevronFirst,
  ChevronLast,
  Menu
} from 'lucide-react';
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
  Legend
} from 'recharts';
import { motion, AnimatePresence } from 'framer-motion';

// Navigation items
const navItems = [
  { id: 'national', label: 'National Dashboard', icon: Globe },
  { id: 'dashboard', label: 'Threat Dashboard', icon: Shield },
  { id: 'companies', label: 'Target Intelligence', icon: Target },
  { id: 'indicators', label: 'IOC Repository', icon: Hash },
  { id: 'actors', label: 'Threat Actors', icon: Skull },
  { id: 'vulnerabilities', label: 'Vuln Management', icon: Bug },
  { id: 'incidents', label: 'Incident Response', icon: AlertTriangle },
  { id: 'osint', label: 'OSINT Sources', icon: Radar },
  { id: 'monitoring', label: 'Monitoring', icon: Activity },
  { id: 'directory', label: 'Directory', icon: FolderOpen },
];

// Directory submenu items
const directorySubItems = [
  { id: 'companies-by-industry', label: 'Companies by Industry', icon: Building2 },
  { id: 'isp-directory', label: 'ISP/ASN Directory', icon: Network },
];

// Severity colors
const SEVERITY_COLORS = {
  critical: '#dc2626',
  high: '#ea580c',
  medium: '#ca8a04',
  low: '#16a34a'
};

// IOC type icons
const IOC_TYPE_ICONS: Record<string, any> = {
  ip: Globe,
  domain: Link2,
  hash: Hash,
  url: ExternalLink,
  email: Mail,
  cve: Bug
};

// Helper functions
const getRiskBadge = (level: string) => {
  const colors: Record<string, string> = {
    critical: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
    high: 'bg-orange-500/20 text-orange-300 border-orange-500/40',
    medium: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    low: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
  };
  return colors[level] || colors.low;
};

const getSeverityBadge = (severity: string) => {
  const colors: Record<string, string> = {
    critical: 'bg-gradient-to-r from-rose-500 to-red-500 text-white',
    high: 'bg-gradient-to-r from-orange-500 to-amber-500 text-white',
    medium: 'bg-gradient-to-r from-amber-500 to-yellow-500 text-slate-900',
    low: 'bg-gradient-to-r from-emerald-500 to-green-500 text-white',
  };
  return colors[severity] || colors.low;
};

function App() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false); // For mobile overlay
  const [isMobile, setIsMobile] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [activeView, setActiveView] = useState('national');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCompany, setSelectedCompany] = useState<IntelligenceCompany | null>(null);
  const [selectedIndicator, setSelectedIndicator] = useState<ThreatIndicator | null>(null);
  const [selectedActor, setSelectedActor] = useState<any>(null);
  const [selectedISP, setSelectedISP] = useState<ISP | null>(null);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [filterSeverity, setFilterSeverity] = useState<string>('all');
  const [filterType, setFilterType] = useState<string>('all');
  const [directoryExpanded, setDirectoryExpanded] = useState(false);
  const [selectedIndustry, setSelectedIndustry] = useState<string>('all');
  const [ispFilterCountry, setIspFilterCountry] = useState<string>('all');
  const [ispFilterType, setIspFilterType] = useState<string>('all');
  
  // New state for incidents, osint, monitoring
  const [selectedIncident, setSelectedIncident] = useState<Incident | null>(null);
  const [selectedAlert, setSelectedAlert] = useState<Alert | null>(null);
  const [selectedSensor, setSelectedSensor] = useState<Sensor | null>(null);
  const [selectedOSINTSource, setSelectedOSINTSource] = useState<OSINTSource | null>(null);
  const [incidentFilterStatus, setIncidentFilterStatus] = useState<string>('all');
  const [incidentFilterSeverity, setIncidentFilterSeverity] = useState<string>('all');
  const [incidentSearch, setIncidentSearch] = useState('');
  const [alertFilterSeverity, setAlertFilterSeverity] = useState<string>('all');
  const [alertFilterStatus, setAlertFilterStatus] = useState<string>('all');
  const [alertSearch, setAlertSearch] = useState('');
  const [osintFilterType, setOsintFilterType] = useState<string>('all');
  const [osintSearch, setOsintSearch] = useState('');
  
  // Pagination states
  const [companyPage, setCompanyPage] = useState(1);
  const [companyItemsPerPage, setCompanyItemsPerPage] = useState(10);
  const [indicatorPage, setIndicatorPage] = useState(1);
  const [indicatorItemsPerPage, setIndicatorItemsPerPage] = useState(10);
  const [incidentPage, setIncidentPage] = useState(1);
  const [incidentItemsPerPage, setIncidentItemsPerPage] = useState(10);
  const [alertPage, setAlertPage] = useState(1);
  const [alertItemsPerPage, setAlertItemsPerPage] = useState(10);
  const [ispPage, setIspPage] = useState(1);
  const [ispItemsPerPage, setIspItemsPerPage] = useState(10);
  const [osintPage, setOsintPage] = useState(1);
  const [osintItemsPerPage, setOsintItemsPerPage] = useState(8);

  // Responsive sidebar - auto collapse on small screens
  useEffect(() => {
    const checkMobile = () => {
      const mobile = window.innerWidth < 1024;
      setIsMobile(mobile);
      if (mobile) {
        setSidebarCollapsed(true);
        setSidebarOpen(false);
      } else {
        setSidebarCollapsed(false);
        setSidebarOpen(true);
      }
    };
    
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const threatStats = getThreatStats();
  const recentIndicators = getRecentThreatIndicators(7);
  const criticalVulns = getCriticalVulnerabilities();
  const ispStats = getISPStats();
  const ixpStats = getIXPStats();
  const cableStats = getSubmarineCableStats();
  
  // Stats for new modules
  const incidentStats = getIncidentStats();
  const osintStats = getOSINTStats();
  const feedStats = getFeedStats();
  const alertStats = getAlertStats();
  const sensorStats = getSensorStats();
  const ruleStats = getRuleStats();
  const alertTrendData = getAlertTrendData();

  // Filter companies
  const filteredCompanies = useMemo(() => {
    return intelligenceCompanies.filter(company => {
      const matchesSearch = company.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           company.ticker?.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSeverity = filterSeverity === 'all' || company.riskLevel === filterSeverity;
      return matchesSearch && matchesSeverity;
    });
  }, [searchQuery, filterSeverity]);

  // Get all indicators
  const allIndicators = useMemo(() => {
    return intelligenceCompanies.flatMap(c => c.threatIndicators);
  }, []);

  // Filter indicators
  const filteredIndicators = useMemo(() => {
    return allIndicators.filter(ind => {
      const matchesSearch = ind.value.toLowerCase().includes(searchQuery.toLowerCase()) ||
                           ind.description.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesSeverity = filterSeverity === 'all' || ind.severity === filterSeverity;
      const matchesType = filterType === 'all' || ind.type === filterType;
      return matchesSearch && matchesSeverity && matchesType;
    });
  }, [allIndicators, searchQuery, filterSeverity, filterType]);

  // Chart data
  const riskDistribution = [
    { name: 'Critical', value: intelligenceCompanies.filter(c => c.riskLevel === 'critical').length, color: SEVERITY_COLORS.critical },
    { name: 'High', value: intelligenceCompanies.filter(c => c.riskLevel === 'high').length, color: SEVERITY_COLORS.high },
    { name: 'Medium', value: intelligenceCompanies.filter(c => c.riskLevel === 'medium').length, color: SEVERITY_COLORS.medium },
    { name: 'Low', value: intelligenceCompanies.filter(c => c.riskLevel === 'low').length, color: SEVERITY_COLORS.low },
  ];

  const threatTrendData = [
    { day: 'Mon', indicators: 45, incidents: 2 },
    { day: 'Tue', indicators: 52, incidents: 1 },
    { day: 'Wed', indicators: 38, incidents: 3 },
    { day: 'Thu', indicators: 65, incidents: 2 },
    { day: 'Fri', indicators: 48, incidents: 4 },
    { day: 'Sat', indicators: 32, incidents: 1 },
    { day: 'Sun', indicators: 28, incidents: 0 },
  ];

  const exportData = (data: any[], filename: string) => {
    const csv = data.map(row => Object.values(row).join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    a.click();
  };

  // Show login page if not authenticated
  if (!isAuthenticated) {
    return <LoginPage onLogin={() => setIsAuthenticated(true)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-indigo-950/20 to-slate-950">
      {/* Mobile Overlay */}
      {isMobile && sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside 
        className={`fixed left-0 top-0 h-full bg-gradient-to-b from-slate-900 via-indigo-950/30 to-slate-900 border-r border-indigo-500/20 z-40 transition-all duration-300 ${
          isMobile 
            ? sidebarOpen ? 'translate-x-0 w-64' : '-translate-x-full w-64'
            : sidebarCollapsed ? 'w-20' : 'w-64'
        }`}
      >
        {/* Logo */}
        <div className="h-16 flex items-center px-4 border-b border-indigo-500/20">
          <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0 shadow-lg shadow-indigo-500/30">
            <ShieldAlert className="w-6 h-6 text-white" />
          </div>
          {!sidebarCollapsed && (
            <div className="ml-3">
              <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400">ASEAN CTI</span>
              <span className="block text-xs text-slate-400">Threat Intel Platform</span>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="p-3 space-y-1">
          {navItems.map((item) => (
            <div key={item.id}>
              {item.id === 'directory' ? (
                <>
                  <button
                    onClick={() => setDirectoryExpanded(!directoryExpanded)}
                    className={`w-full flex items-center ${sidebarCollapsed ? 'justify-center px-2' : 'justify-between px-3'} py-2.5 rounded-lg transition-all duration-300 ${
                      activeView.startsWith('companies-by-industry') || activeView === 'isp-directory'
                        ? 'bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20 text-indigo-300 border border-indigo-500/30 shadow-lg shadow-indigo-500/10'
                        : 'text-slate-400 hover:bg-gradient-to-r hover:from-indigo-500/10 hover:to-purple-500/10 hover:text-white'
                    }`}
                  >
                    <div className="flex items-center">
                      <item.icon className="w-5 h-5 flex-shrink-0" />
                      {!sidebarCollapsed && <span className="ml-3 text-sm text-slate-200">{item.label}</span>}
                    </div>
                    {!sidebarCollapsed && <ChevronRight className={`w-4 h-4 transition-transform ${directoryExpanded ? 'rotate-90' : ''}`} />}
                  </button>
                  {directoryExpanded && (
                    <div className="ml-4 mt-1 space-y-1">
                      {directorySubItems.map((subItem) => (
                        <button
                          key={subItem.id}
                          onClick={() => {
                            setActiveView(subItem.id);
                            if (isMobile) setSidebarOpen(false);
                          }}
                          className={`w-full flex items-center px-3 py-2 rounded-lg transition-all duration-300 text-sm ${
                            activeView === subItem.id
                              ? 'bg-gradient-to-r from-indigo-500/20 to-purple-500/20 text-indigo-300 border border-indigo-500/20'
                              : 'text-slate-500 hover:bg-gradient-to-r hover:from-indigo-500/10 hover:to-purple-500/10 hover:text-slate-300'
                          }`}
                        >
                          <subItem.icon className="w-4 h-4 flex-shrink-0" />
                          <span className="ml-2">{subItem.label}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </>
              ) : (
                <button
                  onClick={() => {
                    setActiveView(item.id);
                    if (isMobile) setSidebarOpen(false);
                  }}
                  className={`w-full flex items-center ${sidebarCollapsed ? 'justify-center px-2' : 'px-3'} py-2.5 rounded-lg transition-all duration-300 ${
                    activeView === item.id
                      ? 'bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20 text-indigo-300 border border-indigo-500/30 shadow-lg shadow-indigo-500/10'
                      : 'text-slate-400 hover:bg-gradient-to-r hover:from-indigo-500/10 hover:to-purple-500/10 hover:text-white'
                  }`}
                  title={sidebarCollapsed ? item.label : undefined}
                >
                  <item.icon className="w-5 h-5 flex-shrink-0" />
                  {!sidebarCollapsed && <span className="ml-3 text-sm text-slate-200">{item.label}</span>}
                </button>
              )}
            </div>
          ))}
        </nav>

        {/* Collapse Button - Desktop only */}
        {!isMobile && (
          <button
            onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
            className="absolute bottom-4 right-4 w-8 h-8 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-lg flex items-center justify-center hover:from-indigo-500/30 hover:to-purple-500/30 transition-all duration-300 border border-indigo-500/20"
          >
            {sidebarCollapsed ? <ChevronRight className="w-4 h-4 text-indigo-400" /> : <ChevronLeft className="w-4 h-4 text-indigo-400" />}
          </button>
        )}
      </aside>

      {/* Main Content */}
      <main className={`flex-1 transition-all duration-300 ${
        isMobile ? 'ml-0' : sidebarCollapsed ? 'ml-20' : 'ml-64'
      }`}>
        {/* Header */}
        <header className="h-16 bg-gradient-to-r from-slate-900/95 via-indigo-950/30 to-slate-900/95 backdrop-blur-xl border-b border-indigo-500/20 flex items-center justify-between px-4 lg:px-6 sticky top-0 z-30">
          {/* Left - Mobile Menu & Search */}
          <div className="flex items-center gap-3 flex-1">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden w-10 h-10 rounded-lg hover:bg-gradient-to-br hover:from-indigo-500/20 hover:to-purple-500/20 flex items-center justify-center transition-all duration-300"
            >
              {sidebarOpen ? <X className="w-5 h-5 text-indigo-400" /> : <Menu className="w-5 h-5 text-indigo-400" />}
            </button>
            
            {/* Search */}
            <div className="relative w-full max-w-xl">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-400" />
              <input
                type="text"
                placeholder="Search IOCs, companies, threat actors..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gradient-to-r from-slate-800/80 to-slate-900/80 border border-indigo-500/20 rounded-lg text-slate-100 placeholder-slate-500 focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all duration-300"
              />
            </div>
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 lg:gap-4">
            {/* Notifications */}
            <div className="relative">
              <button
                onClick={() => setShowNotifications(!showNotifications)}
                className="w-10 h-10 rounded-lg hover:bg-gradient-to-br hover:from-indigo-500/20 hover:to-purple-500/20 flex items-center justify-center transition-all duration-300 relative"
              >
                <Bell className="w-5 h-5 text-indigo-400" />
                {threatStats.activeAlerts > 0 && (
                  <span className="absolute top-1.5 right-1.5 w-5 h-5 bg-gradient-to-br from-red-500 to-pink-500 text-white text-xs rounded-full flex items-center justify-center animate-pulse shadow-lg shadow-red-500/30">
                    {threatStats.activeAlerts}
                  </span>
                )}
              </button>

              {showNotifications && (
                <div className="absolute right-0 top-full mt-2 w-96 bg-gradient-to-b from-slate-900 to-slate-950 rounded-xl shadow-2xl shadow-indigo-500/20 border border-indigo-500/20 py-2 z-50">
                  <div className="px-4 py-2 border-b border-indigo-500/20 flex items-center justify-between">
                    <span className="font-semibold text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-400">Security Alerts</span>
                    <span className="text-xs text-pink-400">{threatStats.activeAlerts} new</span>
                  </div>
                  {recentIndicators.slice(0, 5).map((ind, i) => (
                    <div key={i} className="px-4 py-3 hover:bg-gradient-to-r hover:from-indigo-500/10 hover:to-purple-500/10 cursor-pointer border-b border-indigo-500/10 transition-all duration-300">
                      <div className="flex items-center gap-2">
                        <span className={`w-2 h-2 rounded-full ${getSeverityBadge(ind.severity).split(' ')[0]}`} />
                        <span className="font-medium text-sm text-slate-900 dark:text-white uppercase">{ind.type}</span>
                        <span className="text-xs text-slate-500 ml-auto">{new Date(ind.lastSeen).toLocaleDateString()}</span>
                      </div>
                      <div className="text-sm text-slate-600 dark:text-slate-400 mt-1 truncate">{ind.value}</div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* User Menu */}
            <div className="relative">
              <button
                onClick={() => setShowUserMenu(!showUserMenu)}
                className="flex items-center gap-3 hover:bg-gradient-to-r hover:from-indigo-500/10 hover:to-purple-500/10 rounded-lg px-3 py-2 transition-all duration-300"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-full flex items-center justify-center shadow-lg shadow-indigo-500/30">
                  <User className="w-4 h-4 text-white" />
                </div>
                <div className="hidden sm:block text-left">
                  <div className="text-sm font-medium text-slate-100">Analyst</div>
                  <div className="text-xs text-indigo-400">CTI Team</div>
                </div>
              </button>

              {showUserMenu && (
                <div className="absolute right-0 top-full mt-2 w-48 bg-gradient-to-b from-slate-900 to-slate-950 rounded-xl shadow-2xl shadow-indigo-500/20 border border-indigo-500/20 py-2 z-50">
                  <a href="#" className="flex items-center gap-3 px-4 py-2 hover:bg-gradient-to-r hover:from-indigo-500/10 hover:to-purple-500/10 transition-all duration-300">
                    <User className="w-4 h-4 text-indigo-400" />
                    <span className="text-sm text-slate-300">Profile</span>
                  </a>
                  <a href="#" className="flex items-center gap-3 px-4 py-2 hover:bg-gradient-to-r hover:from-indigo-500/10 hover:to-purple-500/10 transition-all duration-300">
                    <Settings className="w-4 h-4 text-indigo-400" />
                    <span className="text-sm text-slate-300">Settings</span>
                  </a>
                  <div className="border-t border-indigo-500/20 my-1" />
                  <a href="#" className="flex items-center gap-3 px-4 py-2 hover:bg-gradient-to-r hover:from-red-500/10 hover:to-pink-500/10 text-pink-400 transition-all duration-300">
                    <LogOut className="w-4 h-4" />
                    <span className="text-sm">Logout</span>
                  </a>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Page Content */}
        <div className="p-6">
          {/* National Dashboard View */}
          {activeView === 'national' && (
            <NationalDashboard 
              onSelectCountry={(country) => {
                // Navigate to country-specific view or filter
                console.log('Selected country:', country);
              }}
            />
          )}

          {/* Dashboard View */}
          {activeView === 'dashboard' && (
            <div className="space-y-6">
              {/* Page Title */}
              <div className="flex items-center justify-between">
                <div>
                  <h1 className="text-2xl font-bold text-white">Threat Intelligence Dashboard</h1>
                  <p className="text-slate-400">Real-time cyber threat monitoring across ASEAN targets</p>
                </div>
                <div className="flex items-center gap-3">
                  <button className="flex items-center gap-2 px-4 py-2 bg-slate-800/80 border border-slate-600/50 rounded-lg text-slate-300 hover:bg-slate-700/80 hover:text-white transition-colors">
                    <RefreshCw className="w-4 h-4" />
                    Refresh
                  </button>
                  <button 
                    onClick={() => exportData(intelligenceCompanies, 'threat-intel-export.csv')}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-rose-500 to-pink-600 text-white rounded-lg hover:from-rose-600 hover:to-pink-700 transition-colors shadow-lg shadow-rose-500/20"
                  >
                    <Download className="w-4 h-4" />
                    Export Intel
                  </button>
                </div>
              </div>

              {/* Critical Alerts Banner */}
              {threatStats.criticalIndicators > 0 && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-gradient-to-r from-rose-900/30 to-red-900/20 border border-rose-500/30 rounded-xl p-4 flex items-center gap-4"
                >
                  <div className="w-10 h-10 bg-gradient-to-br from-rose-500/30 to-red-500/30 rounded-lg flex items-center justify-center border border-rose-500/30">
                    <AlertOctagon className="w-5 h-5 text-rose-400" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-rose-300">Critical Threats Detected</h3>
                    <p className="text-rose-200/80 text-sm">
                      {threatStats.criticalIndicators} critical IOCs and {criticalVulns.length} unpatched CVEs require immediate attention
                    </p>
                  </div>
                  <button 
                    onClick={() => setActiveView('indicators')}
                    className="px-4 py-2 bg-gradient-to-r from-rose-500 to-red-500 text-white rounded-lg hover:from-rose-600 hover:to-red-600 transition-colors shadow-lg shadow-rose-500/20"
                  >
                    Review Now
                  </button>
                </motion.div>
              )}

              {/* Stats Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { 
                    label: 'Monitored Targets', 
                    value: threatStats.totalCompanies, 
                    change: `+${threatStats.companiesAtRisk} at risk`, 
                    changeType: 'negative',
                    icon: Target,
                    color: 'red'
                  },
                  { 
                    label: 'Active IOCs', 
                    value: threatStats.totalIndicators, 
                    change: `${threatStats.criticalIndicators} critical`, 
                    changeType: 'negative',
                    icon: Hash,
                    color: 'orange'
                  },
                  { 
                    label: 'Unpatched CVEs', 
                    value: threatStats.unpatchedVulns, 
                    change: `${criticalVulns.length} critical`, 
                    changeType: 'negative',
                    icon: Bug,
                    color: 'red'
                  },
                  { 
                    label: 'Security Incidents', 
                    value: threatStats.totalIncidents, 
                    change: 'Last 90 days', 
                    changeType: 'neutral',
                    icon: AlertTriangle,
                    color: 'yellow'
                  },
                ].map((stat, i) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                    className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-6 border border-indigo-500/20 hover:border-indigo-500/40 hover:shadow-xl hover:shadow-indigo-500/10 transition-all duration-300 group"
                  >
                    <div className="flex items-start justify-between">
                      <div>
                        <p className="text-sm text-slate-300 font-medium">{stat.label}</p>
                        <p className="text-3xl font-bold text-white mt-1">{stat.value}</p>
                      </div>
                      <div className={`w-10 h-10 bg-gradient-to-br from-${stat.color}-500/30 to-${stat.color}-600/30 rounded-lg flex items-center justify-center border border-${stat.color}-500/40`}>
                        <stat.icon className={`w-5 h-5 text-${stat.color}-300`} />
                      </div>
                    </div>
                    <div className="flex items-center gap-1 mt-4">
                      <span className={`text-sm font-medium ${stat.changeType === 'negative' ? 'text-rose-400' : 'text-emerald-400'}`}>
                        {stat.change}
                      </span>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Charts Row */}
              <div className="grid lg:grid-cols-3 gap-6">
                {/* Threat Trend */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="lg:col-span-2 bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-6 border border-indigo-500/20"
                >
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="font-semibold text-white">Threat Activity (7 Days)</h3>
                    <div className="flex items-center gap-4">
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 bg-rose-500 rounded-full" />
                        <span className="text-sm text-slate-300">IOCs</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 bg-orange-500 rounded-full" />
                        <span className="text-sm text-slate-300">Incidents</span>
                      </div>
                    </div>
                  </div>
                  <div className="h-72">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={threatTrendData}>
                        <defs>
                          <linearGradient id="colorIndicators" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                            <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                          </linearGradient>
                        </defs>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                        <XAxis dataKey="day" stroke="#94a3b8" />
                        <YAxis stroke="#94a3b8" />
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: '#1e293b',
                            border: 'none',
                            borderRadius: 8,
                            color: '#fff'
                          }}
                        />
                        <Area type="monotone" dataKey="indicators" name="Indicators" stroke="#ef4444" fillOpacity={1} fill="url(#colorIndicators)" strokeWidth={2} />
                        <Area type="monotone" dataKey="incidents" name="Incidents" stroke="#f97316" fill="transparent" strokeWidth={2} />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </motion.div>

                {/* Risk Distribution */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-6 border border-indigo-500/20"
                >
                  <h3 className="font-semibold text-white mb-6">Risk Distribution</h3>
                  <div className="h-56">
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={riskDistribution}
                          cx="50%"
                          cy="50%"
                          innerRadius={60}
                          outerRadius={85}
                          paddingAngle={3}
                          dataKey="value"
                        >
                          {riskDistribution.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                        </Pie>
                        <Tooltip 
                          contentStyle={{ 
                            backgroundColor: '#1e293b',
                            border: 'none',
                            borderRadius: 8,
                            color: '#fff'
                          }}
                        />
                      </PieChart>
                    </ResponsiveContainer>
                  </div>
                  <div className="space-y-2 mt-4">
                    {riskDistribution.map((item) => (
                      <div key={item.name} className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                          <span className="text-sm text-slate-600 dark:text-slate-400">{item.name}</span>
                        </div>
                        <span className="text-sm font-medium text-slate-900 dark:text-white">{item.value}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              </div>

              {/* Recent Critical IOCs */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl border border-indigo-500/20 overflow-hidden"
              >
                <div className="px-6 py-4 border-b border-indigo-500/20 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <AlertOctagon className="w-5 h-5 text-rose-400" />
                    <h3 className="font-semibold text-white">Recent Critical IOCs</h3>
                  </div>
                  <button 
                    onClick={() => setActiveView('indicators')}
                    className="text-sm text-indigo-300 hover:text-purple-300 transition-colors font-medium"
                  >
                    View All
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gradient-to-r from-slate-800/80 to-slate-900/80">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Type</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Indicator</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Severity</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Confidence</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Source</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">First Seen</th>
                        <th className="px-6 py-3 text-center text-xs font-semibold text-slate-300 uppercase tracking-wider">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700/50">
                      {recentIndicators.filter(i => i.severity === 'critical' || i.severity === 'high').slice(0, 5).map((indicator) => {
                        const IconComponent = IOC_TYPE_ICONS[indicator.type] || Hash;
                        return (
                          <tr key={indicator.id} className="hover:bg-indigo-500/5 transition-colors">
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-2">
                                <IconComponent className="w-4 h-4 text-slate-400" />
                                <span className="text-sm text-slate-300 uppercase font-medium">{indicator.type}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="font-mono text-sm text-white truncate max-w-xs">{indicator.value}</div>
                            </td>
                            <td className="px-6 py-4">
                              <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getSeverityBadge(indicator.severity)}`}>
                                {indicator.severity}
                              </span>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-2">
                                <div className="w-16 h-2 bg-slate-700 rounded-full overflow-hidden">
                                  <div 
                                    className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                                    style={{ width: `${indicator.confidence}%` }}
                                  />
                                </div>
                                <span className="text-sm text-slate-400">{indicator.confidence}%</span>
                              </div>
                            </td>
                            <td className="px-6 py-4 text-sm text-slate-400">{indicator.source}</td>
                            <td className="px-6 py-4 text-sm text-slate-400">
                              {new Date(indicator.firstSeen).toLocaleDateString()}
                            </td>
                            <td className="px-6 py-4 text-center">
                              <button 
                                onClick={() => setSelectedIndicator(indicator)}
                                className="p-2 text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-lg transition-colors"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </motion.div>

              {/* High Risk Targets */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7 }}
                className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl border border-indigo-500/20 overflow-hidden"
              >
                <div className="px-6 py-4 border-b border-indigo-500/20 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Target className="w-5 h-5 text-rose-400" />
                    <h3 className="font-semibold text-white">High Risk Targets</h3>
                  </div>
                  <button 
                    onClick={() => setActiveView('companies')}
                    className="text-sm text-indigo-300 hover:text-purple-300 transition-colors font-medium"
                  >
                    View All
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gradient-to-r from-slate-800/80 to-slate-900/80">
                      <tr>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Target</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Country</th>
                        <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Risk Level</th>
                        <th className="px-6 py-3 text-right text-xs font-semibold text-slate-300 uppercase tracking-wider">Threat Score</th>
                        <th className="px-6 py-3 text-center text-xs font-semibold text-slate-300 uppercase tracking-wider">IOCs</th>
                        <th className="px-6 py-3 text-center text-xs font-semibold text-slate-300 uppercase tracking-wider">Alerts</th>
                        <th className="px-6 py-3 text-center text-xs font-semibold text-slate-300 uppercase tracking-wider">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-700/50">
                      {intelligenceCompanies
                        .filter(c => c.riskLevel === 'critical' || c.riskLevel === 'high')
                        .sort((a, b) => b.threatScore - a.threatScore)
                        .slice(0, 5)
                        .map((company) => (
                          <tr key={company.id} className="hover:bg-indigo-500/5 transition-colors">
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-gradient-to-br from-slate-700 to-slate-800 rounded-lg flex items-center justify-center border border-slate-600/50">
                                  <span className="text-sm font-bold text-slate-300">{company.name.slice(0, 2).toUpperCase()}</span>
                                </div>
                                <div>
                                  <div className="font-medium text-white">{company.name}</div>
                                  <div className="text-sm text-slate-400">{company.ticker || company.industry}</div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-2">
                                <span className="text-lg">{company.countryCode === 'ID' ? '🇮🇩' : company.countryCode === 'SG' ? '🇸🇬' : company.countryCode === 'MY' ? '🇲🇾' : company.countryCode === 'TH' ? '🇹🇭' : company.countryCode === 'PH' ? '🇵🇭' : '🇻🇳'}</span>
                                <span className="text-sm text-slate-300">{company.country}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4">
                              <span className={`px-2.5 py-1 rounded-full text-xs font-medium border ${getRiskBadge(company.riskLevel)}`}>
                                {company.riskLevel.toUpperCase()}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-right">
                              <div className="flex items-center justify-end gap-2">
                                <div className="w-20 h-2 bg-slate-700 rounded-full overflow-hidden">
                                  <div 
                                    className={`h-full rounded-full ${company.threatScore >= 80 ? 'bg-gradient-to-r from-rose-500 to-red-500' : company.threatScore >= 60 ? 'bg-gradient-to-r from-orange-500 to-amber-500' : 'bg-gradient-to-r from-yellow-500 to-amber-500'}`}
                                    style={{ width: `${company.threatScore}%` }}
                                  />
                                </div>
                                <span className="text-sm font-medium text-white">{company.threatScore}</span>
                              </div>
                            </td>
                            <td className="px-6 py-4 text-center text-sm text-slate-400">
                              {company.threatIndicators.length}
                            </td>
                            <td className="px-6 py-4 text-center">
                              {company.alertCount > 0 ? (
                                <span className="inline-flex items-center justify-center w-6 h-6 bg-rose-500/20 text-rose-400 rounded-full text-xs font-medium border border-rose-500/30">
                                  {company.alertCount}
                                </span>
                              ) : (
                                <span className="text-slate-500">-</span>
                              )}
                            </td>
                            <td className="px-6 py-4 text-center">
                              <button 
                                onClick={() => setSelectedCompany(company)}
                                className="p-2 text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-lg transition-colors"
                              >
                                <Eye className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                    </tbody>
                  </table>
                </div>
              </motion.div>
            </div>
          )}

          {/* Other Views - Simplified */}
          {activeView === 'companies' && (
            <CompanyIntelligenceView 
              companies={filteredCompanies}
              onSelectCompany={setSelectedCompany}
              filterSeverity={filterSeverity}
              setFilterSeverity={setFilterSeverity}
              page={companyPage}
              itemsPerPage={companyItemsPerPage}
              onPageChange={setCompanyPage}
              onItemsPerPageChange={setCompanyItemsPerPage}
            />
          )}

          {activeView === 'indicators' && (
            <IndicatorsView 
              indicators={filteredIndicators}
              onSelectIndicator={setSelectedIndicator}
              filterSeverity={filterSeverity}
              setFilterSeverity={setFilterSeverity}
              filterType={filterType}
              setFilterType={setFilterType}
              page={indicatorPage}
              itemsPerPage={indicatorItemsPerPage}
              onPageChange={setIndicatorPage}
              onItemsPerPageChange={setIndicatorItemsPerPage}
            />
          )}

          {activeView === 'actors' && (
            <ThreatActorsView 
              actors={threatActors}
              onSelectActor={setSelectedActor}
            />
          )}

          {activeView === 'vulnerabilities' && (
            <VulnerabilitiesView 
              companies={intelligenceCompanies}
            />
          )}

          {activeView === 'incidents' && (
            <IncidentResponseView
              incidents={securityIncidents}
              stats={incidentStats}
              onSelectIncident={setSelectedIncident}
              filterStatus={incidentFilterStatus}
              setFilterStatus={setIncidentFilterStatus}
              filterSeverity={incidentFilterSeverity}
              setFilterSeverity={setIncidentFilterSeverity}
              searchQuery={incidentSearch}
              setSearchQuery={setIncidentSearch}
              page={incidentPage}
              itemsPerPage={incidentItemsPerPage}
              onPageChange={setIncidentPage}
              onItemsPerPageChange={setIncidentItemsPerPage}
            />
          )}

          {activeView === 'osint' && (
            <OSINTSourcesView
              sources={osintSources}
              feeds={osintFeeds}
              stats={osintStats}
              feedStats={feedStats}
              onSelectSource={setSelectedOSINTSource}
              filterType={osintFilterType}
              setFilterType={setOsintFilterType}
              searchQuery={osintSearch}
              setSearchQuery={setOsintSearch}
              page={osintPage}
              itemsPerPage={osintItemsPerPage}
              onPageChange={setOsintPage}
              onItemsPerPageChange={setOsintItemsPerPage}
            />
          )}

          {activeView === 'monitoring' && (
            <MonitoringView
              alerts={activeAlerts}
              sensors={sensors}
              rules={detectionRules}
              alertStats={alertStats}
              sensorStats={sensorStats}
              ruleStats={ruleStats}
              alertTrendData={alertTrendData}
              onSelectAlert={setSelectedAlert}
              onSelectSensor={setSelectedSensor}
              filterSeverity={alertFilterSeverity}
              setFilterSeverity={setAlertFilterSeverity}
              filterStatus={alertFilterStatus}
              setFilterStatus={setAlertFilterStatus}
              searchQuery={alertSearch}
              setSearchQuery={setAlertSearch}
              page={alertPage}
              itemsPerPage={alertItemsPerPage}
              onPageChange={setAlertPage}
              onItemsPerPageChange={setAlertItemsPerPage}
            />
          )}

          {/* Directory Views */}
          {activeView === 'companies-by-industry' && (
            <CompaniesByIndustryView
              companies={intelligenceCompanies}
              selectedIndustry={selectedIndustry}
              setSelectedIndustry={setSelectedIndustry}
              onSelectCompany={setSelectedCompany}
            />
          )}

          {activeView === 'isp-directory' && (
            <ISPDirectoryView
              isps={ispData}
              ispFilterCountry={ispFilterCountry}
              setIspFilterCountry={setIspFilterCountry}
              ispFilterType={ispFilterType}
              setIspFilterType={setIspFilterType}
              ispStats={ispStats}
              ixpStats={ixpStats}
              cableStats={cableStats}
              onSelectISP={setSelectedISP}
              page={ispPage}
              itemsPerPage={ispItemsPerPage}
              onPageChange={setIspPage}
              onItemsPerPageChange={setIspItemsPerPage}
            />
          )}
        </div>
      </main>

      {/* Company Detail Modal */}
      <AnimatePresence>
        {selectedCompany && (
          <CompanyDetailModal 
            company={selectedCompany}
            onClose={() => setSelectedCompany(null)}
          />
        )}
      </AnimatePresence>

      {/* Indicator Detail Modal */}
      <AnimatePresence>
        {selectedIndicator && (
          <IndicatorDetailModal 
            indicator={selectedIndicator}
            onClose={() => setSelectedIndicator(null)}
          />
        )}
      </AnimatePresence>

      {/* Threat Actor Modal */}
      <AnimatePresence>
        {selectedActor && (
          <ThreatActorModal 
            actor={selectedActor}
            onClose={() => setSelectedActor(null)}
          />
        )}
      </AnimatePresence>

      {/* ISP Detail Modal */}
      <AnimatePresence>
        {selectedISP && (
          <ISPDetailModal
            isp={selectedISP}
            onClose={() => setSelectedISP(null)}
          />
        )}
      </AnimatePresence>

      {/* Incident Detail Modal */}
      <AnimatePresence>
        {selectedIncident && (
          <IncidentDetailModal
            incident={selectedIncident}
            onClose={() => setSelectedIncident(null)}
          />
        )}
      </AnimatePresence>

      {/* Alert Detail Modal */}
      <AnimatePresence>
        {selectedAlert && (
          <AlertDetailModal
            alert={selectedAlert}
            onClose={() => setSelectedAlert(null)}
          />
        )}
      </AnimatePresence>

      {/* Sensor Detail Modal */}
      <AnimatePresence>
        {selectedSensor && (
          <SensorDetailModal
            sensor={selectedSensor}
            onClose={() => setSelectedSensor(null)}
          />
        )}
      </AnimatePresence>

      {/* OSINT Source Detail Modal */}
      <AnimatePresence>
        {selectedOSINTSource && (
          <OSINTSourceDetailModal
            source={selectedOSINTSource}
            onClose={() => setSelectedOSINTSource(null)}
          />
        )}
      </AnimatePresence>
    </div>
  );
}

// Sub-components for different views
// Pagination Component
function Pagination({ currentPage, totalPages, onPageChange, itemsPerPage, onItemsPerPageChange, totalItems }: any) {
  const startItem = (currentPage - 1) * itemsPerPage + 1;
  const endItem = Math.min(currentPage * itemsPerPage, totalItems);
  
  return (
    <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-6 py-4 border-t border-indigo-500/20">
      <div className="flex items-center gap-4">
        <span className="text-sm text-slate-400">
          Showing {startItem} to {endItem} of {totalItems} entries
        </span>
        <select
          value={itemsPerPage}
          onChange={(e) => onItemsPerPageChange(Number(e.target.value))}
          className="px-2 py-1 bg-slate-800/80 border border-slate-600/50 rounded text-sm text-slate-200"
        >
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={25}>25</option>
          <option value={50}>50</option>
        </select>
      </div>
      
      <div className="flex items-center gap-2">
        <button
          onClick={() => onPageChange(1)}
          disabled={currentPage === 1}
          className="p-2 rounded-lg hover:bg-indigo-500/10 disabled:opacity-50 disabled:cursor-not-allowed text-slate-400"
        >
          <ChevronFirst className="w-4 h-4" />
        </button>
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          className="p-2 rounded-lg hover:bg-indigo-500/10 disabled:opacity-50 disabled:cursor-not-allowed text-slate-400"
        >
          <ChevronLeft className="w-4 h-4" />
        </button>
        
        <div className="flex items-center gap-1">
          {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
            let pageNum;
            if (totalPages <= 5) {
              pageNum = i + 1;
            } else if (currentPage <= 3) {
              pageNum = i + 1;
            } else if (currentPage >= totalPages - 2) {
              pageNum = totalPages - 4 + i;
            } else {
              pageNum = currentPage - 2 + i;
            }
            return (
              <button
                key={pageNum}
                onClick={() => onPageChange(pageNum)}
                className={`w-8 h-8 rounded-lg text-sm font-medium transition-colors ${
                  currentPage === pageNum
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white'
                    : 'hover:bg-indigo-500/10 text-slate-400'
                }`}
              >
                {pageNum}
              </button>
            );
          })}
        </div>
        
        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronRight className="w-4 h-4" />
        </button>
        <button
          onClick={() => onPageChange(totalPages)}
          disabled={currentPage === totalPages}
          className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ChevronLast className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

// Table Controls Component
function TableControls({ searchValue, onSearchChange, searchPlaceholder = "Search...", children }: any) {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-4">
      <div className="relative w-full sm:w-72">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-indigo-400" />
        <input
          type="text"
          placeholder={searchPlaceholder}
          value={searchValue}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-9 pr-4 py-2 bg-slate-800/80 border border-slate-600/50 rounded-lg text-sm text-white placeholder-slate-500 focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50"
        />
      </div>
      <div className="flex items-center gap-3">
        {children}
      </div>
    </div>
  );
}

// Right Panel Component (replaces modal)
function RightPanel({ isOpen, onClose, title, children }: any) {
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          />
          {/* Panel */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full sm:w-[600px] lg:w-[700px] bg-gradient-to-br from-slate-900 to-slate-950 shadow-2xl shadow-indigo-500/20 z-50 overflow-hidden flex flex-col border-l border-indigo-500/20"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 border-b border-indigo-500/20 bg-gradient-to-r from-slate-900 to-slate-950">
              <h2 className="text-lg font-semibold text-white">{title}</h2>
              <button
                onClick={onClose}
                className="p-2 hover:bg-indigo-500/10 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>
            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {children}
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

function CompanyIntelligenceView({ companies, onSelectCompany, filterSeverity, setFilterSeverity, page, itemsPerPage, onPageChange, onItemsPerPageChange }: any) {
  const totalPages = Math.ceil(companies.length / itemsPerPage);
  const paginatedCompanies = companies.slice((page - 1) * itemsPerPage, page * itemsPerPage);
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Target Intelligence</h1>
          <p className="text-slate-400">Comprehensive threat profiles for monitored organizations</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={filterSeverity}
            onChange={(e) => setFilterSeverity(e.target.value)}
            className="px-3 py-2 bg-slate-800/80 border border-slate-600/50 rounded-lg text-sm text-slate-200"
          >
            <option value="all">All Risk Levels</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-6">
        {paginatedCompanies.map((company: IntelligenceCompany) => (
          <motion.div
            key={company.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ y: -4 }}
            onClick={() => onSelectCompany(company)}
            className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-6 border border-indigo-500/20 cursor-pointer hover:border-indigo-500/40 hover:shadow-xl hover:shadow-indigo-500/10 transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-slate-700 to-slate-800 rounded-lg flex items-center justify-center border border-slate-600/50">
                  <span className="text-lg font-bold text-slate-300">{company.name.slice(0, 2).toUpperCase()}</span>
                </div>
                <div>
                  <h3 className="font-semibold text-white">{company.name}</h3>
                  <p className="text-sm text-slate-400">{company.ticker || company.industry}</p>
                </div>
              </div>
              <span className={`px-2 py-1 rounded text-xs font-medium border ${getRiskBadge(company.riskLevel)}`}>
                {company.riskLevel.toUpperCase()}
              </span>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-white">{company.threatScore}</div>
                <div className="text-xs text-slate-400">Threat Score</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">{company.threatIndicators.length}</div>
                <div className="text-xs text-slate-400">IOCs</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">{company.vulnerabilities.filter((v: Vulnerability) => !v.patchedDate).length}</div>
                <div className="text-xs text-slate-400">Vulns</div>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-slate-700/50">
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <MapPin className="w-4 h-4" />
                {company.country}
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Clock className="w-4 h-4" />
                {new Date(company.lastScanned).toLocaleDateString()}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      {companies.length > itemsPerPage && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={onPageChange}
          itemsPerPage={itemsPerPage}
          onItemsPerPageChange={onItemsPerPageChange}
          totalItems={companies.length}
        />
      )}
    </div>
  );
}

function IndicatorsView({ indicators, onSelectIndicator, filterSeverity, setFilterSeverity, filterType, setFilterType, page, itemsPerPage, onPageChange, onItemsPerPageChange }: any) {
  const totalPages = Math.ceil(indicators.length / itemsPerPage);
  const paginatedIndicators = indicators.slice((page - 1) * itemsPerPage, page * itemsPerPage);
  
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">IOC Repository</h1>
          <p className="text-slate-400">Indicators of Compromise from multiple sources</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-3 py-2 bg-slate-800/80 border border-slate-600/50 rounded-lg text-sm text-slate-200"
          >
            <option value="all">All Types</option>
            <option value="ip">IP Address</option>
            <option value="domain">Domain</option>
            <option value="hash">File Hash</option>
            <option value="url">URL</option>
            <option value="email">Email</option>
            <option value="cve">CVE</option>
          </select>
          <select
            value={filterSeverity}
            onChange={(e) => setFilterSeverity(e.target.value)}
            className="px-3 py-2 bg-slate-800/80 border border-slate-600/50 rounded-lg text-sm text-slate-200"
          >
            <option value="all">All Severities</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
      </div>

      <div className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl border border-indigo-500/20 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-slate-800/80 to-slate-900/80">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Indicator</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Severity</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Confidence</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Source</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-slate-300 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {paginatedIndicators.map((indicator: ThreatIndicator) => {
                const IconComponent = IOC_TYPE_ICONS[indicator.type] || Hash;
                return (
                  <tr key={indicator.id} className="hover:bg-indigo-500/5 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <IconComponent className="w-4 h-4 text-slate-400" />
                        <span className="text-sm text-slate-300 uppercase font-medium">{indicator.type}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="font-mono text-sm text-white truncate max-w-xs">{indicator.value}</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getSeverityBadge(indicator.severity)}`}>
                        {indicator.severity}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <div className="w-16 h-2 bg-slate-700 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                            style={{ width: `${indicator.confidence}%` }}
                          />
                        </div>
                        <span className="text-sm text-slate-400">{indicator.confidence}%</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-400">{indicator.source}</td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button 
                          onClick={() => onSelectIndicator(indicator)}
                          className="p-2 text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-lg transition-colors"
                        >
                          <Eye className="w-4 h-4" />
                        </button>
                        <button 
                          onClick={() => navigator.clipboard.writeText(indicator.value)}
                          className="p-2 text-slate-400 hover:text-emerald-400 hover:bg-emerald-500/10 rounded-lg transition-colors"
                        >
                          <Copy className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {indicators.length > itemsPerPage && (
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={onPageChange}
            itemsPerPage={itemsPerPage}
            onItemsPerPageChange={onItemsPerPageChange}
            totalItems={indicators.length}
          />
        )}
      </div>
    </div>
  );
}

function ThreatActorsView({ actors, onSelectActor }: any) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Threat Actors</h1>
        <p className="text-slate-400">Known adversary groups and their TTPs</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {actors.map((actor: any) => (
          <motion.div
            key={actor.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ y: -4 }}
            onClick={() => onSelectActor(actor)}
            className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-6 border border-indigo-500/20 cursor-pointer hover:border-indigo-500/40 hover:shadow-xl hover:shadow-indigo-500/10 transition-all"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-gradient-to-br from-rose-500/20 to-red-500/20 rounded-lg flex items-center justify-center border border-rose-500/30">
                  <Skull className="w-6 h-6 text-rose-400" />
                </div>
                <div>
                  <h3 className="font-semibold text-white">{actor.name}</h3>
                  <p className="text-sm text-slate-400">{actor.aliases.slice(0, 2).join(', ')}</p>
                </div>
              </div>
              <span className={`px-2 py-1 rounded text-xs font-medium border ${getRiskBadge(actor.threatLevel)}`}>
                {actor.threatLevel.toUpperCase()}
              </span>
            </div>

            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <MapPin className="w-4 h-4 text-slate-400" />
                <span className="text-slate-300">Origin: {actor.origin}</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <Target className="w-4 h-4 text-slate-400" />
                <span className="text-slate-300">Targets: {actor.targets.slice(0, 3).join(', ')}</span>
              </div>
              <div className="flex flex-wrap gap-2 mt-3">
                {actor.tactics.slice(0, 4).map((tactic: string) => (
                  <span key={tactic} className="px-2 py-1 bg-slate-800/80 rounded text-xs text-slate-400 border border-slate-700/50">
                    {tactic.replace('_', ' ')}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function VulnerabilitiesView({ companies }: any) {
  const allVulns = companies.flatMap((c: any) => c.vulnerabilities.map((v: any) => ({ ...v, company: c.name })));
  
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">Vulnerability Management</h1>
        <p className="text-slate-400">CVE tracking and patch status across targets</p>
      </div>

      <div className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl border border-indigo-500/20 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-slate-800/80 to-slate-900/80">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">CVE</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Title</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Affected Target</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-slate-300 uppercase tracking-wider">CVSS</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-slate-300 uppercase tracking-wider">Severity</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-slate-300 uppercase tracking-wider">Exploit</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-slate-300 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {allVulns.sort((a: any, b: any) => b.cvss - a.cvss).map((vuln: any) => (
                <tr key={vuln.cve} className="hover:bg-indigo-500/5 transition-colors">
                  <td className="px-6 py-4">
                    <span className="font-mono text-sm text-indigo-400 hover:text-indigo-300 hover:underline cursor-pointer">{vuln.cve}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-300">{vuln.title}</td>
                  <td className="px-6 py-4 text-sm text-slate-400">{vuln.company}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`inline-flex items-center justify-center w-10 h-6 rounded text-xs font-medium border ${
                      vuln.cvss >= 9 ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' :
                      vuln.cvss >= 7 ? 'bg-orange-500/20 text-orange-300 border-orange-500/40' :
                      vuln.cvss >= 4 ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' :
                      'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                    }`}>
                      {vuln.cvss}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityBadge(vuln.severity)}`}>
                      {vuln.severity}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    {vuln.exploitAvailable ? (
                      <span className="inline-flex items-center gap-1 text-rose-400 text-sm">
                        <AlertTriangle className="w-4 h-4" />
                        Yes
                      </span>
                    ) : (
                      <span className="text-slate-500 text-sm">No</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-center">
                    {vuln.patchedDate ? (
                      <span className="inline-flex items-center gap-1 text-emerald-400 text-sm">
                        <CheckCircle2 className="w-4 h-4" />
                        Patched
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-rose-400 text-sm">
                        <AlertCircle className="w-4 h-4" />
                        Open
                      </span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// Modal Components
function CompanyDetailModal({ company, onClose }: any) {
  const [activeTab, setActiveTab] = useState('overview');
  
  const tabs = [
    { id: 'overview', label: 'Overview' },
    { id: 'indicators', label: 'IOCs' },
    { id: 'footprint', label: 'Digital Footprint' },
    { id: 'incidents', label: 'Incidents' },
    { id: 'vulns', label: 'Vulnerabilities' },
  ];

  return (
    <RightPanel isOpen={!!company} onClose={onClose} title="">
      {/* Custom Header */}
      <div className="mb-6">
        <div className="flex items-center gap-4 mb-4">
          <div className="w-16 h-16 bg-gradient-to-br from-slate-700 to-slate-800 rounded-xl flex items-center justify-center border border-slate-600/50">
            <span className="text-2xl font-bold text-slate-300">{company.name.slice(0, 2).toUpperCase()}</span>
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">{company.name}</h2>
            <div className="flex items-center gap-3 mt-1 flex-wrap">
              <span className="text-sm text-slate-400">{company.ticker}</span>
              <span className="px-2 py-0.5 bg-slate-800/80 rounded text-xs text-slate-300 border border-slate-700/50">{company.industry}</span>
              <span className={`px-2 py-0.5 rounded text-xs font-medium border ${getRiskBadge(company.riskLevel)}`}>
                {company.riskLevel.toUpperCase()} RISK
              </span>
            </div>
          </div>
        </div>
        
        {/* Tabs */}
        <div className="flex gap-1 border-b border-indigo-500/20 overflow-x-auto">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-3 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${
                activeTab === tab.id
                  ? 'border-indigo-500 text-indigo-400'
                  : 'border-transparent text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto max-h-[60vh]">
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Threat Score */}
              <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl p-6 border border-indigo-500/10">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-white">Threat Assessment</h3>
                  <span className="text-3xl font-bold text-rose-400">{company.threatScore}/100</span>
                </div>
                <div className="w-full h-3 bg-slate-700 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-gradient-to-r from-emerald-500 via-amber-500 to-rose-500 rounded-full"
                    style={{ width: `${company.threatScore}%` }}
                  />
                </div>
                <div className="grid grid-cols-5 gap-4 mt-6">
                  {[
                    { label: 'Cyber Risk', value: company.riskAssessment.cyberRisk },
                    { label: 'Data Privacy', value: company.riskAssessment.dataPrivacyRisk },
                    { label: 'Supply Chain', value: company.riskAssessment.supplyChainRisk },
                    { label: 'Reputation', value: company.riskAssessment.reputationRisk },
                    { label: 'Financial', value: company.riskAssessment.financialRisk },
                  ].map((risk) => (
                    <div key={risk.label} className="text-center">
                      <div className="text-2xl font-bold text-white">{risk.value}</div>
                      <div className="text-xs text-slate-400">{risk.label}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Risk Factors */}
              <div>
                <h3 className="font-semibold text-white mb-4">Risk Factors</h3>
                <div className="space-y-3">
                  {company.riskAssessment.factors.map((factor: any, i: number) => (
                    <div key={i} className="flex items-center gap-4 p-4 bg-gradient-to-r from-slate-800/50 to-slate-900/50 rounded-lg border border-indigo-500/10">
                      <div className={`w-2 h-12 rounded-full ${
                        factor.impact === 'critical' ? 'bg-gradient-to-b from-rose-500 to-red-500' :
                        factor.impact === 'high' ? 'bg-gradient-to-b from-orange-500 to-amber-500' :
                        'bg-gradient-to-b from-yellow-500 to-amber-500'
                      }`} />
                      <div className="flex-1">
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-white">{factor.name}</span>
                          <span className="text-sm font-medium text-slate-400">Score: {factor.score}</span>
                        </div>
                        <p className="text-sm text-slate-400 mt-1">{factor.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'indicators' && (
            <div className="space-y-4">
              {company.threatIndicators.map((indicator: ThreatIndicator) => (
                <div key={indicator.id} className="p-4 bg-gradient-to-r from-slate-800/50 to-slate-900/50 rounded-lg border border-indigo-500/10">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getSeverityBadge(indicator.severity)}`}>
                        {indicator.severity}
                      </span>
                      <span className="text-xs text-slate-400 uppercase">{indicator.type}</span>
                    </div>
                    <span className="text-xs text-slate-500">{indicator.source}</span>
                  </div>
                  <div className="mt-2 font-mono text-sm text-slate-900 dark:text-white">{indicator.value}</div>
                  <p className="text-sm text-slate-500 mt-1">{indicator.description}</p>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'footprint' && (
            <div className="space-y-6">
              {/* Domains */}
              <div>
                <h3 className="font-semibold text-white mb-3">Domains</h3>
                <div className="space-y-2">
                  {company.digitalFootprint.domains.map((domain: any, i: number) => (
                    <div key={i} className="p-3 bg-gradient-to-r from-slate-800/50 to-slate-900/50 rounded-lg border border-indigo-500/10">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-white">{domain.domain}</span>
                        <span className="text-xs text-slate-400">{domain.registrar}</span>
                      </div>
                      <div className="flex items-center gap-4 mt-2 text-xs text-slate-400">
                        <span>DNSSEC: {domain.securityFeatures.dnssec ? '✓' : '✗'}</span>
                        <span>SPF: {domain.securityFeatures.spf ? '✓' : '✗'}</span>
                        <span>DMARC: {domain.securityFeatures.dmarc ? '✓' : '✗'}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* IP Addresses */}
              <div>
                <h3 className="font-semibold text-white mb-3">IP Addresses</h3>
                <div className="grid grid-cols-2 gap-2">
                  {company.digitalFootprint.ipAddresses.map((ip: any, i: number) => (
                    <div key={i} className="p-3 bg-gradient-to-r from-slate-800/50 to-slate-900/50 rounded-lg border border-indigo-500/10">
                      <div className="font-mono text-sm text-white">{ip.ip}</div>
                      <div className="text-xs text-slate-400 mt-1">{ip.isp}</div>
                      <div className="flex items-center gap-2 mt-2">
                        {ip.openPorts.map((port: number) => (
                          <span key={port} className="px-1.5 py-0.5 bg-slate-700/50 rounded text-xs text-slate-300">:{port}</span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Exposed Services */}
              {company.digitalFootprint.exposedServices.length > 0 && (
                <div>
                  <h3 className="font-semibold text-white mb-3">Exposed Services</h3>
                  <div className="space-y-2">
                    {company.digitalFootprint.exposedServices.map((service: any, i: number) => (
                      <div key={i} className="flex items-center justify-between p-3 bg-gradient-to-r from-rose-900/20 to-red-900/20 rounded-lg border border-rose-500/20">
                        <div className="flex items-center gap-3">
                          <Server className="w-4 h-4 text-rose-400" />
                          <span className="text-sm text-white">{service.service}</span>
                          <span className="text-xs text-slate-400">Port {service.port}</span>
                        </div>
                        <span className={`px-2 py-1 rounded text-xs font-medium ${getSeverityBadge(service.risk)}`}>
                          {service.risk}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {activeTab === 'incidents' && (
            <div className="space-y-4">
              {company.securityIncidents.length > 0 ? (
                company.securityIncidents.map((incident: SecurityIncident) => (
                  <div key={incident.id} className="p-4 bg-gradient-to-r from-slate-800/50 to-slate-900/50 rounded-lg border border-indigo-500/10">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${getSeverityBadge(incident.severity)}`}>
                          {incident.severity}
                        </span>
                        <span className="text-sm font-medium text-white uppercase">{incident.type.replace('_', ' ')}</span>
                      </div>
                      <span className="text-xs text-slate-500">{new Date(incident.date).toLocaleDateString()}</span>
                    </div>
                    <p className="text-sm text-slate-300 mt-2">{incident.description}</p>
                    <p className="text-sm text-slate-400 mt-1">Impact: {incident.impact}</p>
                    {incident.affectedRecords && (
                      <p className="text-sm text-rose-400 mt-1">Affected records: {incident.affectedRecords.toLocaleString()}</p>
                    )}
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-slate-400">
                  <ShieldCheck className="w-12 h-12 mx-auto mb-3 text-emerald-400" />
                  <p>No security incidents recorded</p>
                </div>
              )}
            </div>
          )}

          {activeTab === 'vulns' && (
            <div className="space-y-4">
              {company.vulnerabilities.map((vuln: Vulnerability) => (
                <div key={vuln.cve} className="p-4 bg-gradient-to-r from-slate-800/50 to-slate-900/50 rounded-lg border border-indigo-500/10">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-sm text-indigo-400">{vuln.cve}</span>
                      <span className={`px-2 py-1 rounded text-xs font-medium ${getSeverityBadge(vuln.severity)}`}>
                        {vuln.severity}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="text-sm font-medium text-white">CVSS: {vuln.cvss}</span>
                      {vuln.exploitAvailable && (
                        <span className="px-2 py-1 bg-rose-500/20 text-rose-400 rounded text-xs border border-rose-500/30">Exploit Available</span>
                      )}
                    </div>
                  </div>
                  <p className="text-sm text-slate-300 mt-2">{vuln.title}</p>
                  <p className="text-sm text-slate-400 mt-1">{vuln.description}</p>
                  <div className="flex items-center gap-4 mt-3">
                    <span className="text-xs text-slate-400">Published: {new Date(vuln.publishedDate).toLocaleDateString()}</span>
                    {vuln.patchedDate ? (
                      <span className="text-xs text-green-600">Patched: {new Date(vuln.patchedDate).toLocaleDateString()}</span>
                    ) : (
                      <span className="text-xs text-red-600">Unpatched</span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
    </RightPanel>
  );
}

function IndicatorDetailModal({ indicator, onClose }: any) {
  return (
    <RightPanel isOpen={!!indicator} onClose={onClose} title="IOC Details">
      <div className="space-y-6">
          <div>
            <label className="text-sm text-slate-400">Indicator Value</label>
            <div className="flex items-center gap-2 mt-1">
              <code className="flex-1 p-3 bg-slate-800/80 rounded-lg font-mono text-sm text-white border border-indigo-500/20">{indicator.value}</code>
              <button 
                onClick={() => navigator.clipboard.writeText(indicator.value)}
                className="p-2 bg-indigo-500/20 text-indigo-400 rounded-lg hover:bg-indigo-500/30 border border-indigo-500/30"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-slate-400">Type</label>
              <p className="font-medium text-white uppercase">{indicator.type}</p>
            </div>
            <div>
              <label className="text-sm text-slate-400">Severity</label>
              <span className={`px-2 py-1 rounded text-sm font-medium ${getSeverityBadge(indicator.severity)}`}>
                {indicator.severity}
              </span>
            </div>
            <div>
              <label className="text-sm text-slate-400">Confidence</label>
              <p className="font-medium text-white">{indicator.confidence}%</p>
            </div>
            <div>
              <label className="text-sm text-slate-400">Source</label>
              <p className="font-medium text-white">{indicator.source}</p>
            </div>
          </div>

          <div>
            <label className="text-sm text-slate-400">Description</label>
            <p className="text-slate-300 mt-1">{indicator.description}</p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm text-slate-400">First Seen</label>
              <p className="text-slate-300">{new Date(indicator.firstSeen).toLocaleString()}</p>
            </div>
            <div>
              <label className="text-sm text-slate-400">Last Seen</label>
              <p className="text-slate-300">{new Date(indicator.lastSeen).toLocaleString()}</p>
            </div>
          </div>

          <div className="flex gap-3 pt-4 border-t border-indigo-500/20">
            <button className="flex-1 py-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg hover:from-indigo-600 hover:to-purple-600">
              Add to Watchlist
            </button>
            <button className="flex-1 py-2 bg-slate-700/50 text-slate-300 rounded-lg hover:bg-slate-700 border border-slate-600/50">
              Create Alert
            </button>
          </div>
      </div>
    </RightPanel>
  );
}

function ThreatActorModal({ actor, onClose }: any) {
  return (
    <RightPanel isOpen={!!actor} onClose={onClose} title="">
      <div className="mb-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-rose-500/20 to-red-500/20 rounded-xl flex items-center justify-center border border-rose-500/30">
            <Skull className="w-8 h-8 text-rose-400" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">{actor.name}</h2>
            <p className="text-sm text-slate-400">{actor.aliases.join(', ')}</p>
          </div>
        </div>
      </div>

      <div className="space-y-6">
          <div className="flex items-center gap-6">
            <div>
              <label className="text-sm text-slate-400">Origin</label>
              <p className="font-medium text-white">{actor.origin}</p>
            </div>
            <div>
              <label className="text-sm text-slate-400">Active Since</label>
              <p className="font-medium text-white">{actor.activeSince}</p>
            </div>
            <div>
              <label className="text-sm text-slate-400">Threat Level</label>
              <span className={`px-2 py-1 rounded text-sm font-medium ${getSeverityBadge(actor.threatLevel)}`}>
                {actor.threatLevel}
              </span>
            </div>
          </div>

          <div>
            <label className="text-sm text-slate-400">Motivation</label>
            <div className="flex flex-wrap gap-2 mt-2">
              {actor.motivation.map((m: string) => (
                <span key={m} className="px-3 py-1 bg-slate-800/80 rounded-full text-sm text-slate-300 border border-slate-700/50">
                  {m.replace('_', ' ')}
                </span>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm text-slate-400">Target Sectors</label>
            <div className="flex flex-wrap gap-2 mt-2">
              {actor.targets.map((t: string) => (
                <span key={t} className="px-3 py-1 bg-rose-500/20 rounded-full text-sm text-rose-400 border border-rose-500/30">
                  {t}
                </span>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm text-slate-400">Tactics & Techniques</label>
            <div className="flex flex-wrap gap-2 mt-2">
              {actor.tactics.map((t: string) => (
                <span key={t} className="px-3 py-1 bg-slate-800/80 rounded-full text-sm text-slate-300 border border-slate-700/50">
                  {t.replace('_', ' ')}
                </span>
              ))}
            </div>
          </div>
        </div>
    </RightPanel>
  );
}

// Directory View Components
function CompaniesByIndustryView({ companies, selectedIndustry, setSelectedIndustry, onSelectCompany }: any) {
  // Get unique industries
  const industries = [...new Set(companies.map((c: any) => c.industry as string))].sort() as string[];
  
  // Filter companies by industry
  const filteredCompanies = selectedIndustry === 'all' 
    ? companies 
    : companies.filter((c: any) => c.industry === selectedIndustry);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Companies by Industry</h1>
          <p className="text-slate-400">Browse targets organized by industry sector</p>
        </div>
        <select
          value={selectedIndustry}
          onChange={(e) => setSelectedIndustry(e.target.value)}
          className="px-4 py-2 bg-slate-800/80 border border-slate-600/50 rounded-lg text-sm text-slate-200"
        >
          <option value="all">All Industries</option>
          {industries.map((industry) => (
            <option key={industry} value={industry}>{industry}</option>
          ))}
        </select>
      </div>

      {/* Industry Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {industries.slice(0, 12).map((industry) => {
          const count = companies.filter((c: any) => c.industry === industry).length;
          const avgThreatScore = Math.round(
            companies.filter((c: any) => c.industry === industry).reduce((sum: number, c: any) => sum + c.threatScore, 0) / count
          );
          return (
            <motion.div
              key={industry}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              whileHover={{ y: -2 }}
              onClick={() => setSelectedIndustry(industry)}
              className={`p-4 rounded-xl border cursor-pointer transition-all ${
                selectedIndustry === industry 
                  ? 'bg-gradient-to-br from-rose-500/20 to-red-500/20 border-rose-500/40' 
                  : 'bg-gradient-to-br from-slate-900/80 to-slate-950/80 border-indigo-500/20 hover:border-indigo-500/40 hover:shadow-xl hover:shadow-indigo-500/10'
              }`}
            >
              <div className="text-lg font-bold text-white">{count}</div>
              <div className="text-xs text-slate-400 truncate">{industry}</div>
              <div className={`text-xs mt-1 ${avgThreatScore >= 60 ? 'text-rose-400' : avgThreatScore >= 40 ? 'text-orange-400' : 'text-emerald-400'}`}>
                Avg: {avgThreatScore}
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Company List */}
      <div className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl border border-indigo-500/20 overflow-hidden">
        <div className="px-6 py-4 border-b border-indigo-500/20 flex items-center justify-between">
          <h3 className="font-semibold text-white">
            {selectedIndustry === 'all' ? 'All Companies' : selectedIndustry}
          </h3>
          <span className="text-sm text-slate-400">{filteredCompanies.length} companies</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-slate-800/80 to-slate-900/80">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Company</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Industry</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Country</th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-slate-300 uppercase tracking-wider">Threat Score</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-slate-300 uppercase tracking-wider">Risk</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-slate-300 uppercase tracking-wider">IOCs</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-slate-300 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {filteredCompanies.map((company: any) => (
                <tr key={company.id} className="hover:bg-indigo-500/5 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-slate-700 to-slate-800 rounded-lg flex items-center justify-center border border-slate-600/50">
                        <span className="text-sm font-bold text-slate-300">{company.name.slice(0, 2).toUpperCase()}</span>
                      </div>
                      <div>
                        <div className="font-medium text-white">{company.name}</div>
                        <div className="text-sm text-slate-400">{company.ticker}</div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-400">{company.industry}</td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{company.countryCode === 'ID' ? '🇮🇩' : company.countryCode === 'SG' ? '🇸🇬' : company.countryCode === 'MY' ? '🇲🇾' : company.countryCode === 'TH' ? '🇹🇭' : company.countryCode === 'PH' ? '🇵🇭' : '🇻🇳'}</span>
                      <span className="text-sm text-slate-300">{company.country}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <div className="w-20 h-2 bg-slate-700 rounded-full overflow-hidden">
                        <div 
                          className={`h-full rounded-full ${company.threatScore >= 80 ? 'bg-gradient-to-r from-rose-500 to-red-500' : company.threatScore >= 60 ? 'bg-gradient-to-r from-orange-500 to-amber-500' : 'bg-gradient-to-r from-emerald-500 to-green-500'}`}
                          style={{ width: `${company.threatScore}%` }}
                        />
                      </div>
                      <span className="text-sm font-medium text-white">{company.threatScore}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${getRiskBadge(company.riskLevel)}`}>
                      {company.riskLevel.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center text-sm text-slate-400">
                    {company.threatIndicators.length}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button 
                      onClick={() => onSelectCompany(company)}
                      className="p-2 text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-lg transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function ISPDirectoryView({ isps, ispFilterCountry, setIspFilterCountry, ispFilterType, setIspFilterType, ispStats, ixpStats, cableStats, onSelectISP, page, itemsPerPage, onPageChange, onItemsPerPageChange }: any) {
  const countries = ['ID', 'SG', 'MY', 'TH', 'PH', 'VN'];
  
  const filteredISPs = isps.filter((isp: ISP) => {
    const matchesCountry = ispFilterCountry === 'all' || isp.countryCode === ispFilterCountry;
    const matchesType = ispFilterType === 'all' || isp.type === ispFilterType;
    return matchesCountry && matchesType;
  });

  const totalPages = Math.ceil(filteredISPs.length / itemsPerPage);
  const paginatedISPs = filteredISPs.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">ISP/ASN Directory</h1>
          <p className="text-slate-400">Internet service providers and autonomous systems in ASEAN</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={ispFilterCountry}
            onChange={(e) => setIspFilterCountry(e.target.value)}
            className="px-3 py-2 bg-slate-800/80 border border-slate-600/50 rounded-lg text-sm text-slate-200"
          >
            <option value="all">All Countries</option>
            {countries.map((code: string) => (
              <option key={code} value={code}>{code === 'ID' ? '🇮🇩 Indonesia' : code === 'SG' ? '🇸🇬 Singapore' : code === 'MY' ? '🇲🇾 Malaysia' : code === 'TH' ? '🇹🇭 Thailand' : code === 'PH' ? '🇵🇭 Philippines' : '🇻🇳 Vietnam'}</option>
            ))}
          </select>
          <select
            value={ispFilterType}
            onChange={(e) => setIspFilterType(e.target.value)}
            className="px-3 py-2 bg-slate-800/80 border border-slate-600/50 rounded-lg text-sm text-slate-200"
          >
            <option value="all">All Types</option>
            <option value="tier1">Tier 1</option>
            <option value="tier2">Tier 2</option>
            <option value="tier3">Tier 3</option>
            <option value="enterprise">Enterprise</option>
            <option value="government">Government</option>
          </select>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-4 border border-indigo-500/20">
          <div className="text-2xl font-bold text-white">{ispStats.totalISPs}</div>
          <div className="text-sm text-slate-400">Total ISPs</div>
        </div>
        <div className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-4 border border-indigo-500/20">
          <div className="text-2xl font-bold text-white">{(ispStats.totalIPv4 / 1000000).toFixed(1)}M</div>
          <div className="text-sm text-slate-400">IPv4 Addresses</div>
        </div>
        <div className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-4 border border-indigo-500/20">
          <div className="text-2xl font-bold text-white">{ixpStats.totalIXPs}</div>
          <div className="text-sm text-slate-400">IXPs</div>
        </div>
        <div className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-4 border border-indigo-500/20">
          <div className="text-2xl font-bold text-white">{cableStats.length}</div>
          <div className="text-sm text-slate-400">Submarine Cables</div>
        </div>
      </div>

      {/* Country Distribution */}
      <div className="grid md:grid-cols-2 gap-6">
        <div className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-6 border border-indigo-500/20">
          <h3 className="font-semibold text-white mb-4">ISPs by Country</h3>
          <div className="space-y-3">
            {Object.entries(ispStats.byCountry).map(([code, count]: [string, any]) => (
              <div key={code} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{code === 'ID' ? '🇮🇩' : code === 'SG' ? '🇸🇬' : code === 'MY' ? '🇲🇾' : code === 'TH' ? '🇹🇭' : code === 'PH' ? '🇵🇭' : '🇻🇳'}</span>
                  <span className="text-sm text-slate-300">
                    {code === 'ID' ? 'Indonesia' : code === 'SG' ? 'Singapore' : code === 'MY' ? 'Malaysia' : code === 'TH' ? 'Thailand' : code === 'PH' ? 'Philippines' : 'Vietnam'}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-32 h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                      style={{ width: `${(count / ispStats.totalISPs) * 100}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium text-white w-6">{count}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-6 border border-indigo-500/20">
          <h3 className="font-semibold text-white mb-4">Top Submarine Cables</h3>
          <div className="space-y-3">
            {cableStats.slice(0, 8).map((cable: any) => (
              <div key={cable.name} className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Cable className="w-4 h-4 text-indigo-400" />
                  <span className="text-sm text-slate-300">{cable.name}</span>
                </div>
                <span className="text-sm font-medium text-white">{cable.count} ISPs</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ISP List */}
      <div className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl border border-indigo-500/20 overflow-hidden">
        <div className="px-6 py-4 border-b border-indigo-500/20 flex items-center justify-between">
          <h3 className="font-semibold text-white">ISP/ASN List</h3>
          <span className="text-sm text-slate-400">{filteredISPs.length} providers</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-slate-800/80 to-slate-900/80">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Provider</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">ASN</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Country</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-slate-300 uppercase tracking-wider">IPv4</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-slate-300 uppercase tracking-wider">BGP Peers</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-slate-300 uppercase tracking-wider">Reputation</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-slate-300 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {paginatedISPs.map((isp: ISP) => (
                <tr key={isp.id} className="hover:bg-indigo-500/5 transition-colors">
                  <td className="px-6 py-4">
                    <div>
                      <div className="font-medium text-white">{isp.name}</div>
                      <div className="text-sm text-slate-400">{isp.website}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="font-mono text-sm text-indigo-400">{isp.asn}</span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <span className="text-lg">{isp.countryCode === 'ID' ? '🇮🇩' : isp.countryCode === 'SG' ? '🇸🇬' : isp.countryCode === 'MY' ? '🇲🇾' : isp.countryCode === 'TH' ? '🇹🇭' : isp.countryCode === 'PH' ? '🇵🇭' : '🇻🇳'}</span>
                      <span className="text-sm text-slate-300">{isp.country}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${
                      isp.type === 'tier1' ? 'bg-purple-500/20 text-purple-300 border-purple-500/40' :
                      isp.type === 'tier2' ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40' :
                      isp.type === 'enterprise' ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' :
                      'bg-slate-500/20 text-slate-300 border-slate-500/40'
                    }`}>
                      {isp.type.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right text-sm text-slate-400">
                    {(isp.totalIPv4Addresses / 1000).toFixed(0)}K
                  </td>
                  <td className="px-6 py-4 text-center text-sm text-slate-400">
                    {isp.bgpPeers}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-2 py-1 rounded-full text-xs font-medium border ${
                      isp.reputation === 'excellent' ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' :
                      isp.reputation === 'good' ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40' :
                      isp.reputation === 'fair' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' :
                      'bg-rose-500/20 text-rose-300 border-rose-500/40'
                    }`}>
                      {isp.reputation}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button 
                      onClick={() => onSelectISP(isp)}
                      className="p-2 text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-lg transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredISPs.length > itemsPerPage && (
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={onPageChange}
            itemsPerPage={itemsPerPage}
            onItemsPerPageChange={onItemsPerPageChange}
            totalItems={filteredISPs.length}
          />
        )}
      </div>
    </div>
  );
}

function ISPDetailModal({ isp, onClose }: any) {
  return (
    <RightPanel isOpen={!!isp} onClose={onClose} title="">
      {/* Custom Header */}
      <div className="mb-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 rounded-xl flex items-center justify-center border border-indigo-500/30">
            <Network className="w-8 h-8 text-indigo-400" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">{isp.name}</h2>
            <div className="flex items-center gap-3 mt-1 flex-wrap">
              <span className="font-mono text-sm text-indigo-400">{isp.asn}</span>
              <span className="px-2 py-0.5 bg-slate-800/80 rounded text-xs text-slate-300 border border-slate-700/50">{isp.type.toUpperCase()}</span>
              <span className={`px-2 py-0.5 rounded text-xs font-medium border ${
                isp.reputation === 'excellent' ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' :
                isp.reputation === 'good' ? 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40' :
                isp.reputation === 'fair' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' :
                'bg-rose-500/20 text-rose-300 border-rose-500/40'
              }`}>
                {isp.reputation}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
          {/* Network Stats */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl p-4 border border-indigo-500/10">
              <div className="text-sm text-slate-400">IPv4 Addresses</div>
              <div className="text-xl font-bold text-white">{(isp.totalIPv4Addresses / 1000000).toFixed(2)}M</div>
            </div>
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl p-4 border border-indigo-500/10">
              <div className="text-sm text-slate-400">BGP Peers</div>
              <div className="text-xl font-bold text-white">{isp.bgpPeers}</div>
            </div>
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl p-4 border border-indigo-500/10">
              <div className="text-sm text-slate-400">Spam Score</div>
              <div className={`text-xl font-bold ${isp.spamScore > 20 ? 'text-rose-400' : isp.spamScore > 10 ? 'text-orange-400' : 'text-emerald-400'}`}>
                {isp.spamScore}/100
              </div>
            </div>
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl p-4 border border-indigo-500/10">
              <div className="text-sm text-slate-400">Malware Score</div>
              <div className={`text-xl font-bold ${isp.malwareScore > 15 ? 'text-rose-400' : isp.malwareScore > 8 ? 'text-orange-400' : 'text-emerald-400'}`}>
                {isp.malwareScore}/100
              </div>
            </div>
          </div>

          {/* IPv4 Prefixes */}
          <div>
            <h3 className="font-semibold text-white mb-3">IPv4 Prefixes</h3>
            <div className="flex flex-wrap gap-2">
              {isp.ipv4Prefixes.map((prefix: string, i: number) => (
                <span key={i} className="px-3 py-1.5 bg-slate-800/80 rounded-lg font-mono text-sm text-slate-300 border border-slate-700/50">
                  {prefix}
                </span>
              ))}
            </div>
          </div>

          {/* IPv6 Prefixes */}
          {isp.ipv6Prefixes.length > 0 && (
            <div>
              <h3 className="font-semibold text-white mb-3">IPv6 Prefixes</h3>
              <div className="flex flex-wrap gap-2">
                {isp.ipv6Prefixes.map((prefix: string, i: number) => (
                  <span key={i} className="px-3 py-1.5 bg-slate-800/80 rounded-lg font-mono text-sm text-slate-300 border border-slate-700/50">
                    {prefix}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* BGP Information */}
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-white mb-3">Upstream Providers</h3>
              <div className="space-y-2">
                {isp.upstreams.length > 0 ? isp.upstreams.map((upstream: string, i: number) => (
                  <div key={i} className="flex items-center gap-2 p-2 bg-gradient-to-r from-slate-800/50 to-slate-900/50 rounded-lg border border-indigo-500/10">
                    <Router className="w-4 h-4 text-slate-400" />
                    <span className="font-mono text-sm text-slate-300">{upstream}</span>
                  </div>
                )) : <p className="text-slate-500 text-sm">No upstreams (Tier 1)</p>}
              </div>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-3">Downstream Customers</h3>
              <div className="space-y-2">
                {isp.downstreams.length > 0 ? isp.downstreams.map((downstream: string, i: number) => (
                  <div key={i} className="flex items-center gap-2 p-2 bg-gradient-to-r from-slate-800/50 to-slate-900/50 rounded-lg border border-indigo-500/10">
                    <Wifi className="w-4 h-4 text-slate-400" />
                    <span className="font-mono text-sm text-slate-300">{downstream}</span>
                  </div>
                )) : <p className="text-slate-500 text-sm">No downstreams listed</p>}
              </div>
            </div>
          </div>

          {/* IXP Connections */}
          <div>
            <h3 className="font-semibold text-white mb-3">IXP Connections</h3>
            <div className="grid md:grid-cols-2 gap-4">
              {isp.ixps.map((ixp: any, i: number) => (
                <div key={i} className="p-4 bg-gradient-to-r from-slate-800/50 to-slate-900/50 rounded-lg border border-indigo-500/10">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-white">{ixp.name}</span>
                    <span className="text-xs text-slate-500">{ixp.location}</span>
                  </div>
                  <div className="flex items-center gap-4 text-sm text-slate-400">
                    <span>{ixp.portSpeed}</span>
                    <span>{ixp.ipv4Peers} IPv4 peers</span>
                    <span>{ixp.ipv6Peers} IPv6 peers</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Data Centers */}
          {isp.dataCenters.length > 0 && (
            <div>
              <h3 className="font-semibold text-white mb-3">Data Centers</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {isp.dataCenters.map((dc: any, i: number) => (
                  <div key={i} className="p-4 bg-gradient-to-r from-slate-800/50 to-slate-900/50 rounded-lg border border-indigo-500/10">
                    <div className="flex items-center gap-2 mb-2">
                      <Database className="w-4 h-4 text-slate-400" />
                      <span className="font-medium text-white">{dc.name}</span>
                    </div>
                    <div className="text-sm text-slate-400">
                      {dc.location} • Tier {dc.tier}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Submarine Cables */}
          {isp.submarineCables.length > 0 && (
            <div>
              <h3 className="font-semibold text-white mb-3">Submarine Cables</h3>
              <div className="flex flex-wrap gap-2">
                {isp.submarineCables.map((cable: string, i: number) => (
                  <span key={i} className="px-3 py-1.5 bg-indigo-500/20 rounded-lg text-sm text-indigo-300 flex items-center gap-2 border border-indigo-500/30">
                    <Cable className="w-4 h-4" />
                    {cable}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Footer */}
          <div className="flex items-center justify-between pt-4 border-t border-indigo-500/20">
            <div className="text-sm text-slate-400">
              Last updated: {new Date(isp.lastUpdated).toLocaleString()}
            </div>
            <a 
              href={`https://${isp.website}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-indigo-400 hover:text-indigo-300"
            >
              <span className="text-sm">Visit Website</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
    </RightPanel>
  );
}

// Incident Response View Component
function IncidentResponseView({ incidents, stats, onSelectIncident, filterStatus, setFilterStatus, filterSeverity, setFilterSeverity, searchQuery, setSearchQuery, page, itemsPerPage, onPageChange, onItemsPerPageChange }: any) {
  const filteredIncidents = incidents.filter((inc: Incident) => {
    const matchesStatus = filterStatus === 'all' || inc.status === filterStatus;
    const matchesSeverity = filterSeverity === 'all' || inc.severity === filterSeverity;
    const matchesSearch = !searchQuery || 
      inc.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inc.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inc.affectedCompany.toLowerCase().includes(searchQuery.toLowerCase()) ||
      inc.id.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesStatus && matchesSeverity && matchesSearch;
  });

  const totalPages = Math.ceil(filteredIncidents.length / itemsPerPage);
  const paginatedIncidents = filteredIncidents.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  const statusIcons: Record<string, any> = {
    new: AlertCircle,
    investigating: Search,
    contained: ShieldCheck,
    resolved: CheckCircle2,
    closed: Lock
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Incident Response</h1>
          <p className="text-slate-400">Security incident management and response tracking</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 bg-slate-800/80 border border-slate-600/50 rounded-lg text-sm text-slate-200"
          >
            <option value="all">All Status</option>
            <option value="new">New</option>
            <option value="investigating">Investigating</option>
            <option value="contained">Contained</option>
            <option value="resolved">Resolved</option>
            <option value="closed">Closed</option>
          </select>
          <select
            value={filterSeverity}
            onChange={(e) => setFilterSeverity(e.target.value)}
            className="px-3 py-2 bg-slate-800/80 border border-slate-600/50 rounded-lg text-sm text-slate-200"
          >
            <option value="all">All Severities</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
        </div>
      </div>
      
      {/* Search */}
      <TableControls 
        searchValue={searchQuery} 
        onSearchChange={setSearchQuery}
        searchPlaceholder="Search incidents by title, description, company, or ID..."
      />

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-4 border border-indigo-500/20"
        >
          <div className="text-2xl font-bold text-white">{stats.total}</div>
          <div className="text-sm text-slate-400">Total Incidents</div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-4 border border-indigo-500/20"
        >
          <div className="text-2xl font-bold text-rose-400">{stats.openIncidents}</div>
          <div className="text-sm text-slate-400">Open Incidents</div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-4 border border-indigo-500/20"
        >
          <div className="text-2xl font-bold text-orange-400">{stats.bySeverity.critical}</div>
          <div className="text-sm text-slate-400">Critical</div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-4 border border-indigo-500/20"
        >
          <div className="text-2xl font-bold text-white">${(stats.totalFinancialImpact / 1000000).toFixed(1)}M</div>
          <div className="text-sm text-slate-400">Total Impact</div>
        </motion.div>
      </div>

      {/* Incidents by Status */}
      <div className="grid md:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-6 border border-indigo-500/20"
        >
          <h3 className="font-semibold text-white mb-4">Incidents by Status</h3>
          <div className="space-y-3">
            {Object.entries(stats.byStatus).map(([status, count]: [string, any]) => {
              const Icon = statusIcons[status] || AlertCircle;
              return (
                <div key={status} className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Icon className="w-4 h-4 text-slate-400" />
                    <span className="text-sm text-slate-300 capitalize">{status.replace('_', ' ')}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-32 h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full"
                        style={{ width: `${(count / stats.total) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium text-white w-6">{count}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-6 border border-indigo-500/20"
        >
          <h3 className="font-semibold text-white mb-4">Incidents by Type</h3>
          <div className="space-y-3">
            {Object.entries(stats.byType).filter(([_, count]: [string, any]) => count > 0).map(([type, count]: [string, any]) => (
              <div key={type} className="flex items-center justify-between">
                <span className={`px-2 py-1 rounded text-xs font-medium border ${
                  type === 'data_breach' ? 'bg-purple-500/20 text-purple-300 border-purple-500/40' :
                  type === 'ransomware' ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' :
                  type === 'ddos' ? 'bg-orange-500/20 text-orange-300 border-orange-500/40' :
                  type === 'phishing' ? 'bg-blue-500/20 text-blue-300 border-blue-500/40' :
                  type === 'insider_threat' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' :
                  type === 'supply_chain' ? 'bg-pink-500/20 text-pink-300 border-pink-500/40' :
                  type === 'malware' ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' :
                  'bg-indigo-500/20 text-indigo-300 border-indigo-500/40'
                }`}>
                  {type.replace('_', ' ').toUpperCase()}
                </span>
                <span className="text-sm font-medium text-white">{count}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Incidents Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl border border-indigo-500/20 overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-indigo-500/20 flex items-center justify-between">
          <h3 className="font-semibold text-white">Security Incidents</h3>
          <span className="text-sm text-slate-400">{filteredIncidents.length} incidents</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-slate-800/80 to-slate-900/80">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">ID</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Title</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Severity</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Company</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Discovered</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-slate-300 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {paginatedIncidents.map((incident: Incident) => {
                const StatusIcon = statusIcons[incident.status] || AlertCircle;
                return (
                  <tr key={incident.id} className="hover:bg-indigo-500/5 transition-colors">
                    <td className="px-6 py-4 font-mono text-sm text-slate-400">{incident.id}</td>
                    <td className="px-6 py-4">
                      <div className="font-medium text-white">{incident.title}</div>
                      <div className="text-sm text-slate-400 truncate max-w-xs">{incident.description.slice(0, 60)}...</div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2 py-1 rounded text-xs font-medium border ${
                        incident.type === 'data_breach' ? 'bg-purple-500/20 text-purple-300 border-purple-500/40' :
                        incident.type === 'ransomware' ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' :
                        incident.type === 'ddos' ? 'bg-orange-500/20 text-orange-300 border-orange-500/40' :
                        incident.type === 'phishing' ? 'bg-blue-500/20 text-blue-300 border-blue-500/40' :
                        incident.type === 'insider_threat' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' :
                        incident.type === 'supply_chain' ? 'bg-pink-500/20 text-pink-300 border-pink-500/40' :
                        incident.type === 'malware' ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' :
                        'bg-indigo-500/20 text-indigo-300 border-indigo-500/40'
                      }`}>
                        {incident.type.replace('_', ' ').toUpperCase()}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getSeverityBadge(incident.severity)}`}>
                        {incident.severity}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <StatusIcon className="w-4 h-4 text-slate-400" />
                        <span className="text-sm text-slate-300 capitalize">{incident.status.replace('_', ' ')}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-400">{incident.affectedCompany}</td>
                    <td className="px-6 py-4 text-sm text-slate-400">
                      {new Date(incident.dateDiscovered).toLocaleDateString()}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <button 
                        onClick={() => onSelectIncident(incident)}
                        className="p-2 text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-lg transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filteredIncidents.length > itemsPerPage && (
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={onPageChange}
            itemsPerPage={itemsPerPage}
            onItemsPerPageChange={onItemsPerPageChange}
            totalItems={filteredIncidents.length}
          />
        )}
      </motion.div>
    </div>
  );
}

// OSINT Sources View Component
function OSINTSourcesView({ sources, feeds, stats, feedStats, onSelectSource, filterType, setFilterType, searchQuery, setSearchQuery, page, itemsPerPage, onPageChange, onItemsPerPageChange }: any) {
  const filteredSources = sources.filter((source: OSINTSource) => {
    const matchesType = filterType === 'all' || source.type === filterType;
    const matchesSearch = !searchQuery ||
      source.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      source.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      source.categories.some((c: string) => c.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesType && matchesSearch;
  });

  const totalPages = Math.ceil(filteredSources.length / itemsPerPage);
  const paginatedSources = filteredSources.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  const typeIcons: Record<string, any> = {
    dark_web: Lock,
    social_media: MessageSquare,
    threat_intel: Shield,
    news: Rss,
    technical: Cpu,
    government: Building2,
    academic: BookOpen,
    financial: TrendingUp
  };

  const typeIconBg: Record<string, string> = {
    dark_web: 'bg-purple-500/20',
    social_media: 'bg-blue-500/20',
    threat_intel: 'bg-emerald-500/20',
    news: 'bg-orange-500/20',
    technical: 'bg-cyan-500/20',
    government: 'bg-rose-500/20',
    academic: 'bg-indigo-500/20',
    financial: 'bg-amber-500/20'
  };

  const typeIconColor: Record<string, string> = {
    dark_web: 'text-purple-400',
    social_media: 'text-blue-400',
    threat_intel: 'text-emerald-400',
    news: 'text-orange-400',
    technical: 'text-cyan-400',
    government: 'text-rose-400',
    academic: 'text-indigo-400',
    financial: 'text-amber-400'
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">OSINT Sources</h1>
          <p className="text-slate-400">Open source intelligence feeds and sources</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="px-3 py-2 bg-slate-800/80 border border-slate-600/50 rounded-lg text-sm text-slate-200"
          >
            <option value="all">All Types</option>
            <option value="dark_web">Dark Web</option>
            <option value="social_media">Social Media</option>
            <option value="threat_intel">Threat Intel</option>
            <option value="news">News</option>
            <option value="technical">Technical</option>
            <option value="government">Government</option>
            <option value="financial">Financial</option>
          </select>
        </div>
      </div>
      
      {/* Search */}
      <TableControls 
        searchValue={searchQuery} 
        onSearchChange={setSearchQuery}
        searchPlaceholder="Search sources by name, description, or category..."
      />

      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-4 border border-indigo-500/20"
        >
          <div className="text-2xl font-bold text-white">{stats.total}</div>
          <div className="text-sm text-slate-400">Total Sources</div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-4 border border-indigo-500/20"
        >
          <div className="text-2xl font-bold text-emerald-400">{stats.active}</div>
          <div className="text-sm text-slate-400">Active Sources</div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-4 border border-indigo-500/20"
        >
          <div className="text-2xl font-bold text-white">{(stats.totalIndicators / 1000000).toFixed(1)}M</div>
          <div className="text-sm text-slate-400">Total Indicators</div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-4 border border-indigo-500/20"
        >
          <div className="text-2xl font-bold text-indigo-400">{stats.avgReliability}%</div>
          <div className="text-sm text-slate-400">Avg Reliability</div>
        </motion.div>
      </div>

      {/* Sources by Type */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-6 border border-indigo-500/20"
      >
        <h3 className="font-semibold text-white mb-4">Sources by Type</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {Object.entries(stats.byType).filter(([_, count]: [string, any]) => count > 0).map(([type, count]: [string, any]) => {
            const Icon = typeIcons[type] || Globe;
            return (
              <div key={type} className="flex items-center gap-3 p-3 bg-gradient-to-r from-slate-800/50 to-slate-900/50 rounded-lg border border-indigo-500/10">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${typeIconBg[type]}`}>
                  <Icon className={`w-5 h-5 ${typeIconColor[type]}`} />
                </div>
                <div>
                  <div className="text-lg font-bold text-white">{count}</div>
                  <div className="text-xs text-slate-400 capitalize">{type.replace('_', ' ')}</div>
                </div>
              </div>
            );
          })}
        </div>
      </motion.div>

      {/* Active Feeds */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl border border-indigo-500/20 overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-indigo-500/20 flex items-center justify-between">
          <h3 className="font-semibold text-white">Active Feeds</h3>
          <span className="text-sm text-slate-400">{feedStats.active} of {feedStats.total} feeds active</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-slate-800/80 to-slate-900/80">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Feed Name</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Type</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-slate-300 uppercase tracking-wider">Indicators</th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-slate-300 uppercase tracking-wider">24h New</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Last Fetch</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {feeds.slice(0, 10).map((feed: any) => (
                <tr key={feed.id} className="hover:bg-indigo-500/5 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-white">{feed.name}</div>
                    <div className="text-sm text-slate-400">{feed.description}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-slate-800/80 rounded text-xs text-slate-400 capitalize border border-slate-700/50">
                      {feed.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium border ${
                      feed.status === 'active' ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${feed.status === 'active' ? 'bg-emerald-500' : 'bg-amber-500'}`} />
                      {feed.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right text-sm text-slate-400">
                    {feed.indicatorsCount.toLocaleString()}
                  </td>
                  <td className="px-6 py-4 text-right">
                    <span className="text-sm font-medium text-emerald-400">+{feed.newIndicators24h}</span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-400">
                    {new Date(feed.lastFetch).toLocaleTimeString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>

      {/* Sources Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="grid lg:grid-cols-2 gap-6"
      >
        {paginatedSources.map((source: OSINTSource) => {
          const Icon = typeIcons[source.type] || Globe;
          return (
            <motion.div
              key={source.id}
              whileHover={{ y: -4 }}
              onClick={() => onSelectSource(source)}
              className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-6 border border-indigo-500/20 cursor-pointer hover:border-indigo-500/40 hover:shadow-xl hover:shadow-indigo-500/10 transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${typeIconBg[source.type]}`}>
                    <Icon className={`w-6 h-6 ${typeIconColor[source.type]}`} />
                  </div>
                  <div>
                    <h3 className="font-semibold text-white">{source.name}</h3>
                    <p className="text-sm text-slate-400 capitalize">{source.type.replace('_', ' ')}</p>
                  </div>
                </div>
                <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium border ${
                  source.status === 'active' ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' : 
                  source.status === 'error' ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' : 'bg-amber-500/20 text-amber-300 border-amber-500/40'
                }`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${
                    source.status === 'active' ? 'bg-emerald-500' : 
                    source.status === 'error' ? 'bg-rose-500' : 'bg-amber-500'
                  }`} />
                  {source.status}
                </span>
              </div>

              <p className="text-sm text-slate-400 mb-4 line-clamp-2">{source.description}</p>

              <div className="grid grid-cols-3 gap-4 mb-4">
                <div className="text-center">
                  <div className="text-xl font-bold text-white">{(source.totalIndicators / 1000).toFixed(0)}K</div>
                  <div className="text-xs text-slate-400">Indicators</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-emerald-400">+{source.indicatorsLast24h}</div>
                  <div className="text-xs text-slate-400">24h New</div>
                </div>
                <div className="text-center">
                  <div className="text-xl font-bold text-indigo-400">{source.reliability}%</div>
                  <div className="text-xs text-slate-400">Reliability</div>
                </div>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-indigo-500/20">
                <div className="flex items-center gap-2 text-sm text-slate-400">
                  <Clock className="w-4 h-4" />
                  {source.updateFrequency}
                </div>
                <div className="flex items-center gap-2">
                  {source.aseanCountries.slice(0, 3).map((code: string) => (
                    <span key={code} className="text-lg">
                      {code === 'ID' ? '🇮🇩' : code === 'SG' ? '🇸🇬' : code === 'MY' ? '🇲🇾' : code === 'TH' ? '🇹🇭' : code === 'PH' ? '🇵🇭' : code === 'VN' ? '🇻🇳' : code === 'BN' ? '🇧🇳' : code === 'KH' ? '🇰🇭' : code === 'LA' ? '🇱🇦' : '🇲🇲'}
                    </span>
                  ))}
                  {source.aseanCountries.length > 3 && (
                    <span className="text-xs text-slate-400">+{source.aseanCountries.length - 3}</span>
                  )}
                </div>
              </div>
            </motion.div>
          );
        })}
      </motion.div>
      
      {filteredSources.length > itemsPerPage && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={onPageChange}
          itemsPerPage={itemsPerPage}
          onItemsPerPageChange={onItemsPerPageChange}
          totalItems={filteredSources.length}
        />
      )}
    </div>
  );
}

// Monitoring View Component
function MonitoringView({ alerts, sensors, rules, alertStats, sensorStats, ruleStats, alertTrendData, onSelectAlert, onSelectSensor, filterSeverity, setFilterSeverity, filterStatus, setFilterStatus, searchQuery, setSearchQuery, page, itemsPerPage, onPageChange, onItemsPerPageChange }: any) {
  const filteredAlerts = alerts.filter((alert: Alert) => {
    const matchesSeverity = filterSeverity === 'all' || alert.severity === filterSeverity;
    const matchesStatus = filterStatus === 'all' || alert.status === filterStatus;
    const matchesSearch = !searchQuery ||
      alert.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      alert.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      alert.targetCompany.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSeverity && matchesStatus && matchesSearch;
  });

  const totalPages = Math.ceil(filteredAlerts.length / itemsPerPage);
  const paginatedAlerts = filteredAlerts.slice((page - 1) * itemsPerPage, page * itemsPerPage);

  const sensorTypeIcons: Record<string, any> = {
    network: Network,
    endpoint: Monitor,
    cloud: Cloud,
    web: Globe,
    email: Mail,
    identity: User
  };

  const alertCategoryColors: Record<string, string> = {
    malware: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
    intrusion: 'bg-orange-500/20 text-orange-300 border-orange-500/40',
    data_exfiltration: 'bg-purple-500/20 text-purple-300 border-purple-500/40',
    phishing: 'bg-blue-500/20 text-blue-300 border-blue-500/40',
    anomaly: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    policy_violation: 'bg-pink-500/20 text-pink-300 border-pink-500/40',
    reconnaissance: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40',
    ddos: 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40'
  };

  const statusColors: Record<string, string> = {
    new: 'bg-rose-500/20 text-rose-300 border-rose-500/40',
    acknowledged: 'bg-amber-500/20 text-amber-300 border-amber-500/40',
    investigating: 'bg-blue-500/20 text-blue-300 border-blue-500/40',
    resolved: 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40',
    false_positive: 'bg-slate-500/20 text-slate-300 border-slate-500/40'
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">Monitoring</h1>
          <p className="text-slate-400">Real-time security monitoring and detection</p>
        </div>
        <div className="flex items-center gap-3">
          <select
            value={filterSeverity}
            onChange={(e) => setFilterSeverity(e.target.value)}
            className="px-3 py-2 bg-slate-800/80 border border-slate-600/50 rounded-lg text-sm text-slate-200"
          >
            <option value="all">All Severities</option>
            <option value="critical">Critical</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="px-3 py-2 bg-slate-800/80 border border-slate-600/50 rounded-lg text-sm text-slate-200"
          >
            <option value="all">All Status</option>
            <option value="new">New</option>
            <option value="acknowledged">Acknowledged</option>
            <option value="investigating">Investigating</option>
            <option value="resolved">Resolved</option>
          </select>
        </div>
      </div>
      
      {/* Search */}
      <TableControls 
        searchValue={searchQuery} 
        onSearchChange={setSearchQuery}
        searchPlaceholder="Search alerts by title, description, or company..."
      />

      {/* Alert Stats */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-4 border border-indigo-500/20"
        >
          <div className="text-2xl font-bold text-white">{alertStats.total}</div>
          <div className="text-sm text-slate-400">Total Alerts</div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-4 border border-indigo-500/20"
        >
          <div className="text-2xl font-bold text-rose-400">{alertStats.open}</div>
          <div className="text-sm text-slate-400">Open Alerts</div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-4 border border-indigo-500/20"
        >
          <div className="text-2xl font-bold text-orange-400">{alertStats.bySeverity.critical}</div>
          <div className="text-sm text-slate-400">Critical</div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-4 border border-indigo-500/20"
        >
          <div className="text-2xl font-bold text-indigo-400">{sensorStats.online}</div>
          <div className="text-sm text-slate-400">Sensors Online</div>
        </motion.div>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-4 border border-indigo-500/20"
        >
          <div className="text-2xl font-bold text-emerald-400">{ruleStats.active}</div>
          <div className="text-sm text-slate-400">Active Rules</div>
        </motion.div>
      </div>

      {/* Alert Trend Chart */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-6 border border-indigo-500/20"
      >
        <h3 className="font-semibold text-white mb-4">Alert Trends (24h)</h3>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={alertTrendData}>
              <defs>
                <linearGradient id="colorCritical" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f87171" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#f87171" stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="colorHigh" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#fb923c" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#fb923c" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#334155" />
              <XAxis dataKey="hour" stroke="#64748b" />
              <YAxis stroke="#64748b" />
              <Tooltip 
                contentStyle={{ 
                  backgroundColor: '#0f172a',
                  border: '1px solid rgba(99, 102, 241, 0.3)',
                  borderRadius: 8,
                  color: '#fff'
                }}
              />
              <Legend />
              <Area type="monotone" dataKey="critical" name="Critical" stroke="#f87171" fill="url(#colorCritical)" strokeWidth={2} />
              <Area type="monotone" dataKey="high" name="High" stroke="#fb923c" fill="url(#colorHigh)" strokeWidth={2} />
              <Area type="monotone" dataKey="medium" name="Medium" stroke="#fbbf24" fill="transparent" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Sensors Status */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-6 border border-indigo-500/20"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-white">Sensor Status</h3>
          <span className="text-sm text-slate-400">{sensorStats.online}/{sensorStats.total} online</span>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {sensors.map((sensor: Sensor) => {
            const Icon = sensorTypeIcons[sensor.type] || Radio;
            return (
              <motion.div
                key={sensor.id}
                whileHover={{ y: -2 }}
                onClick={() => onSelectSensor(sensor)}
                className="p-4 bg-gradient-to-r from-slate-800/50 to-slate-900/50 rounded-lg cursor-pointer hover:bg-slate-800 transition-colors border border-indigo-500/10"
              >
                <div className="flex items-center justify-between mb-2">
                  <Icon className="w-5 h-5 text-slate-400" />
                  <span className={`w-2 h-2 rounded-full ${
                    sensor.status === 'online' ? 'bg-emerald-500' :
                    sensor.status === 'degraded' ? 'bg-amber-500' :
                    sensor.status === 'maintenance' ? 'bg-blue-500' : 'bg-rose-500'
                  }`} />
                </div>
                <div className="font-medium text-sm text-white truncate">{sensor.name}</div>
                <div className="text-xs text-slate-400 capitalize">{sensor.type}</div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-xs text-slate-400">{sensor.uptime}% uptime</span>
                  <span className="text-xs font-medium text-rose-400">{sensor.alertsLast24h}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Active Alerts Table */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.7 }}
        className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl border border-indigo-500/20 overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-indigo-500/20 flex items-center justify-between">
          <h3 className="font-semibold text-white">Active Alerts</h3>
          <span className="text-sm text-slate-400">{filteredAlerts.length} alerts</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-slate-800/80 to-slate-900/80">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Alert</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Category</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Severity</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Sensor</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Target</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Time</th>
                <th className="px-6 py-3 text-center text-xs font-semibold text-slate-300 uppercase tracking-wider">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {paginatedAlerts.map((alert: Alert) => (
                <tr key={alert.id} className="hover:bg-indigo-500/5 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-white">{alert.title}</div>
                    <div className="text-sm text-slate-400 truncate max-w-xs">{alert.description.slice(0, 50)}...</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium border ${alertCategoryColors[alert.category]}`}>
                      {alert.category.replace('_', ' ').toUpperCase()}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getSeverityBadge(alert.severity)}`}>
                      {alert.severity}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium capitalize border ${statusColors[alert.status]}`}>
                      {alert.status.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-400">{alert.sensorName}</td>
                  <td className="px-6 py-4 text-sm text-slate-400">{alert.targetCompany}</td>
                  <td className="px-6 py-4 text-sm text-slate-400">
                    {new Date(alert.createdAt).toLocaleTimeString()}
                  </td>
                  <td className="px-6 py-4 text-center">
                    <button 
                      onClick={() => onSelectAlert(alert)}
                      className="p-2 text-slate-400 hover:text-indigo-400 hover:bg-indigo-500/10 rounded-lg transition-colors"
                    >
                      <Eye className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {filteredAlerts.length > itemsPerPage && (
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={onPageChange}
            itemsPerPage={itemsPerPage}
            onItemsPerPageChange={onItemsPerPageChange}
            totalItems={filteredAlerts.length}
          />
        )}
      </motion.div>

      {/* Detection Rules */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl border border-indigo-500/20 overflow-hidden"
      >
        <div className="px-6 py-4 border-b border-indigo-500/20 flex items-center justify-between">
          <h3 className="font-semibold text-white">Detection Rules</h3>
          <span className="text-sm text-slate-400">{ruleStats.active} active of {ruleStats.total} rules</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-slate-800/80 to-slate-900/80">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Rule Name</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Category</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Severity</th>
                <th className="px-6 py-3 text-left text-xs font-semibold text-slate-300 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-slate-300 uppercase tracking-wider">24h Hits</th>
                <th className="px-6 py-3 text-right text-xs font-semibold text-slate-300 uppercase tracking-wider">Total Hits</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {rules.slice(0, 8).map((rule: any) => (
                <tr key={rule.id} className="hover:bg-indigo-500/5 transition-colors">
                  <td className="px-6 py-4">
                    <div className="font-medium text-white">{rule.name}</div>
                    <div className="text-sm text-slate-400">{rule.description}</div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-slate-800/80 rounded text-xs text-slate-400 capitalize border border-slate-700/50">
                      {rule.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${getSeverityBadge(rule.severity)}`}>
                      {rule.severity}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium border ${
                      rule.status === 'active' ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' :
                      rule.status === 'testing' ? 'bg-amber-500/20 text-amber-300 border-amber-500/40' :
                      'bg-slate-500/20 text-slate-300 border-slate-500/40'
                    }`}>
                      <span className={`w-1.5 h-1.5 rounded-full ${
                        rule.status === 'active' ? 'bg-emerald-500' :
                        rule.status === 'testing' ? 'bg-amber-500' : 'bg-slate-500'
                      }`} />
                      {rule.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right text-sm font-medium text-white">
                    {rule.hits24h}
                  </td>
                  <td className="px-6 py-4 text-right text-sm text-slate-400">
                    {rule.totalHits.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}

// Cloud icon component for monitoring
function Cloud({ className }: { className?: string }) {
  return (
    <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" />
    </svg>
  );
}

// Incident Detail Modal
function IncidentDetailModal({ incident, onClose }: any) {
  return (
    <RightPanel isOpen={!!incident} onClose={onClose} title="">
      {/* Custom Header */}
      <div className="mb-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-rose-500/20 to-red-500/20 rounded-xl flex items-center justify-center border border-rose-500/30">
            <AlertTriangle className="w-8 h-8 text-rose-400" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">{incident.title}</h2>
            <div className="flex items-center gap-3 mt-1 flex-wrap">
              <span className="font-mono text-sm text-slate-400">{incident.id}</span>
              <span className={`px-2 py-0.5 rounded text-xs font-medium ${getSeverityBadge(incident.severity)}`}>
                {incident.severity.toUpperCase()}
              </span>
              <span className="px-2 py-0.5 bg-slate-800/80 rounded text-xs text-slate-300 capitalize border border-slate-700/50">
                {incident.status.replace('_', ' ')}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
          {/* Description */}
          <div>
            <h3 className="font-semibold text-white mb-2">Description</h3>
            <p className="text-slate-300">{incident.description}</p>
          </div>

          {/* Key Details */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl p-4 border border-indigo-500/10">
              <div className="text-sm text-slate-400">Affected Company</div>
              <div className="font-medium text-white">{incident.affectedCompany}</div>
            </div>
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl p-4 border border-indigo-500/10">
              <div className="text-sm text-slate-400">Country</div>
              <div className="font-medium text-white">{incident.country}</div>
            </div>
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl p-4 border border-indigo-500/10">
              <div className="text-sm text-slate-400">Date Discovered</div>
              <div className="font-medium text-white">
                {new Date(incident.dateDiscovered).toLocaleDateString()}
              </div>
            </div>
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl p-4 border border-indigo-500/10">
              <div className="text-sm text-slate-400">Attack Vector</div>
              <div className="font-medium text-white">{incident.attackVector}</div>
            </div>
          </div>

          {/* Impact Metrics */}
          {(incident.affectedUsers || incident.affectedRecords || incident.financialImpact || incident.downtime) && (
            <div>
              <h3 className="font-semibold text-white mb-3">Impact Metrics</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {incident.affectedUsers && (
                  <div className="bg-gradient-to-br from-rose-500/20 to-red-500/20 rounded-xl p-4 border border-rose-500/30">
                    <div className="text-sm text-rose-400">Affected Users</div>
                    <div className="text-2xl font-bold text-rose-300">{incident.affectedUsers.toLocaleString()}</div>
                  </div>
                )}
                {incident.affectedRecords && (
                  <div className="bg-gradient-to-br from-orange-500/20 to-amber-500/20 rounded-xl p-4 border border-orange-500/30">
                    <div className="text-sm text-orange-400">Affected Records</div>
                    <div className="text-2xl font-bold text-orange-300">{incident.affectedRecords.toLocaleString()}</div>
                  </div>
                )}
                {incident.financialImpact && (
                  <div className="bg-gradient-to-br from-amber-500/20 to-yellow-500/20 rounded-xl p-4 border border-amber-500/30">
                    <div className="text-sm text-amber-400">Financial Impact</div>
                    <div className="text-2xl font-bold text-amber-300">${(incident.financialImpact / 1000000).toFixed(1)}M</div>
                  </div>
                )}
                {incident.downtime && (
                  <div className="bg-gradient-to-br from-blue-500/20 to-indigo-500/20 rounded-xl p-4 border border-blue-500/30">
                    <div className="text-sm text-blue-400">Downtime</div>
                    <div className="text-2xl font-bold text-blue-300">{incident.downtime}h</div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* IOCs */}
          {incident.iocs && incident.iocs.length > 0 && (
            <div>
              <h3 className="font-semibold text-white mb-3">Indicators of Compromise</h3>
              <div className="flex flex-wrap gap-2">
                {incident.iocs.map((ioc: string, i: number) => (
                  <span key={i} className="px-3 py-1.5 bg-slate-800/80 rounded-lg font-mono text-sm text-slate-300 border border-slate-700/50">
                    {ioc}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* MITRE Tactics */}
          {incident.mitreTactics && incident.mitreTactics.length > 0 && (
            <div>
              <h3 className="font-semibold text-white mb-3">MITRE ATT&CK Tactics</h3>
              <div className="flex flex-wrap gap-2">
                {incident.mitreTactics.map((tactic: string, i: number) => (
                  <span key={i} className="px-3 py-1.5 bg-indigo-500/20 rounded-lg text-sm text-indigo-300 border border-indigo-500/30">
                    {tactic}
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Containment Actions */}
          {incident.containmentActions && incident.containmentActions.length > 0 && (
            <div>
              <h3 className="font-semibold text-white mb-3">Containment Actions</h3>
              <div className="space-y-2">
                {incident.containmentActions.map((action: string, i: number) => (
                  <div key={i} className="flex items-center gap-3 p-3 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
                    <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                    <span className="text-slate-300">{action}</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Response Team */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl p-4 border border-indigo-500/10">
              <div className="text-sm text-slate-400">Assigned Team</div>
              <div className="font-medium text-white">{incident.assignedTeam}</div>
            </div>
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl p-4 border border-indigo-500/10">
              <div className="text-sm text-slate-400">Response Lead</div>
              <div className="font-medium text-white">{incident.responseLead}</div>
            </div>
          </div>
        </div>
    </RightPanel>
  );
}

// Alert Detail Modal
function AlertDetailModal({ alert, onClose }: any) {
  return (
    <RightPanel isOpen={!!alert} onClose={onClose} title="">
      {/* Custom Header */}
      <div className="mb-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-rose-500/20 to-red-500/20 rounded-xl flex items-center justify-center border border-rose-500/30">
            <AlertOctagon className="w-8 h-8 text-rose-400" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">{alert.title}</h2>
            <div className="flex items-center gap-3 mt-1 flex-wrap">
              <span className="font-mono text-sm text-slate-400">{alert.id}</span>
              <span className={`px-2 py-0.5 rounded text-xs font-medium ${getSeverityBadge(alert.severity)}`}>
                {alert.severity.toUpperCase()}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
          {/* Description */}
          <div>
            <h3 className="font-semibold text-white mb-2">Description</h3>
            <p className="text-slate-300">{alert.description}</p>
          </div>

          {/* Details Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl p-4 border border-indigo-500/10">
              <div className="text-sm text-slate-400">Category</div>
              <div className="font-medium text-white capitalize">{alert.category.replace('_', ' ')}</div>
            </div>
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl p-4 border border-indigo-500/10">
              <div className="text-sm text-slate-400">Status</div>
              <div className="font-medium text-white capitalize">{alert.status.replace('_', ' ')}</div>
            </div>
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl p-4 border border-indigo-500/10">
              <div className="text-sm text-slate-400">Sensor</div>
              <div className="font-medium text-white">{alert.sensorName}</div>
            </div>
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl p-4 border border-indigo-500/10">
              <div className="text-sm text-slate-400">Target Company</div>
              <div className="font-medium text-white">{alert.targetCompany}</div>
            </div>
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl p-4 border border-indigo-500/10">
              <div className="text-sm text-slate-400">Created</div>
              <div className="font-medium text-white">
                {new Date(alert.createdAt).toLocaleString()}
              </div>
            </div>
            {alert.assignedTo && (
              <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl p-4 border border-indigo-500/10">
                <div className="text-sm text-slate-400">Assigned To</div>
                <div className="font-medium text-white">{alert.assignedTo}</div>
              </div>
            )}
          </div>

          {/* MITRE ATT&CK */}
          {(alert.mitreTactics?.length > 0 || alert.mitreTechniques?.length > 0) && (
            <div>
              <h3 className="font-semibold text-white mb-3">MITRE ATT&CK</h3>
              <div className="space-y-3">
                {alert.mitreTactics?.length > 0 && (
                  <div>
                    <div className="text-sm text-slate-400 mb-2">Tactics</div>
                    <div className="flex flex-wrap gap-2">
                      {alert.mitreTactics.map((tactic: string, i: number) => (
                        <span key={i} className="px-3 py-1.5 bg-indigo-500/20 rounded-lg text-sm text-indigo-300 border border-indigo-500/30">
                          {tactic}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                {alert.mitreTechniques?.length > 0 && (
                  <div>
                    <div className="text-sm text-slate-400 mb-2">Techniques</div>
                    <div className="flex flex-wrap gap-2">
                      {alert.mitreTechniques.map((technique: string, i: number) => (
                        <span key={i} className="px-3 py-1.5 bg-purple-500/20 rounded-lg text-sm text-purple-300 font-mono border border-purple-500/30">
                          {technique}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Raw Data */}
          {alert.rawData && Object.keys(alert.rawData).length > 0 && (
            <div>
              <h3 className="font-semibold text-white mb-3">Raw Data</h3>
              <div className="bg-slate-950 rounded-xl p-4 overflow-x-auto border border-indigo-500/20">
                <pre className="text-sm text-emerald-400 font-mono">
                  {JSON.stringify(alert.rawData, null, 2)}
                </pre>
              </div>
            </div>
          )}
        </div>
    </RightPanel>
  );
}

// Sensor Detail Modal
function SensorDetailModal({ sensor, onClose }: any) {
  const sensorTypeIcons: Record<string, any> = {
    network: Network,
    endpoint: Monitor,
    cloud: Cloud,
    web: Globe,
    email: Mail,
    identity: User
  };
  const Icon = sensorTypeIcons[sensor.type] || Radio;

  return (
    <RightPanel isOpen={!!sensor} onClose={onClose} title="">
      {/* Custom Header */}
      <div className="mb-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-xl flex items-center justify-center">
              <Icon className="w-6 h-6 text-blue-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-slate-900 dark:text-white">{sensor.name}</h2>
              <div className="flex items-center gap-3 mt-1">
                <span className="font-mono text-sm text-slate-500">{sensor.id}</span>
                <span className={`px-2 py-0.5 rounded text-xs font-medium capitalize ${
                  sensor.status === 'online' ? 'bg-green-100 text-green-700' :
                  sensor.status === 'degraded' ? 'bg-yellow-100 text-yellow-700' :
                  sensor.status === 'maintenance' ? 'bg-blue-100 text-blue-700' : 'bg-red-100 text-red-700'
                }`}>
                  {sensor.status}
                </span>
              </div>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4">
              <div className="text-sm text-slate-500">Type</div>
              <div className="font-medium text-slate-900 dark:text-white capitalize">{sensor.type}</div>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4">
              <div className="text-sm text-slate-500">Location</div>
              <div className="font-medium text-slate-900 dark:text-white">{sensor.location}</div>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4">
              <div className="text-sm text-slate-500">Uptime</div>
              <div className="font-medium text-slate-900 dark:text-white">{sensor.uptime}%</div>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4">
              <div className="text-sm text-slate-500">Alerts (24h)</div>
              <div className="font-medium text-red-600">{sensor.alertsLast24h}</div>
            </div>
          </div>

          {/* Network Details */}
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white mb-3">Network Details</h3>
            <div className="grid grid-cols-2 gap-4">
              {sensor.ipAddress && (
                <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4">
                  <div className="text-sm text-slate-500">IP Address</div>
                  <div className="font-mono font-medium text-slate-900 dark:text-white">{sensor.ipAddress}</div>
                </div>
              )}
              {sensor.hostname && (
                <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4">
                  <div className="text-sm text-slate-500">Hostname</div>
                  <div className="font-mono font-medium text-slate-900 dark:text-white">{sensor.hostname}</div>
                </div>
              )}
            </div>
          </div>

          {/* Version Info */}
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white mb-3">Version Information</h3>
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4">
                <div className="text-sm text-slate-500">Sensor Version</div>
                <div className="font-medium text-slate-900 dark:text-white">{sensor.version}</div>
              </div>
              <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4">
                <div className="text-sm text-slate-500">Rules Version</div>
                <div className="font-medium text-slate-900 dark:text-white">{sensor.rulesVersion}</div>
              </div>
            </div>
          </div>

          {/* Coverage */}
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white mb-3">Coverage</h3>
            <div className="flex flex-wrap gap-2">
              {sensor.coverage.map((item: string, i: number) => (
                <span key={i} className="px-3 py-1.5 bg-blue-50 dark:bg-blue-900/20 rounded-lg text-sm text-blue-700 dark:text-blue-400 capitalize">
                  {item.replace('_', ' ')}
                </span>
              ))}
            </div>
          </div>

          {/* Last Seen */}
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4">
            <div className="text-sm text-slate-500">Last Seen</div>
            <div className="font-medium text-slate-900 dark:text-white">
              {new Date(sensor.lastSeen).toLocaleString()}
            </div>
          </div>
        </div>
    </RightPanel>
  );
}

// OSINT Source Detail Modal
function OSINTSourceDetailModal({ source, onClose }: any) {
  const typeIcons: Record<string, any> = {
    dark_web: Lock,
    social_media: MessageSquare,
    threat_intel: Shield,
    news: Rss,
    technical: Cpu,
    government: Building2,
    academic: BookOpen,
    financial: TrendingUp
  };
  const Icon = typeIcons[source.type] || Globe;

  return (
    <RightPanel isOpen={!!source} onClose={onClose} title="">
      {/* Custom Header */}
      <div className="mb-6">
        <div className="flex items-center gap-4">
          <div className="w-16 h-16 bg-purple-100 dark:bg-purple-900/30 rounded-xl flex items-center justify-center">
            <Icon className="w-8 h-8 text-purple-600" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-slate-900 dark:text-white">{source.name}</h2>
            <div className="flex items-center gap-3 mt-1 flex-wrap">
              <span className="font-mono text-sm text-slate-500">{source.id}</span>
              <span className="px-2 py-0.5 bg-slate-200 dark:bg-slate-700 rounded text-xs capitalize">
                {source.type.replace('_', ' ')}
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="space-y-6">
          {/* Description */}
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white mb-2">Description</h3>
            <p className="text-slate-700 dark:text-slate-300">{source.description}</p>
          </div>

          {/* Key Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4">
              <div className="text-sm text-slate-500">Total Indicators</div>
              <div className="text-2xl font-bold text-slate-900 dark:text-white">{source.totalIndicators.toLocaleString()}</div>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4">
              <div className="text-sm text-slate-500">24h New</div>
              <div className="text-2xl font-bold text-green-600">+{source.indicatorsLast24h}</div>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4">
              <div className="text-sm text-slate-500">Reliability</div>
              <div className="text-2xl font-bold text-blue-600">{source.reliability}%</div>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4">
              <div className="text-sm text-slate-500">False Positive Rate</div>
              <div className="text-2xl font-bold text-orange-600">{source.falsePositiveRate}%</div>
            </div>
          </div>

          {/* Configuration */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4">
              <div className="text-sm text-slate-500">Update Frequency</div>
              <div className="font-medium text-slate-900 dark:text-white capitalize">{source.updateFrequency}</div>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4">
              <div className="text-sm text-slate-500">Format</div>
              <div className="font-medium text-slate-900 dark:text-white uppercase">{source.format}</div>
            </div>
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4">
              <div className="text-sm text-slate-500">Requires Authentication</div>
              <div className="font-medium text-slate-900 dark:text-white">{source.requiresAuth ? 'Yes' : 'No'}</div>
            </div>
            {source.authType && (
              <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4">
                <div className="text-sm text-slate-500">Auth Type</div>
                <div className="font-medium text-slate-900 dark:text-white uppercase">{source.authType.replace('_', ' ')}</div>
              </div>
            )}
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white mb-3">Categories</h3>
            <div className="flex flex-wrap gap-2">
              {source.categories.map((category: string, i: number) => (
                <span key={i} className="px-3 py-1.5 bg-indigo-50 dark:bg-indigo-900/20 rounded-lg text-sm text-indigo-700 dark:text-indigo-400 capitalize">
                  {category.replace('_', ' ')}
                </span>
              ))}
            </div>
          </div>

          {/* ASEAN Coverage */}
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white mb-3">ASEAN Coverage</h3>
            <div className="flex flex-wrap gap-2">
              {source.aseanCountries.map((code: string) => (
                <span key={code} className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm text-slate-700 dark:text-slate-300">
                  {code === 'ID' ? '🇮🇩 Indonesia' : 
                   code === 'SG' ? '🇸🇬 Singapore' : 
                   code === 'MY' ? '🇲🇾 Malaysia' : 
                   code === 'TH' ? '🇹🇭 Thailand' : 
                   code === 'PH' ? '🇵🇭 Philippines' : 
                   code === 'VN' ? '🇻🇳 Vietnam' : 
                   code === 'BN' ? '🇧🇳 Brunei' : 
                   code === 'KH' ? '🇰🇭 Cambodia' : 
                   code === 'LA' ? '🇱🇦 Laos' : 
                   code === 'MM' ? '🇲🇲 Myanmar' : code}
                </span>
              ))}
            </div>
          </div>

          {/* Languages */}
          <div>
            <h3 className="font-semibold text-slate-900 dark:text-white mb-3">Languages</h3>
            <div className="flex flex-wrap gap-2">
              {source.languages.map((lang: string, i: number) => (
                <span key={i} className="px-3 py-1.5 bg-slate-100 dark:bg-slate-800 rounded-lg text-sm text-slate-700 dark:text-slate-300">
                  {lang}
                </span>
              ))}
            </div>
          </div>

          {/* URLs */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4">
              <div className="text-sm text-slate-500">Website</div>
              <a href={source.url} target="_blank" rel="noopener noreferrer" className="font-medium text-blue-600 hover:underline flex items-center gap-1">
                {source.url}
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
            {source.feedUrl && (
              <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4">
                <div className="text-sm text-slate-500">Feed URL</div>
                <div className="font-mono text-sm text-slate-700 dark:text-slate-300 truncate">{source.feedUrl}</div>
              </div>
            )}
          </div>

          {/* Last Update */}
          <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl p-4">
            <div className="text-sm text-slate-500">Last Update</div>
            <div className="font-medium text-slate-900 dark:text-white">
              {new Date(source.lastUpdate).toLocaleString()}
            </div>
          </div>
        </div>
    </RightPanel>
  );
}

export default App;
