import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Shield, Lock, Eye, EyeOff, Mail, Fingerprint,
  Scan, Globe, CheckCircle, ChevronRight, ArrowRight, ShieldCheck,
  Radar, RefreshCw, Brain, ScanFace
} from 'lucide-react';

interface LoginPageProps {
  onLogin: () => void;
}

// SSO Providers
const ssoProviders = [
  { id: 'google', name: 'Google', icon: 'G', color: 'from-red-500 via-yellow-500 to-blue-500' },
  { id: 'microsoft', name: 'Microsoft', icon: 'M', color: 'from-blue-500 via-green-500 to-orange-500' },
  { id: 'github', name: 'GitHub', icon: '</>', color: 'from-gray-600 to-gray-800' },
  { id: 'okta', name: 'Okta', icon: 'O', color: 'from-blue-600 to-indigo-600' },
];

// Animated background particles
function ParticleBackground() {
  const particles = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: Math.random() * 3 + 1,
    duration: Math.random() * 20 + 10,
    delay: Math.random() * 5,
  }));

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map((p) => (
        <motion.div
          key={p.id}
          className="absolute rounded-full bg-indigo-500/20"
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: p.size,
            height: p.size,
          }}
          animate={{
            y: [0, -100, 0],
            opacity: [0, 0.6, 0],
          }}
          transition={{
            duration: p.duration,
            repeat: Infinity,
            delay: p.delay,
            ease: 'linear',
          }}
        />
      ))}
      
      {/* Grid lines */}
      <div 
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            linear-gradient(rgba(99, 102, 241, 0.3) 1px, transparent 1px),
            linear-gradient(90deg, rgba(99, 102, 241, 0.3) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />
      
      {/* Radial gradient overlay */}
      <div className="absolute inset-0 bg-gradient-radial from-transparent via-slate-950/50 to-slate-950" />
    </div>
  );
}

// Security stats ticker
function SecurityTicker() {
  const stats = [
    { label: 'Active Threats', value: '2,847', trend: '+12%' },
    { label: 'IOC Matches', value: '45,678', trend: '+5.2%' },
    { label: 'Sensors Online', value: '312', trend: '99.7%' },
    { label: 'Countries Monitored', value: '10', trend: 'ASEAN' },
    { label: 'Entities Protected', value: '1,247', trend: '+8' },
  ];

  return (
    <div className="overflow-hidden py-3 border-t border-indigo-500/20">
      <motion.div
        className="flex gap-8 whitespace-nowrap"
        animate={{
          x: [0, -1000],
        }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: 'linear',
        }}
      >
        {[...stats, ...stats, ...stats].map((stat, i) => (
          <div key={i} className="flex items-center gap-3">
            <span className="text-slate-400 text-sm">{stat.label}</span>
            <span className="text-white font-bold">{stat.value}</span>
            <span className={`text-xs ${stat.trend.startsWith('+') ? 'text-emerald-400' : 'text-indigo-400'}`}>
              {stat.trend}
            </span>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

// Human Verification Component
function HumanVerification({ onVerify }: { onVerify: (success: boolean) => void }) {
  const [userPattern, setUserPattern] = useState<number[]>([]);
  const [isVerifying, setIsVerifying] = useState(false);
  const [showPattern, setShowPattern] = useState(true);
  const [verificationResult, setVerificationResult] = useState<'idle' | 'success' | 'error'>('idle');

  const gridSize = 9;
  // Pattern: top-left (0) -> center (4) -> bottom-right (8) -> middle-right (5) -> top-right (2)
  const targetPattern = [0, 4, 8, 5, 2];

  const handleCellClick = (index: number) => {
    if (isVerifying || showPattern || verificationResult !== 'idle') return;
    
    const newPattern = [...userPattern, index];
    setUserPattern(newPattern);

    // Check if pattern is complete
    if (newPattern.length === targetPattern.length) {
      setIsVerifying(true);
      
      // Compare patterns element by element
      const isCorrect = newPattern.every((val, idx) => val === targetPattern[idx]);
      
      setTimeout(() => {
        if (isCorrect) {
          setVerificationResult('success');
          setTimeout(() => {
            onVerify(true);
          }, 600);
        } else {
          setVerificationResult('error');
          setTimeout(() => {
            setUserPattern([]);
            setIsVerifying(false);
            setVerificationResult('idle');
          }, 1000);
        }
      }, 300);
    }
  };

  const startVerification = () => {
    setShowPattern(false);
    setUserPattern([]);
    setVerificationResult('idle');
    setIsVerifying(false);
  };

  const resetVerification = () => {
    setShowPattern(true);
    setUserPattern([]);
    setIsVerifying(false);
    setVerificationResult('idle');
  };

  // Get cell state for rendering
  const getCellState = (cellIndex: number) => {
    const isTarget = targetPattern.includes(cellIndex);
    const userClickIndex = userPattern.indexOf(cellIndex);
    const wasClicked = userClickIndex >= 0;
    
    return {
      isTarget,
      wasClicked,
      clickOrder: userClickIndex + 1,
    };
  };

  return (
    <div className="space-y-4">
      <div className="text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/20 border border-indigo-500/30 mb-3">
          <ScanFace className="w-4 h-4 text-indigo-400" />
          <span className="text-xs text-indigo-300">Human Verification Required</span>
        </div>
        <h4 className="text-white font-medium mb-1">Pattern Recognition Test</h4>
        <p className="text-slate-400 text-sm">
          {showPattern 
            ? 'Memorize the pattern, then recreate it' 
            : verificationResult === 'success' 
              ? 'Verification Successful!' 
              : verificationResult === 'error'
                ? 'Incorrect pattern. Try again!'
                : `Reproduce the pattern (${userPattern.length}/${targetPattern.length})`
          }
        </p>
      </div>

      <div className="grid grid-cols-3 gap-2 max-w-[180px] mx-auto">
        {Array.from({ length: gridSize }).map((_, cellIndex) => {
          const { isTarget, wasClicked } = getCellState(cellIndex);
          
          // Determine cell visual state
          let cellClass = 'bg-slate-800/50 border-slate-700 hover:border-indigo-500/50';
          let animateProps = {};
          
          if (showPattern && isTarget) {
            // Showing target pattern - highlight target cells
            cellClass = 'bg-indigo-500 border-indigo-400 shadow-lg shadow-indigo-500/50';
            animateProps = { scale: [1, 1.15, 1], opacity: [0.7, 1, 0.7] };
          } else if (!showPattern && verificationResult === 'idle' && wasClicked) {
            // User clicked this cell correctly so far
            cellClass = 'bg-emerald-500 border-emerald-400 shadow-lg shadow-emerald-500/50';
          } else if (!showPattern && verificationResult === 'success' && wasClicked) {
            // Success state
            cellClass = 'bg-emerald-500 border-emerald-400 shadow-lg shadow-emerald-500/50';
            animateProps = { scale: [1, 1.1, 1] };
          } else if (!showPattern && verificationResult === 'error' && wasClicked) {
            // Error state
            cellClass = 'bg-rose-500 border-rose-400 shadow-lg shadow-rose-500/50';
            animateProps = { x: [-5, 5, -5, 5, 0] };
          }
          
          return (
            <motion.button
              key={cellIndex}
              onClick={() => handleCellClick(cellIndex)}
              disabled={showPattern || isVerifying || verificationResult !== 'idle'}
              className={`aspect-square rounded-lg border-2 transition-all duration-200 relative ${cellClass}`}
              animate={animateProps}
              transition={{ duration: 0.5, repeat: showPattern && isTarget ? Infinity : 0 }}
            >
              {/* Show click order number */}
              {!showPattern && wasClicked && verificationResult !== 'error' && (
                <span className="absolute inset-0 flex items-center justify-center text-white font-bold text-sm">
                  {getCellState(cellIndex).clickOrder}
                </span>
              )}
              {/* Show X for error */}
              {!showPattern && wasClicked && verificationResult === 'error' && (
                <span className="absolute inset-0 flex items-center justify-center text-white font-bold text-lg">
                  ✕
                </span>
              )}
            </motion.button>
          );
        })}
      </div>

      {showPattern && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={startVerification}
          className="w-full py-2 bg-gradient-to-r from-indigo-500 to-purple-500 text-white rounded-lg font-medium hover:from-indigo-600 hover:to-purple-600 transition-all"
        >
          Start Verification
        </motion.button>
      )}

      {!showPattern && verificationResult === 'error' && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          onClick={resetVerification}
          className="w-full py-2 bg-gradient-to-r from-amber-500 to-orange-500 text-white rounded-lg font-medium hover:from-amber-600 hover:to-orange-600 transition-all"
        >
          Try Again
        </motion.button>
      )}

      {!showPattern && userPattern.length === 0 && verificationResult === 'idle' && (
        <p className="text-center text-slate-400 text-sm animate-pulse">
          Click the cells in the correct order...
        </p>
      )}

      {/* Progress indicator */}
      {!showPattern && verificationResult === 'idle' && (
        <div className="flex justify-center gap-1">
          {targetPattern.map((_, i) => (
            <div
              key={i}
              className={`w-2 h-2 rounded-full transition-colors ${
                i < userPattern.length ? 'bg-emerald-500' : 'bg-slate-700'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

// Main Login Page Component
export function LoginPage({ onLogin }: LoginPageProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [verificationPassed, setVerificationPassed] = useState(false);
  const [loginStep, setLoginStep] = useState<'credentials' | 'verification' | 'processing'>('credentials');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) return;
    
    setLoginStep('verification');
  };

  const handleVerification = (success: boolean) => {
    if (success) {
      setVerificationPassed(true);
      setLoginStep('processing');
      setIsLoading(true);
      
      // Simulate login process
      setTimeout(() => {
        onLogin();
      }, 2000);
    }
  };

  const handleSSO = (_provider: string) => {
    setIsLoading(true);
    // Simulate SSO login
    setTimeout(() => {
      onLogin();
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex relative overflow-hidden">
      <ParticleBackground />
      
      {/* Left Column - Branding & Info */}
      <div className="hidden lg:flex lg:w-1/2 relative flex-col justify-between p-12">
        {/* Logo */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3"
        >
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/30">
            <Shield className="w-7 h-7 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-white">Socarium-CTI</h1>
            <p className="text-xs text-indigo-400">ASEAN Threat Intelligence Platform</p>
          </div>
        </motion.div>

        {/* Main Content */}
        <div className="space-y-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-4xl font-bold text-white mb-4 leading-tight">
              National-Level
              <span className="block bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                Cyber Threat Intelligence
              </span>
            </h2>
            <p className="text-slate-400 text-lg max-w-md">
              Real-time monitoring, predictive analytics, and comprehensive threat intelligence for ASEAN cybersecurity defense.
            </p>
          </motion.div>

          {/* Feature Cards */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { icon: Radar, label: 'Real-time Monitoring', value: '24/7' },
              { icon: Brain, label: 'AI-Powered Analysis', value: 'ML/LLM' },
              { icon: Globe, label: 'ASEAN Coverage', value: '10 Countries' },
              { icon: ShieldCheck, label: 'Threat Detection', value: '99.7%' },
            ].map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
                className="p-4 bg-slate-900/50 backdrop-blur-sm rounded-xl border border-indigo-500/20 hover:border-indigo-500/40 transition-all group"
              >
                <feature.icon className="w-6 h-6 text-indigo-400 mb-2 group-hover:scale-110 transition-transform" />
                <div className="text-white font-medium">{feature.label}</div>
                <div className="text-indigo-400 text-sm">{feature.value}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Security Stats Ticker */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <SecurityTicker />
        </motion.div>
      </div>

      {/* Right Column - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 relative">
        <div className="w-full max-w-md">
          <AnimatePresence mode="wait">
            {loginStep === 'credentials' && (
              <motion.div
                key="credentials"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="space-y-6"
              >
                {/* Mobile Logo */}
                <div className="lg:hidden text-center mb-8">
                  <div className="w-16 h-16 bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 rounded-xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-indigo-500/30">
                    <Shield className="w-9 h-9 text-white" />
                  </div>
                  <h1 className="text-2xl font-bold text-white">Socarium-CTI</h1>
                  <p className="text-slate-400">ASEAN Threat Intelligence Platform</p>
                </div>

                {/* Welcome Text */}
                <div className="text-center">
                  <h2 className="text-3xl font-bold text-white mb-2">Welcome Back</h2>
                  <p className="text-slate-400">Sign in to access the threat intelligence platform</p>
                </div>

                {/* SSO Options */}
                <div className="space-y-3">
                  <p className="text-center text-slate-500 text-sm">Continue with</p>
                  <div className="grid grid-cols-2 gap-3">
                    {ssoProviders.map((provider) => (
                      <motion.button
                        key={provider.id}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => handleSSO(provider.id)}
                        disabled={isLoading}
                        className="flex items-center justify-center gap-2 p-3 bg-slate-900/50 border border-slate-700 rounded-xl hover:border-indigo-500/50 transition-all group"
                      >
                        <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${provider.color} flex items-center justify-center text-white font-bold text-sm`}>
                          {provider.icon}
                        </div>
                        <span className="text-slate-300 group-hover:text-white transition-colors">{provider.name}</span>
                      </motion.button>
                    ))}
                  </div>
                </div>

                {/* Divider */}
                <div className="flex items-center gap-4">
                  <div className="flex-1 h-px bg-slate-800" />
                  <span className="text-slate-500 text-sm">or continue with email</span>
                  <div className="flex-1 h-px bg-slate-800" />
                </div>

                {/* Login Form */}
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="space-y-2">
                    <label className="text-sm text-slate-400">Email Address</label>
                    <div className="relative">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                      <input
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="analyst@agency.gov.sg"
                        className="w-full pl-12 pr-4 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                      />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <label className="text-sm text-slate-400">Password</label>
                    <div className="relative">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••••••"
                        className="w-full pl-12 pr-12 py-3 bg-slate-900/50 border border-slate-700 rounded-xl text-white placeholder-slate-500 focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/20 transition-all"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors"
                      >
                        {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" className="w-4 h-4 rounded border-slate-700 bg-slate-900 text-indigo-500 focus:ring-indigo-500/20" />
                      <span className="text-sm text-slate-400">Remember me</span>
                    </label>
                    <button type="button" className="text-sm text-indigo-400 hover:text-indigo-300 transition-colors">
                      Forgot password?
                    </button>
                  </div>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    disabled={!email || !password || isLoading}
                    className="w-full py-3 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white rounded-xl font-semibold hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
                  >
                    {isLoading ? (
                      <RefreshCw className="w-5 h-5 animate-spin" />
                    ) : (
                      <>
                        Sign In
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </motion.button>
                </form>

                {/* Security Badges */}
                <div className="flex items-center justify-center gap-4 pt-4">
                  <div className="flex items-center gap-1 text-slate-500 text-xs">
                    <ShieldCheck className="w-4 h-4" />
                    <span>256-bit SSL</span>
                  </div>
                  <div className="flex items-center gap-1 text-slate-500 text-xs">
                    <Fingerprint className="w-4 h-4" />
                    <span>MFA Enabled</span>
                  </div>
                  <div className="flex items-center gap-1 text-slate-500 text-xs">
                    <Scan className="w-4 h-4" />
                    <span>ISO 27001</span>
                  </div>
                </div>
              </motion.div>
            )}

            {loginStep === 'verification' && (
              <motion.div
                key="verification"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.9 }}
                className="bg-slate-900/80 backdrop-blur-xl rounded-2xl p-8 border border-indigo-500/20"
              >
                <button
                  onClick={() => {
                    setLoginStep('credentials');
                  }}
                  className="mb-4 text-slate-400 hover:text-white transition-colors flex items-center gap-1"
                >
                  <ChevronRight className="w-4 h-4 rotate-180" />
                  Back
                </button>
                <HumanVerification onVerify={handleVerification} />
              </motion.div>
            )}

            {loginStep === 'processing' && (
              <motion.div
                key="processing"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center space-y-6"
              >
                <div className="relative w-24 h-24 mx-auto">
                  <motion.div
                    className="absolute inset-0 rounded-full border-4 border-indigo-500/20"
                  />
                  <motion.div
                    className="absolute inset-0 rounded-full border-4 border-transparent border-t-indigo-500"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <ShieldCheck className="w-10 h-10 text-indigo-400" />
                  </div>
                </div>
                
                <div>
                  <h3 className="text-xl font-bold text-white mb-2">Verifying Identity</h3>
                  <p className="text-slate-400">Establishing secure connection to Socarium-CTI...</p>
                </div>

                <div className="space-y-2">
                  {[
                    { label: 'Credentials Verified', done: true },
                    { label: 'Human Verification Passed', done: verificationPassed },
                    { label: 'Multi-Factor Authentication', done: true },
                    { label: 'Session Token Generated', done: false },
                  ].map((step, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.3 }}
                      className="flex items-center gap-3 p-3 bg-slate-900/50 rounded-lg"
                    >
                      <div className={`w-5 h-5 rounded-full flex items-center justify-center ${step.done ? 'bg-emerald-500' : 'bg-slate-700'}`}>
                        {step.done ? (
                          <CheckCircle className="w-3 h-3 text-white" />
                        ) : (
                          <div className="w-2 h-2 rounded-full bg-slate-500 animate-pulse" />
                        )}
                      </div>
                      <span className={`text-sm ${step.done ? 'text-slate-300' : 'text-slate-500'}`}>{step.label}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Footer */}
      <div className="absolute bottom-0 left-0 right-0 p-4 flex items-center justify-between text-slate-500 text-xs">
        <div>© 2024 Socarium-CTI. ASEAN Cybersecurity Initiative.</div>
        <div className="flex items-center gap-4">
          <span>v2.4.1</span>
          <span className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            All Systems Operational
          </span>
        </div>
      </div>
    </div>
  );
}
