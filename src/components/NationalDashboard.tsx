import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer
} from 'recharts';
import {
  AlertTriangle, TrendingUp, Target, Clock, CheckCircle2,
  RefreshCw, Building2, Radio, Brain, Sparkles, ArrowUpRight, ArrowDownRight, Minus,
  X, Hash, Skull, Bug, ShieldCheck, ShieldAlert, Bell
} from 'lucide-react';
import {
  generateNationalMetrics,
  generateCountryProfiles,
  generateSectorAnalysis,
  generateThreatLandscape,
  generatePredictiveInsights,
  generateCompliancePosture,
  generateTimeSeriesData,
  type CountryProfile
} from '../data/nationalDashboard';

// Grade colors
const GRADE_COLORS: Record<string, string> = {
  'A': '#22c55e',
  'B': '#84cc16',
  'C': '#eab308',
  'D': '#f97316',
  'F': '#ef4444'
};

interface NationalDashboardProps {
  onSelectCountry?: (country: CountryProfile) => void;
}

export function NationalDashboard({ onSelectCountry }: NationalDashboardProps) {
  const [activeView, setActiveView] = useState<'executive' | 'management' | 'technical'>('executive');
  const [selectedCountry, setSelectedCountry] = useState<CountryProfile | null>(null);
  const [showCountryModal, setShowCountryModal] = useState(false);
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d'>('30d');
  
  // Generate data
  const metrics = useMemo(() => generateNationalMetrics(), []);
  const countries = useMemo(() => generateCountryProfiles(), []);
  const sectors = useMemo(() => generateSectorAnalysis(), []);
  const threatLandscape = useMemo(() => generateThreatLandscape(), []);
  const predictions = useMemo(() => generatePredictiveInsights(), []);
  const compliance = useMemo(() => generateCompliancePosture(), []);
  const timeSeriesData = useMemo(() => generateTimeSeriesData(timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : 90), [timeRange]);
  
  const handleCountryClick = (country: CountryProfile) => {
    setSelectedCountry(country);
    setShowCountryModal(true);
    onSelectCountry?.(country);
  };
  
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white">ASEAN National Security Dashboard</h1>
          <p className="text-slate-400">Comprehensive threat intelligence across 10 member states</p>
        </div>
        
        <div className="flex items-center gap-3">
          {/* View Selector */}
          <div className="flex bg-slate-800/80 rounded-lg p-1 border border-slate-600/50">
            {(['executive', 'management', 'technical'] as const).map((view) => (
              <button
                key={view}
                onClick={() => setActiveView(view)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-all ${
                  activeView === view
                    ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                {view.charAt(0).toUpperCase() + view.slice(1)}
              </button>
            ))}
          </div>
          
          {/* Time Range */}
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value as any)}
            className="px-3 py-2 bg-slate-800/80 border border-slate-600/50 rounded-lg text-sm text-slate-200"
          >
            <option value="7d">Last 7 Days</option>
            <option value="30d">Last 30 Days</option>
            <option value="90d">Last 90 Days</option>
          </select>
          
          <button className="p-2 bg-slate-800/80 border border-slate-600/50 rounded-lg text-slate-400 hover:text-white transition-colors">
            <RefreshCw className="w-4 h-4" />
          </button>
        </div>
      </div>
      
      {/* View Content */}
      <AnimatePresence mode="wait">
        {activeView === 'executive' && (
          <ExecutiveView
            key="executive"
            metrics={metrics}
            countries={countries}
            sectors={sectors}
            predictions={predictions}
            compliance={compliance}
            timeSeriesData={timeSeriesData}
            onCountryClick={handleCountryClick}
          />
        )}
        {activeView === 'management' && (
          <ManagementView
            key="management"
            metrics={metrics}
            countries={countries}
            threatLandscape={threatLandscape}
            timeSeriesData={timeSeriesData}
            onCountryClick={handleCountryClick}
          />
        )}
        {activeView === 'technical' && (
          <TechnicalView
            key="technical"
            metrics={metrics}
            countries={countries}
            timeSeriesData={timeSeriesData}
          />
        )}
      </AnimatePresence>
      
      {/* Country Detail Modal */}
      {showCountryModal && selectedCountry && (
        <CountryDetailModal
          country={selectedCountry}
          onClose={() => setShowCountryModal(false)}
        />
      )}
    </div>
  );
}

// Executive View Component
function ExecutiveView({ 
  metrics, countries, predictions, compliance, timeSeriesData, onCountryClick 
}: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      {/* Executive KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPICard
          title="Overall Risk Score"
          value={metrics.executive.overallRiskScore}
          suffix="/100"
          trend={-5}
          trendLabel="vs last month"
          icon={ShieldAlert}
          color={metrics.executive.overallRiskScore >= 70 ? 'danger' : metrics.executive.overallRiskScore >= 50 ? 'warning' : 'success'}
          size="large"
        />
        <KPICard
          title="Security Posture"
          value={metrics.executive.securityPostureGrade}
          trend={3}
          trendLabel="improved"
          icon={ShieldCheck}
          color={metrics.executive.securityPostureGrade <= 'C' ? 'success' : 'warning'}
        />
        <KPICard
          title="Active Incidents"
          value={metrics.executive.activeIncidents}
          trend={metrics.executive.incidentsTrend}
          trendLabel="vs last week"
          icon={AlertTriangle}
          color="danger"
        />
        <KPICard
          title="Financial at Risk"
          value={`$${(metrics.executive.financialAtRisk / 1000000000).toFixed(2)}B`}
          trend={-8}
          trendLabel="reduced exposure"
          icon={TrendingUp}
          color="warning"
        />
      </div>
      
      {/* Main Charts Row */}
      <div className="grid lg:grid-cols-3 gap-6">
        {/* Risk Trend Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="lg:col-span-2 bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-6 border border-indigo-500/20"
        >
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-white">National Risk Trend</h3>
            <div className="flex items-center gap-2">
              <span className="flex items-center gap-1 text-xs text-slate-400">
                <span className="w-2 h-2 rounded-full bg-rose-500" />
                Risk Score
              </span>
              <span className="flex items-center gap-1 text-xs text-slate-400">
                <span className="w-2 h-2 rounded-full bg-indigo-500" />
                Incidents
              </span>
            </div>
          </div>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={timeSeriesData}>
                <defs>
                  <linearGradient id="riskGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="incidentGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="date" stroke="#64748b" tickFormatter={(val) => new Date(val).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} />
                <YAxis yAxisId="left" stroke="#64748b" domain={[0, 100]} />
                <YAxis yAxisId="right" orientation="right" stroke="#64748b" />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(99, 102, 241, 0.3)', borderRadius: 8 }}
                  labelStyle={{ color: '#94a3b8' }}
                />
                <Area yAxisId="left" type="monotone" dataKey="riskScore" name="Risk Score" stroke="#ef4444" fill="url(#riskGradient)" strokeWidth={2} />
                <Area yAxisId="right" type="monotone" dataKey="incidents" name="Incidents" stroke="#6366f1" fill="url(#incidentGradient)" strokeWidth={2} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
        
        {/* Country Risk Distribution */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-6 border border-indigo-500/20"
        >
          <h3 className="font-semibold text-white mb-4">Risk by Country</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={countries.slice(0, 6)} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
                <XAxis type="number" stroke="#64748b" domain={[0, 100]} />
                <YAxis dataKey="code" type="category" stroke="#94a3b8" width={40} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(99, 102, 241, 0.3)', borderRadius: 8 }}
                  formatter={(value: number) => [`Risk Score: ${value}`, '']}
                />
                <Bar dataKey="riskScore" radius={[0, 4, 4, 0]}>
                  {countries.slice(0, 6).map((entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={entry.riskScore >= 80 ? '#ef4444' : entry.riskScore >= 60 ? '#f97316' : '#eab308'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
      
      {/* Country Cards Grid */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <h3 className="font-semibold text-white mb-4">Country Security Posture</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {countries.map((country: CountryProfile) => (
            <CountryCard
              key={country.code}
              country={country}
              onClick={() => onCountryClick(country)}
            />
          ))}
        </div>
      </motion.div>
      
      {/* Predictive Insights & Compliance */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Predictive Insights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-6 border border-indigo-500/20"
        >
          <div className="flex items-center gap-2 mb-4">
            <Brain className="w-5 h-5 text-indigo-400" />
            <h3 className="font-semibold text-white">AI-Powered Predictions</h3>
          </div>
          <div className="space-y-4">
            {predictions.threatPredictions.slice(0, 3).map((prediction: any, i: number) => (
              <div key={i} className="p-4 bg-gradient-to-r from-indigo-500/10 to-purple-500/10 rounded-lg border border-indigo-500/20">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-medium text-white">{prediction.threat}</h4>
                    <p className="text-sm text-slate-400 mt-1">{prediction.timeframe}</p>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-indigo-400">{prediction.likelihood}%</div>
                    <div className="text-xs text-slate-400">Likelihood</div>
                  </div>
                </div>
                <div className="mt-3 flex items-center gap-2">
                  <span className={`px-2 py-0.5 rounded text-xs font-medium border ${
                    prediction.impact === 'critical' ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' :
                    prediction.impact === 'high' ? 'bg-orange-500/20 text-orange-300 border-orange-500/40' :
                    'bg-amber-500/20 text-amber-300 border-amber-500/40'
                  }`}>
                    {prediction.impact.toUpperCase()} IMPACT
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
        
        {/* Compliance Posture */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-6 border border-indigo-500/20"
        >
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              <h3 className="font-semibold text-white">Compliance Posture</h3>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold" style={{ color: GRADE_COLORS[compliance.grade] }}>{compliance.grade}</span>
              <span className="text-sm text-slate-400">({compliance.overallScore}%)</span>
            </div>
          </div>
          <div className="space-y-3">
            {compliance.frameworks.slice(0, 5).map((framework: any, i: number) => (
              <div key={i} className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
                <span className="text-sm text-slate-300">{framework.name}</span>
                <div className="flex items-center gap-3">
                  <div className="w-24 h-2 bg-slate-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-indigo-500"
                      style={{ width: `${framework.score}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium text-white w-10">{framework.score}%</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

// Management View Component
function ManagementView({ metrics, threatLandscape }: any) {
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      {/* Management KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPICard
          title="Monitored Entities"
          value={metrics.management.totalMonitoredEntities}
          trend={12}
          trendLabel="new this month"
          icon={Building2}
          color="info"
        />
        <KPICard
          title="Active Threat Actors"
          value={metrics.management.activeThreatActors}
          trend={-3}
          trendLabel="neutralized"
          icon={Skull}
          color="danger"
        />
        <KPICard
          title="IOC Matches (24h)"
          value={metrics.management.iocMatches24h}
          trend={28}
          trendLabel="increase"
          icon={Target}
          color="warning"
        />
        <KPICard
          title="MTTR"
          value={`${metrics.management.meanTimeToRespond}h`}
          trend={-15}
          trendLabel="improvement"
          icon={Clock}
          color="success"
        />
      </div>
      
      {/* Threat Actor Activity */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-6 border border-indigo-500/20"
      >
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-white">Active Threat Actors</h3>
          <button className="text-sm text-indigo-400 hover:text-indigo-300">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gradient-to-r from-slate-800/80 to-slate-900/80">
              <tr>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-300 uppercase">Actor</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-300 uppercase">Threat Level</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-300 uppercase">Targeted Countries</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-300 uppercase">Targeted Sectors</th>
                <th className="px-4 py-3 text-right text-xs font-semibold text-slate-300 uppercase">30d Attacks</th>
                <th className="px-4 py-3 text-left text-xs font-semibold text-slate-300 uppercase">Last Seen</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              {threatLandscape.actorActivity.map((actor: any, i: number) => (
                <tr key={i} className="hover:bg-indigo-500/5 transition-colors">
                  <td className="px-4 py-3">
                    <div className="font-medium text-white">{actor.actorName}</div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded text-xs font-medium border ${
                      actor.threatLevel === 'critical' ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' :
                      actor.threatLevel === 'high' ? 'bg-orange-500/20 text-orange-300 border-orange-500/40' :
                      'bg-amber-500/20 text-amber-300 border-amber-500/40'
                    }`}>
                      {actor.threatLevel.toUpperCase()}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1">
                      {actor.targetedCountries.map((code: string) => (
                        <span key={code} className="text-lg">
                          {code === 'ID' ? '🇮🇩' : code === 'SG' ? '🇸🇬' : code === 'MY' ? '🇲🇾' : code === 'TH' ? '🇹🇭' : code === 'PH' ? '🇵🇭' : code === 'VN' ? '🇻🇳' : code}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3 text-sm text-slate-400">{actor.targetedSectors.join(', ')}</td>
                  <td className="px-4 py-3 text-right font-medium text-white">{actor.attackCount30d}</td>
                  <td className="px-4 py-3 text-sm text-slate-400">{new Date(actor.lastSeen).toLocaleDateString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
      
      {/* Attack Vectors & Malware */}
      <div className="grid lg:grid-cols-2 gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-6 border border-indigo-500/20"
        >
          <h3 className="font-semibold text-white mb-4">Attack Vector Distribution</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={threatLandscape.attackVectors.slice(0, 6)}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={90}
                  paddingAngle={2}
                  dataKey="count"
                  nameKey="vector"
                >
                  {threatLandscape.attackVectors.slice(0, 6).map((_entry: any, index: number) => (
                    <Cell key={`cell-${index}`} fill={['#6366f1', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#3b82f6'][index]} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(99, 102, 241, 0.3)', borderRadius: 8 }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-6 border border-indigo-500/20"
        >
          <h3 className="font-semibold text-white mb-4">Top Malware Families</h3>
          <div className="space-y-3">
            {threatLandscape.malwareFamilies.map((malware: any, i: number) => (
              <div key={i} className="flex items-center justify-between p-3 bg-slate-800/50 rounded-lg">
                <div>
                  <div className="font-medium text-white">{malware.family}</div>
                  <div className="text-xs text-slate-400">
                    {malware.affectedCountries.map((code: string) => code === 'ID' ? '🇮🇩' : code === 'SG' ? '🇸🇬' : code === 'MY' ? '🇲🇾' : code === 'TH' ? '🇹🇭' : code === 'PH' ? '🇵🇭' : code === 'VN' ? '🇻🇳' : code).join(' ')}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-medium text-indigo-400">{malware.detections.toLocaleString()}</div>
                  <div className="text-xs text-slate-400">detections</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
      
      {/* Emerging Threats */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-6 border border-indigo-500/20"
      >
        <div className="flex items-center gap-2 mb-4">
          <Sparkles className="w-5 h-5 text-amber-400" />
          <h3 className="font-semibold text-white">Emerging Threats</h3>
        </div>
        <div className="grid md:grid-cols-3 gap-4">
          {threatLandscape.emergingThreats.map((threat: any, i: number) => (
            <div key={i} className="p-4 bg-gradient-to-r from-rose-500/10 to-orange-500/10 rounded-lg border border-rose-500/20">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-medium text-white">{threat.name}</h4>
                <span className={`px-2 py-0.5 rounded text-xs font-medium border ${
                  threat.severity === 'critical' ? 'bg-rose-500/20 text-rose-300 border-rose-500/40' :
                  'bg-orange-500/20 text-orange-300 border-orange-500/40'
                }`}>
                  {threat.severity.toUpperCase()}
                </span>
              </div>
              <p className="text-sm text-slate-400 mb-3">{threat.description}</p>
              <div className="text-xs text-slate-500">
                <span className="text-indigo-400">Recommendation:</span> {threat.recommendation}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </motion.div>
  );
}

// Technical View Component
function TechnicalView({ metrics, countries, timeSeriesData }: any) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="space-y-6"
    >
      {/* Technical KPI Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <KPICard
          title="Total IOCs"
          value={metrics.technical.totalIOCs.toLocaleString()}
          trend={156}
          trendLabel="new today"
          icon={Hash}
          color="info"
        />
        <KPICard
          title="Critical Vulns"
          value={metrics.technical.criticalVulnerabilities}
          trend={-8}
          trendLabel="patched"
          icon={Bug}
          color="danger"
        />
        <KPICard
          title="Active Sensors"
          value={metrics.technical.activeSensors}
          trend={0}
          trendLabel="all online"
          icon={Radio}
          color="success"
        />
        <KPICard
          title="Alerts (24h)"
          value={metrics.technical.alertVolume24h}
          trend={23}
          trendLabel="increase"
          icon={Bell}
          color="warning"
        />
      </div>
      
      {/* Technical Charts */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Alert Volume Trend */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-6 border border-indigo-500/20"
        >
          <h3 className="font-semibold text-white mb-4">Alert Volume Trend</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={timeSeriesData.slice(-14)}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="date" stroke="#64748b" tickFormatter={(val) => new Date(val).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} />
                <YAxis stroke="#64748b" />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(99, 102, 241, 0.3)', borderRadius: 8 }} />
                <Bar dataKey="alerts" fill="#6366f1" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
        
        {/* IOC Detection by Country */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-6 border border-indigo-500/20"
        >
          <h3 className="font-semibold text-white mb-4">IOC Detections by Country (24h)</h3>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={countries.slice(0, 8)}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="code" stroke="#64748b" />
                <YAxis stroke="#64748b" />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(99, 102, 241, 0.3)', borderRadius: 8 }} />
                <Bar dataKey="iocMatches24h" fill="#8b5cf6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
      
      {/* Technical Metrics Grid */}
      <div className="grid md:grid-cols-3 gap-6">
        {/* Detection Rules */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-6 border border-indigo-500/20"
        >
          <h3 className="font-semibold text-white mb-4">Detection Coverage</h3>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-400">Detection Rules</span>
                <span className="text-white">{metrics.technical.detectionRules}</span>
              </div>
              <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full" style={{ width: '85%' }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-400">Threat Intel Feeds</span>
                <span className="text-white">{metrics.technical.threatIntelFeeds}</span>
              </div>
              <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full" style={{ width: '92%' }} />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-slate-400">OSINT Sources</span>
                <span className="text-white">{metrics.technical.osintSources}</span>
              </div>
              <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full" style={{ width: '78%' }} />
              </div>
            </div>
          </div>
        </motion.div>
        
        {/* False Positive Rate */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-6 border border-indigo-500/20"
        >
          <h3 className="font-semibold text-white mb-4">Alert Quality</h3>
          <div className="flex items-center justify-center h-40">
            <div className="relative">
              <svg className="w-32 h-32 transform -rotate-90">
                <circle cx="64" cy="64" r="56" stroke="#1e293b" strokeWidth="12" fill="none" />
                <circle 
                  cx="64" cy="64" r="56" 
                  stroke="#10b981" 
                  strokeWidth="12" 
                  fill="none"
                  strokeDasharray={`${(100 - metrics.technical.falsePositiveRate) * 3.52} 352`}
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-3xl font-bold text-white">{100 - metrics.technical.falsePositiveRate}%</span>
                <span className="text-xs text-slate-400">True Positives</span>
              </div>
            </div>
          </div>
          <div className="text-center mt-2">
            <span className="text-sm text-slate-400">False Positive Rate: </span>
            <span className="text-sm font-medium text-rose-400">{metrics.technical.falsePositiveRate}%</span>
          </div>
        </motion.div>
        
        {/* Sensor Status */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-6 border border-indigo-500/20"
        >
          <h3 className="font-semibold text-white mb-4">Sensor Distribution</h3>
          <div className="h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={[
                    { name: 'Network', value: 124, color: '#6366f1' },
                    { name: 'Endpoint', value: 98, color: '#8b5cf6' },
                    { name: 'Cloud', value: 56, color: '#ec4899' },
                    { name: 'OT/ICS', value: 34, color: '#10b981' }
                  ]}
                  cx="50%"
                  cy="50%"
                  innerRadius={40}
                  outerRadius={70}
                  dataKey="value"
                >
                  {[
                    { name: 'Network', value: 124, color: '#6366f1' },
                    { name: 'Endpoint', value: 98, color: '#8b5cf6' },
                    { name: 'Cloud', value: 56, color: '#ec4899' },
                    { name: 'OT/ICS', value: 34, color: '#10b981' }
                  ].map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(99, 102, 241, 0.3)', borderRadius: 8 }} />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}

// KPI Card Component
function KPICard({ title, value, suffix = '', trend, trendLabel, icon: Icon, color, size = 'normal' }: any) {
  const colorClasses: Record<string, string> = {
    success: 'text-emerald-400',
    warning: 'text-amber-400',
    danger: 'text-rose-400',
    info: 'text-indigo-400'
  };
  
  const bgClasses: Record<string, string> = {
    success: 'from-emerald-500/20 to-emerald-600/20 border-emerald-500/30',
    warning: 'from-amber-500/20 to-amber-600/20 border-amber-500/30',
    danger: 'from-rose-500/20 to-rose-600/20 border-rose-500/30',
    info: 'from-indigo-500/20 to-indigo-600/20 border-indigo-500/30'
  };
  
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`bg-gradient-to-br ${bgClasses[color]} backdrop-blur-xl rounded-xl p-4 border`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm text-slate-400">{title}</p>
          <p className={`font-bold text-white ${size === 'large' ? 'text-4xl' : 'text-2xl'} mt-1`}>
            {value}{suffix}
          </p>
          {trend !== undefined && (
            <div className="flex items-center gap-1 mt-2">
              {trend > 0 ? (
                <ArrowUpRight className="w-4 h-4 text-emerald-400" />
              ) : trend < 0 ? (
                <ArrowDownRight className="w-4 h-4 text-rose-400" />
              ) : (
                <Minus className="w-4 h-4 text-slate-400" />
              )}
              <span className={`text-sm ${trend > 0 ? 'text-emerald-400' : trend < 0 ? 'text-rose-400' : 'text-slate-400'}`}>
                {Math.abs(trend)}% {trendLabel}
              </span>
            </div>
          )}
        </div>
        <div className={`w-10 h-10 rounded-lg bg-slate-800/50 flex items-center justify-center`}>
          <Icon className={`w-5 h-5 ${colorClasses[color]}`} />
        </div>
      </div>
    </motion.div>
  );
}

// Country Card Component
function CountryCard({ country, onClick }: { country: CountryProfile; onClick: () => void }) {
  return (
    <motion.div
      whileHover={{ y: -4, scale: 1.02 }}
      onClick={onClick}
      className="bg-gradient-to-br from-slate-900/80 to-slate-950/80 backdrop-blur-xl rounded-xl p-4 border border-indigo-500/20 cursor-pointer hover:border-indigo-500/40 hover:shadow-xl hover:shadow-indigo-500/10 transition-all"
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-3xl">{country.flag}</span>
        <span 
          className="text-lg font-bold"
          style={{ color: GRADE_COLORS[country.postureGrade] }}
        >
          {country.postureGrade}
        </span>
      </div>
      <h4 className="font-medium text-white">{country.name}</h4>
      <div className="flex items-center gap-2 mt-2">
        <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
          <div 
            className={`h-full rounded-full ${
              country.riskScore >= 80 ? 'bg-gradient-to-r from-rose-500 to-red-500' :
              country.riskScore >= 60 ? 'bg-gradient-to-r from-orange-500 to-amber-500' :
              'bg-gradient-to-r from-emerald-500 to-green-500'
            }`}
            style={{ width: `${country.riskScore}%` }}
          />
        </div>
        <span className="text-sm font-medium text-white">{country.riskScore}</span>
      </div>
      <div className="flex items-center justify-between mt-3 text-xs text-slate-400">
        <span>{country.monitoredEntities} entities</span>
        <span className={country.activeIncidents > 5 ? 'text-rose-400' : 'text-emerald-400'}>
          {country.activeIncidents} incidents
        </span>
      </div>
    </motion.div>
  );
}

// Country Detail Modal
function CountryDetailModal({ country, onClose }: { country: CountryProfile; onClose: () => void }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
      />
      <motion.div
        initial={{ x: '100%' }}
        animate={{ x: 0 }}
        exit={{ x: '100%' }}
        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
        className="fixed right-0 top-0 h-full w-full sm:w-[700px] lg:w-[800px] bg-gradient-to-br from-slate-900 to-slate-950 shadow-2xl shadow-indigo-500/20 z-50 overflow-hidden flex flex-col border-l border-indigo-500/20"
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-indigo-500/20 bg-gradient-to-r from-slate-900 to-slate-950">
          <div className="flex items-center gap-4">
            <span className="text-4xl">{country.flag}</span>
            <div>
              <h2 className="text-xl font-bold text-white">{country.name}</h2>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-sm text-slate-400">Risk Score: {country.riskScore}/100</span>
                <span 
                  className="px-2 py-0.5 rounded text-xs font-bold"
                  style={{ backgroundColor: `${GRADE_COLORS[country.postureGrade]}20`, color: GRADE_COLORS[country.postureGrade] }}
                >
                  Grade {country.postureGrade}
                </span>
              </div>
            </div>
          </div>
          <button onClick={onClose} className="p-2 hover:bg-indigo-500/10 rounded-lg transition-colors">
            <X className="w-5 h-5 text-slate-400" />
          </button>
        </div>
        
        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* Key Metrics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl p-4 border border-indigo-500/10">
              <div className="text-sm text-slate-400">Monitored Entities</div>
              <div className="text-2xl font-bold text-white">{country.monitoredEntities}</div>
            </div>
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl p-4 border border-indigo-500/10">
              <div className="text-sm text-slate-400">Active Incidents</div>
              <div className={`text-2xl font-bold ${country.activeIncidents > 5 ? 'text-rose-400' : 'text-emerald-400'}`}>
                {country.activeIncidents}
              </div>
            </div>
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl p-4 border border-indigo-500/10">
              <div className="text-sm text-slate-400">Critical Vulns</div>
              <div className="text-2xl font-bold text-amber-400">{country.criticalVulns}</div>
            </div>
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl p-4 border border-indigo-500/10">
              <div className="text-sm text-slate-400">IOC Matches (24h)</div>
              <div className="text-2xl font-bold text-indigo-400">{country.iocMatches24h}</div>
            </div>
          </div>
          
          {/* Sector Breakdown */}
          <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl p-6 border border-indigo-500/10">
            <h3 className="font-semibold text-white mb-4">Sector Breakdown</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={Object.entries(country.sectors).map(([name, value]) => ({ name: name.charAt(0).toUpperCase() + name.slice(1), value }))}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="name" stroke="#64748b" tick={{ fontSize: 10 }} interval={0} angle={-45} textAnchor="end" height={60} />
                  <YAxis stroke="#64748b" />
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(99, 102, 241, 0.3)', borderRadius: 8 }} />
                  <Bar dataKey="value" fill="#6366f1" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          {/* Risk Trend */}
          <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl p-6 border border-indigo-500/10">
            <h3 className="font-semibold text-white mb-4">30-Day Risk Trend</h3>
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={country.trend}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                  <XAxis dataKey="date" stroke="#64748b" tickFormatter={(val) => new Date(val).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })} />
                  <YAxis stroke="#64748b" domain={[0, 100]} />
                  <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(99, 102, 241, 0.3)', borderRadius: 8 }} />
                  <Line type="monotone" dataKey="riskScore" stroke="#ef4444" strokeWidth={2} dot={false} />
                  <Line type="monotone" dataKey="incidents" stroke="#6366f1" strokeWidth={2} dot={false} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
          
          {/* Top Threats */}
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl p-4 border border-indigo-500/10">
              <h3 className="font-semibold text-white mb-3">Top Threat Actors</h3>
              <div className="space-y-2">
                {country.topThreatActors.map((actor, i) => (
                  <div key={i} className="flex items-center gap-2 p-2 bg-slate-900/50 rounded-lg">
                    <Skull className="w-4 h-4 text-rose-400" />
                    <span className="text-slate-300">{actor}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 rounded-xl p-4 border border-indigo-500/10">
              <h3 className="font-semibold text-white mb-3">Top Attack Vectors</h3>
              <div className="space-y-2">
                {country.topAttackVectors.map((vector, i) => (
                  <div key={i} className="flex items-center gap-2 p-2 bg-slate-900/50 rounded-lg">
                    <Target className="w-4 h-4 text-amber-400" />
                    <span className="text-slate-300">{vector}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

export default NationalDashboard;
