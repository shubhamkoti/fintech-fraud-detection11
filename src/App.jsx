import React, { useState, useEffect, useMemo } from 'react';
import { 
  ShieldAlert, 
  ShieldCheck, 
  Shield, 
  Activity, 
  Globe, 
  Smartphone, 
  Clock, 
  CreditCard, 
  TrendingUp, 
  AlertTriangle,
  CheckCircle,
  XCircle,
  BarChart3,
  Search,
  Zap,
  RefreshCw,
  Server,
  Lock,
  ArrowRight,
  Settings,    
  Sliders,     
  UserCheck,   
  Lightbulb,   
  HelpCircle,  
  LayoutList,  
  Fingerprint, 
  Eye,         
  ShoppingBag, 
  Wallet,
  User,           
  Briefcase,      
  GraduationCap,  
  UserPlus,
  Flame,          
  UserMinus,      
  Tag,            
  ShieldQuestion, 
  FileText,       
  TrendingDown,   
  Timer,          
  Award,          
  AlertOctagon,   
  ZapOff,         
  Link as LinkIcon, 
  Scale,          
  Gauge,
  Target,       
  Cpu,          
  GitCommit,    
  Radar,
  EyeOff,       // Added for Privacy
  Key,          // Added for Security
  Users,        // Added for RBAC
  FileLock,     // Added for Audit
  Siren,        // Added for Incident
  CheckSquare,  // Added for Compliance
  Network,      // Added for Infrastructure
  ChevronDown,  // Added for Collapsible
  ChevronUp     // Added for Collapsible
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,   
  Line,
  ScatterChart, 
  Scatter,      
  ZAxis,
  AreaChart,    
  Area          
} from 'recharts';

// --- MOCK DATA & CONFIGURATION ---

const INITIAL_RULES = [
  { id: 'velocity', name: 'Velocity Check', description: '> 3 txns in 2 mins', weight: 30, baseWeight: 30, triggered: false },
  { id: 'amount', name: 'Amount Surge', description: '> 5x user average', weight: 25, baseWeight: 25, triggered: false },
  { id: 'device', name: 'Unrecognized Device', description: 'Device ID not in history', weight: 20, baseWeight: 20, triggered: false },
  { id: 'location', name: 'Geo-Mismatch', description: 'Transaction country != Home', weight: 15, baseWeight: 15, triggered: false },
  { id: 'time', name: 'High-Risk Time', description: 'Between 00:00 - 05:00', weight: 10, baseWeight: 10, triggered: false },
];

const MOCK_PERSONAS = {
  student: { 
    id: 'USR-STU-001', 
    type: 'Student', 
    avgAmount: 45.00, 
    typicalMax: 150.00,
    home: 'US', 
    trust: 88, 
    tier: 'Low Spender',
    devices: 2
  },
  business: { 
    id: 'USR-BIZ-099', 
    type: 'Executive', 
    avgAmount: 2500.00, 
    typicalMax: 10000.00,
    home: 'US', 
    trust: 95, 
    tier: 'High Spender',
    devices: 5
  },
  new: { 
    id: 'USR-NEW-882', 
    type: 'New Account', 
    avgAmount: 0, 
    typicalMax: 0,
    home: 'US', 
    trust: 50, 
    tier: 'Unverified',
    devices: 1
  }
};

const MOCK_HISTORY = [
  { id: 'TXN-8842', amount: 45.00, country: 'US', score: 10, decision: 'ALLOW', time: '10:30', date: '2023-10-24' },
  { id: 'TXN-8841', amount: 2500.00, country: 'RU', score: 85, decision: 'BLOCK', time: '03:15', date: '2023-10-24' },
  { id: 'TXN-8840', amount: 12.50, country: 'US', score: 0, decision: 'ALLOW', time: '14:20', date: '2023-10-23' },
  { id: 'TXN-8839', amount: 800.00, country: 'FR', score: 45, decision: 'REVIEW', time: '23:45', date: '2023-10-23' },
  { id: 'TXN-8838', amount: 120.00, country: 'US', score: 5, decision: 'ALLOW', time: '09:00', date: '2023-10-23' },
];

const PATTERN_LIBRARY = [
  { name: "Account Takeover", desc: "High velocity + New Device + Night time" },
  { name: "Card Testing", desc: "Multiple small transactions < $5" },
  { name: "Triangulation", desc: "Mismatched shipping/billing country" }
];

const HEATMAP_DATA = Array.from({ length: 24 }, (_, i) => ({
  hour: i,
  risk: Math.floor(Math.random() * 100),
  volume: Math.floor(Math.random() * 50) + 10
}));

const INSIGHTS_TREND_DATA = [
  { time: '09:00', low: 45, med: 10, high: 2 },
  { time: '10:00', low: 50, med: 12, high: 5 },
  { time: '11:00', low: 48, med: 15, high: 3 },
  { time: '12:00', low: 60, med: 20, high: 8 },
  { time: '13:00', low: 55, med: 18, high: 4 },
  { time: '14:00', low: 52, med: 14, high: 3 },
  { time: '15:00', low: 49, med: 10, high: 2 },
];

const RULE_PERFORMANCE_DATA = [
  { name: 'Velocity Check', triggerFreq: '12%', fraudRate: '85%' },
  { name: 'Amount Surge', triggerFreq: '8%', fraudRate: '62%' },
  { name: 'Unrecognized Device', triggerFreq: '25%', fraudRate: '41%' },
  { name: 'Geo-Mismatch', triggerFreq: '15%', fraudRate: '78%' },
  { name: 'High-Risk Time', triggerFreq: '10%', fraudRate: '35%' },
];

// Feature 4: Mock Audit Logs (Security)
const MOCK_AUDIT_LOGS = [
  { id: 'LOG-1029', action: 'System Weight Update', user: 'Admin (USR-001)', time: '10:45:22', status: 'Success' },
  { id: 'LOG-1030', action: 'Manual Override (TXN-8841)', user: 'Analyst (USR-104)', time: '10:50:11', status: 'Logged' },
  { id: 'LOG-1031', action: 'API Rate Limit Triggered', user: 'System', time: '11:05:00', status: 'Blocked' },
  { id: 'LOG-1032', action: 'Compliance Report Generated', user: 'Auditor (USR-099)', time: '11:15:45', status: 'Success' },
];

// --- COMPONENT: MAIN APP ---

export default function SentinelFraudApp() {
  const [activeTab, setActiveTab] = useState('input'); // input, analysis, dashboard, timeline, insights, security
  const [rules, setRules] = useState(INITIAL_RULES);
  const [history, setHistory] = useState(MOCK_HISTORY);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [learningMode, setLearningMode] = useState(false);
  
  // -- EXISTING FEATURES STATE --
  const [industryMode, setIndustryMode] = useState('banking'); 
  const [showAdminPanel, setShowAdminPanel] = useState(false);
  const [showExplainPanel, setShowExplainPanel] = useState(false);
  const [activePersona, setActivePersona] = useState(null); 
  
  // -- MEGA FEATURES STATE --
  const [simulationMode, setSimulationMode] = useState(false); 
  const [showPatternLib, setShowPatternLib] = useState(false); 
  const [riskRevenueSkew, setRiskRevenueSkew] = useState(50); 
  
  // -- SECURITY & TRUST STATE (New) --
  const [privacyMasking, setPrivacyMasking] = useState(true); // Default to Privacy ON
  const [activeRole, setActiveRole] = useState('Admin'); 
  const [incidentMode, setIncidentMode] = useState(false); 
  
  // Current Transaction State
  const [txData, setTxData] = useState({
    amount: '',
    currency: 'USD',
    country: 'US',
    homeCountry: 'US',
    deviceId: 'DEV-1001',
    timestamp: '14:30',
    userAvgAmount: '50.00'
  });

  // Analysis Result State
  const [result, setResult] = useState(null);

  // --- LOGIC: HELPERS ---
  
  const getIndustryLabels = () => {
    switch(industryMode) {
      case 'ecommerce': return { entity: 'Order', amount: 'Cart Value', user: 'Customer' };
      case 'wallet': return { entity: 'Transfer', amount: 'Token Value', user: 'Wallet ID' };
      default: return { entity: 'Transaction', amount: 'Amount', user: 'User' };
    }
  };

  const labels = getIndustryLabels();

  // Helper: Mask Sensitive Data
  const maskValue = (value, type = 'id') => {
    if (!privacyMasking || !value) return value;
    if (type === 'id') return value.substring(0, 4) + '****'; // Simple masking
    if (type === 'ip') return '192.***.***.***';
    return '****';
  };

  const getConfidenceLevel = (triggeredCount) => {
    if (triggeredCount === 0) return { label: 'High Confidence', color: 'text-emerald-400' };
    if (triggeredCount === 1) return { label: 'Low Confidence', color: 'text-slate-400' };
    if (triggeredCount === 2) return { label: 'Medium Confidence', color: 'text-amber-400' };
    return { label: 'High Confidence', color: 'text-indigo-400' };
  };

  const getSmartRecommendation = (triggeredRules) => {
    if (triggeredRules.length === 0) return "No step-up authentication required.";
    const recs = [];
    if (triggeredRules.some(r => r.id === 'device')) recs.push("Trigger SMS Verification");
    if (triggeredRules.some(r => r.id === 'location')) recs.push("Request Identity Document");
    if (triggeredRules.some(r => r.id === 'amount')) recs.push("Place Temporary Hold");
    if (triggeredRules.some(r => r.id === 'velocity')) recs.push("Enable CAPTCHA");
    return recs.join(" + ");
  };

  const getContextTags = (data, score) => {
    const tags = [];
    if (parseFloat(data.amount) > 1000) tags.push("High Value");
    if (data.country !== data.homeCountry) tags.push("Cross-Border");
    if (simulationMode) tags.push("Simulated Traffic");
    if (score > 50) tags.push("Anomaly Detected");
    return tags;
  };

  const getFrictionLevel = (score) => {
    if (score < 30) return { level: "None", action: "Seamless Approval" };
    if (score < 70) return { level: "Low", action: "Passive Biometrics" };
    return { level: "High", action: "Step-Up Challenge (OTP/2FA)" };
  };

  const getSeverity = (weight) => {
    if (weight >= 25) return "CRITICAL";
    if (weight >= 15) return "MEDIUM";
    return "LOW";
  };

  // --- LOGIC: FRAUD ENGINE ---

  const analyzeTransaction = () => {
    setIsAnalyzing(true);
    setActiveTab('analysis');
    setResult(null);
    setShowExplainPanel(false); 

    setTimeout(() => {
      let score = 0;
      let triggeredRules = [];
      const currentAmount = parseFloat(txData.amount) || 0;
      const avgAmount = parseFloat(txData.userAvgAmount) || 50;

      const isRapid = txData.deviceId === 'ATTACK-BOT'; 
      if (isRapid || simulationMode) { 
        const rule = rules.find(r => r.id === 'velocity');
        score += rule.weight;
        triggeredRules.push(rule);
      }

      if (avgAmount > 0 && currentAmount > avgAmount * 5) {
        const rule = rules.find(r => r.id === 'amount');
        score += rule.weight;
        triggeredRules.push(rule);
      } else if (avgAmount === 0 && currentAmount > 200) {
        const rule = rules.find(r => r.id === 'amount');
        score += rule.weight;
        triggeredRules.push(rule);
      }

      const knownDevices = ['DEV-1001', 'DEV-1002', 'IPHONE-12'];
      if (!knownDevices.includes(txData.deviceId)) {
        const rule = rules.find(r => r.id === 'device');
        score += rule.weight;
        triggeredRules.push(rule);
      }

      if (txData.country !== txData.homeCountry) {
        const rule = rules.find(r => r.id === 'location');
        score += rule.weight;
        triggeredRules.push(rule);
      }

      const [hours] = txData.timestamp.split(':').map(Number);
      if (hours >= 0 && hours < 5) {
        const rule = rules.find(r => r.id === 'time');
        score += rule.weight;
        triggeredRules.push(rule);
      }

      if (simulationMode) score += 25;

      score = Math.min(score, 100);

      let decision = 'ALLOW';
      if (score > 70) decision = 'BLOCK';
      else if (score > 30) decision = 'REVIEW';

      const analysisResult = {
        id: `TXN-${Math.floor(Math.random() * 9000) + 1000}`,
        score,
        decision,
        triggeredRules,
        data: { ...txData },
        date: new Date().toISOString().split('T')[0],
        trustScore: activePersona ? MOCK_PERSONAS[activePersona].trust : (Math.floor(Math.random() * 30) + 60),
        persona: activePersona ? MOCK_PERSONAS[activePersona] : null,
        latency: Math.floor(Math.random() * 120) + 40,
        riskDrift: Math.random() > 0.5 ? 'up' : 'down',
        overridden: false,
        originalDecision: decision
      };

      setResult(analysisResult);
      setIsAnalyzing(false);
      
      setHistory(prev => [analysisResult, ...prev].slice(0, 20));

    }, 800);
  };

  // --- LOGIC: FEEDBACK LOOP ---

  const handleFeedback = (isFraud) => {
    setLearningMode(true);
    setTimeout(() => {
      const updatedRules = rules.map(rule => {
        const wasTriggered = result.triggeredRules.some(tr => tr.id === rule.id);
        let newWeight = rule.weight;
        if (!isFraud && wasTriggered) {
          newWeight = Math.max(5, rule.weight - 5); 
        } else if (isFraud && wasTriggered) {
          newWeight = Math.min(50, rule.weight + 2);
        }
        return { ...rule, weight: newWeight };
      });
      setRules(updatedRules);
      setLearningMode(false);
      setActiveTab('dashboard'); 
    }, 1500);
  };

  const handleOverride = (newDecision) => {
    setResult(prev => ({
      ...prev,
      decision: newDecision,
      overridden: true
    }));
  };

  // --- SCENARIOS ---
  
  const loadScenario = (type) => {
    let personaKey = null;
    switch (type) {
      case 'legit':
        setTxData({
          amount: '45.50',
          currency: 'USD',
          country: 'US',
          homeCountry: 'US',
          deviceId: 'DEV-1001',
          timestamp: '14:30',
          userAvgAmount: '50.00'
        });
        setActivePersona(null);
        break;
      case 'review':
        setTxData({
          amount: '1200.00',
          currency: 'USD',
          country: 'US',
          homeCountry: 'US',
          deviceId: 'DEV-1001',
          timestamp: '02:15', 
          userAvgAmount: '100.00'
        });
        setActivePersona(null);
        break;
      case 'block':
        setTxData({
          amount: '5000.00',
          currency: 'USD',
          country: 'RU', 
          homeCountry: 'US',
          deviceId: 'UNKNOWN-X', 
          timestamp: '03:45', 
          userAvgAmount: '45.00' 
        });
        setActivePersona(null);
        break;
      case 'velocity':
        setTxData({
          amount: '10.00',
          currency: 'USD',
          country: 'US',
          homeCountry: 'US',
          deviceId: 'ATTACK-BOT', 
          timestamp: '12:00',
          userAvgAmount: '10.00'
        });
        setActivePersona(null);
        break;
      case 'persona-student':
        personaKey = 'student';
        setTxData({
          amount: '600.00', 
          currency: 'USD',
          country: 'US',
          homeCountry: 'US',
          deviceId: 'DEV-1001',
          timestamp: '14:30',
          userAvgAmount: MOCK_PERSONAS.student.avgAmount.toString()
        });
        setActivePersona('student');
        break;
      case 'persona-business':
        personaKey = 'business';
        setTxData({
          amount: '600.00', 
          currency: 'USD',
          country: 'US',
          homeCountry: 'US',
          deviceId: 'DEV-1001',
          timestamp: '14:30',
          userAvgAmount: MOCK_PERSONAS.business.avgAmount.toString()
        });
        setActivePersona('business');
        break;
       case 'persona-new':
        personaKey = 'new';
        setTxData({
          amount: '400.00',
          currency: 'USD',
          country: 'US',
          homeCountry: 'US',
          deviceId: 'DEV-NEW',
          timestamp: '10:00',
          userAvgAmount: MOCK_PERSONAS.new.avgAmount.toString()
        });
        setActivePersona('new');
        break;
      default: break;
    }
  };

  // --- RENDER HELPERS ---

  const getDecisionColor = (decision) => {
    if (decision === 'BLOCK') return 'bg-red-500 text-white';
    if (decision === 'REVIEW') return 'bg-amber-500 text-white';
    return 'bg-emerald-500 text-white';
  };

  const getScoreColor = (score) => {
    if (score > 70) return '#ef4444';
    if (score > 30) return '#f59e0b';
    return '#10b981';
  };

  return (
    <div className={`min-h-screen bg-slate-900 text-slate-100 font-sans selection:bg-indigo-500 selection:text-white flex overflow-hidden ${simulationMode ? 'border-[3px] border-red-500/50' : ''} ${incidentMode ? 'border-[3px] border-amber-500/80' : ''}`}>
      
      {/* SIDEBAR NAVIGATION */}
      <nav className="w-20 lg:w-64 bg-slate-950 border-r border-slate-800 flex flex-col justify-between shrink-0 transition-all duration-300">
        <div>
          <div className="h-16 flex items-center justify-center lg:justify-start lg:px-6 border-b border-slate-800">
            <ShieldAlert className={`h-8 w-8 ${simulationMode ? 'text-red-500 animate-pulse' : incidentMode ? 'text-amber-500 animate-pulse' : 'text-indigo-500'}`} />
            <span className="hidden lg:block ml-3 font-bold text-lg tracking-tight">Sentinel AI</span>
          </div>

          <div className="mt-8 space-y-1 px-2">
            <div className="mb-4">
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 px-2">Core Actions</div>
              <NavButton 
                active={activeTab === 'input'} 
                onClick={() => setActiveTab('input')} 
                icon={<Zap size={18} />} 
                label={`Analyze`} 
              />
              <NavButton 
                active={activeTab === 'analysis'} 
                onClick={() => setActiveTab('analysis')} 
                icon={<Activity size={18} />} 
                label="Result" 
                disabled={!result && !isAnalyzing}
              />
            </div>
            
            <div className="mb-4">
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 px-2">Monitoring</div>
              <NavButton 
                active={activeTab === 'dashboard'} 
                onClick={() => setActiveTab('dashboard')} 
                icon={<BarChart3 size={18} />} 
                label="Dashboard" 
              />
              <NavButton 
                active={activeTab === 'insights'} 
                onClick={() => setActiveTab('insights')} 
                icon={<Radar size={18} />} 
                label="Insights" 
              />
            </div>

            <div>
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 px-2">Governance</div>
              <NavButton 
                active={activeTab === 'security'} 
                onClick={() => setActiveTab('security')} 
                icon={<Lock size={18} />} 
                label="Security & Trust" 
              />
            </div>
          </div>
        </div>

        <div className="p-4 border-t border-slate-800">
          
          {/* Feature 8: Compliance Badges (Simplified Visuals) */}
          <div className="flex justify-between items-center mb-4 px-2 hidden lg:flex">
             <div className="group relative text-slate-600 hover:text-emerald-500 transition-colors cursor-help">
               <ShieldCheck size={16} />
               <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 text-[10px] bg-slate-800 px-2 py-1 rounded text-slate-300 whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none border border-slate-700">PCI-DSS Ready</span>
             </div>
             <div className="group relative text-slate-600 hover:text-blue-500 transition-colors cursor-help">
               <Award size={16} />
               <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 text-[10px] bg-slate-800 px-2 py-1 rounded text-slate-300 whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none border border-slate-700">Audit Friendly</span>
             </div>
             <div className="group relative text-slate-600 hover:text-amber-500 transition-colors cursor-help">
               <Eye size={16} />
               <span className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 text-[10px] bg-slate-800 px-2 py-1 rounded text-slate-300 whitespace-nowrap opacity-0 group-hover:opacity-100 pointer-events-none border border-slate-700">Explainable AI</span>
             </div>
          </div>

          <button 
            onClick={() => setShowAdminPanel(true)}
            className="w-full flex items-center justify-center lg:justify-start p-2 text-slate-500 hover:text-white hover:bg-slate-900 rounded-lg transition-colors"
          >
            <Settings size={18} />
            <span className="hidden lg:block ml-2 text-xs font-medium">Controls</span>
          </button>
          
          <div className="mt-3 hidden lg:block">
             <div className="flex items-center gap-2">
                <span className="relative flex h-2 w-2">
                  <span className={`absolute inline-flex h-full w-full rounded-full opacity-75 ${simulationMode ? 'bg-red-400 animate-ping' : incidentMode ? 'bg-amber-400 animate-ping' : 'bg-emerald-400 animate-ping'}`}></span>
                  <span className={`relative inline-flex rounded-full h-2 w-2 ${simulationMode ? 'bg-red-500' : incidentMode ? 'bg-amber-500' : 'bg-emerald-500'}`}></span>
                </span>
                <span className={`text-[10px] font-mono ${simulationMode ? 'text-red-400 font-bold' : incidentMode ? 'text-amber-400 font-bold' : 'text-emerald-400'}`}>
                  {simulationMode ? 'ATTACK ACTIVE' : incidentMode ? 'INCIDENT MODE' : 'SYSTEM SECURE'}
                </span>
             </div>
          </div>
        </div>
      </nav>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        
        {/* TOP BAR */}
        <header className="h-16 bg-slate-900/50 backdrop-blur border-b border-slate-800 flex items-center justify-between px-8 shrink-0 z-10">
          <div className="flex items-center text-sm text-slate-400">
            {incidentMode ? (
               <div className="flex items-center text-amber-500 font-bold animate-pulse">
                  <Siren size={16} className="mr-2" />
                  SECURITY INCIDENT IN PROGRESS - ELEVATED LOGGING
               </div>
            ) : (
               <div className="flex items-center gap-2">
                <Lock size={14} />
                <span className="text-xs font-medium tracking-wide">SECURE PROTOTYPE ENVIRONMENT</span>
               </div>
            )}
          </div>

          <div className="flex items-center gap-4">
             {/* Feature 10: Fraud Simulation Toggle */}
             <button 
               onClick={() => setSimulationMode(!simulationMode)}
               className={`hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold border transition-all ${
                 simulationMode 
                 ? 'bg-red-500/20 border-red-500 text-red-500 animate-pulse' 
                 : 'bg-slate-800 border-slate-700 text-slate-400 hover:bg-slate-700'
               }`}
             >
               <Flame size={14} />
               {simulationMode ? 'STOP SIMULATION' : 'SIMULATE ATTACK'}
             </button>

             <div className="h-8 w-8 rounded-full bg-indigo-600 flex items-center justify-center font-bold text-xs shadow-lg shadow-indigo-500/20">
               AD
             </div>
          </div>
        </header>

        {/* SCROLLABLE CONTENT */}
        <div className="flex-1 overflow-y-auto p-4 lg:p-8 relative">
          
          {/* VIEW: INPUT */}
          {activeTab === 'input' && (
            <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              
              {/* Main Form */}
              <div className="lg:col-span-2 space-y-6">
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 shadow-2xl">
                  
                  {/* Persona Selection Header */}
                  <div className="flex flex-wrap items-center justify-between mb-6 gap-4">
                    <h2 className="text-xl font-semibold flex items-center gap-2">
                      <CreditCard className="text-indigo-400" />
                      {labels.entity} Details
                    </h2>
                    
                    {/* Persona Buttons */}
                    <div className="flex bg-slate-900 rounded-lg p-1 border border-slate-800">
                      <button 
                        onClick={() => loadScenario('persona-student')}
                        className={`px-3 py-1.5 rounded text-xs font-medium flex items-center gap-2 transition-all ${activePersona === 'student' ? 'bg-emerald-600 text-white' : 'text-slate-400 hover:text-white'}`}
                      >
                        <GraduationCap size={14} /> Student
                      </button>
                      <button 
                        onClick={() => loadScenario('persona-business')}
                        className={`px-3 py-1.5 rounded text-xs font-medium flex items-center gap-2 transition-all ${activePersona === 'business' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-white'}`}
                      >
                        <Briefcase size={14} /> Exec
                      </button>
                      <button 
                        onClick={() => loadScenario('persona-new')}
                        className={`px-3 py-1.5 rounded text-xs font-medium flex items-center gap-2 transition-all ${activePersona === 'new' ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'}`}
                      >
                        <UserPlus size={14} /> New
                      </button>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <InputField label={labels.amount} value={txData.amount} onChange={e => setTxData({...txData, amount: e.target.value})} type="number" icon="$" />
                    <InputField label="Currency" value={txData.currency} onChange={e => setTxData({...txData, currency: e.target.value})} />
                    <InputField label="Timestamp (HH:MM)" value={txData.timestamp} onChange={e => setTxData({...txData, timestamp: e.target.value})} type="time" />
                    <InputField label="Device ID" value={maskValue(txData.deviceId, 'id')} onChange={e => setTxData({...txData, deviceId: e.target.value})} />
                    <InputField label={`${labels.entity} Country`} value={txData.country} onChange={e => setTxData({...txData, country: e.target.value})} />
                    <InputField label="Home Country" value={txData.homeCountry} onChange={e => setTxData({...txData, homeCountry: e.target.value})} />
                    <InputField 
                      label={`${labels.user} Avg Amount (Baseline)`} 
                      value={txData.userAvgAmount} 
                      onChange={e => setTxData({...txData, userAvgAmount: e.target.value})} 
                      icon="$" 
                      readOnly={!!activePersona} 
                      highlight={!!activePersona}
                    />
                  </div>
                  
                  {activePersona && (
                    <div className="mt-4 text-xs text-indigo-300 flex items-center gap-2 bg-indigo-500/10 p-2 rounded border border-indigo-500/20">
                      <UserCheck size={14} />
                      User Baseline Loaded: Comparing against {MOCK_PERSONAS[activePersona].type} profile history.
                    </div>
                  )}

                  <div className="mt-8 pt-6 border-t border-slate-800 flex justify-end">
                    <button 
                      onClick={analyzeTransaction}
                      className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-lg font-semibold flex items-center gap-2 transition-all shadow-lg shadow-indigo-500/20 active:scale-95"
                    >
                      <Search size={18} />
                      Analyze Risk
                    </button>
                  </div>
                </div>

                {/* Simplified Trust Statement - Demo Polish */}
                <div className="text-center text-slate-500 text-xs italic opacity-70">
                   “This prototype demonstrates how fraud detection systems work in the real world — simply and transparently.”
                </div>
              </div>

              {/* Demo Sidebar */}
              <div className="space-y-6">
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-6">
                  <h3 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">Quick Scenarios</h3>
                  <div className="space-y-3">
                    <DemoButton 
                      title="Normal Grocery" 
                      desc="Low amount, local, day time"
                      color="hover:border-emerald-500/50 hover:bg-emerald-500/5"
                      onClick={() => loadScenario('legit')} 
                    />
                    <DemoButton 
                      title="Night Hospital Bill" 
                      desc="High amount, local, night time"
                      color="hover:border-amber-500/50 hover:bg-amber-500/5"
                      onClick={() => loadScenario('review')} 
                    />
                    <DemoButton 
                      title="Overseas Attack" 
                      desc="Huge amount, new device, foreign IP"
                      color="hover:border-red-500/50 hover:bg-red-500/5"
                      onClick={() => loadScenario('block')} 
                    />
                    <DemoButton 
                      title="Velocity Bot" 
                      desc="Rapid low-value transactions"
                      color="hover:border-purple-500/50 hover:bg-purple-500/5"
                      onClick={() => loadScenario('velocity')} 
                    />
                  </div>
                </div>
                
                <div className="bg-gradient-to-br from-indigo-900/20 to-slate-900 border border-indigo-500/20 rounded-xl p-6">
                  <h3 className="text-sm font-semibold text-indigo-400 mb-2">System Rules Active</h3>
                  <div className="flex flex-wrap gap-2">
                    {rules.map(r => (
                      <span key={r.id} className="text-xs bg-slate-900 border border-slate-700 px-2 py-1 rounded text-slate-300">
                        {r.name}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

            </div>
          )}

          {/* VIEW: ANALYSIS */}
          {activeTab === 'analysis' && (
            <div className={`max-w-6xl mx-auto animate-in zoom-in-95 duration-300 grid ${showExplainPanel ? 'grid-cols-3' : 'grid-cols-1'} gap-6 transition-all`}>
              
              <div className={`${showExplainPanel ? 'col-span-2' : 'col-span-1'}`}>
                {isAnalyzing ? (
                  <div className="flex flex-col items-center justify-center h-96">
                    <div className="relative">
                      <div className="h-24 w-24 rounded-full border-t-4 border-b-4 border-indigo-500 animate-spin"></div>
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Shield className="h-8 w-8 text-indigo-500 animate-pulse" />
                      </div>
                    </div>
                    <h2 className="mt-8 text-2xl font-light text-slate-300">Running Fraud Heuristics...</h2>
                    <div className="mt-2 text-slate-500 font-mono text-sm">Checking {rules.length} active rulesets</div>
                  </div>
                ) : result ? (
                  <>
                    {/* Result Header */}
                    <div className="flex items-center justify-between mb-8">
                      <button onClick={() => setActiveTab('input')} className="flex items-center text-slate-400 hover:text-white transition-colors">
                        <ArrowRight className="rotate-180 mr-2" size={18} /> Back to Input
                      </button>
                      <div className="flex items-center gap-4">
                          {/* Feature 7: Decision Latency */}
                          <div className="hidden md:flex items-center gap-1.5 bg-slate-800/50 px-3 py-1 rounded-full border border-slate-700">
                             <Timer size={14} className="text-slate-400" />
                             <span className="text-xs text-slate-400 font-mono">Processed in {result.latency}ms</span>
                          </div>

                          <div className="flex items-center gap-2 bg-slate-800 px-3 py-1 rounded-full border border-slate-700">
                             <UserCheck size={14} className="text-emerald-400" />
                             <span className="text-xs text-slate-300">Trust Score: <span className="font-bold text-white">{result.trustScore}/100</span></span>
                          </div>
                          
                          {/* Feature 6: Risk Drift */}
                          <div className="flex items-center gap-1 text-xs">
                             <span className="text-slate-500 hidden md:inline">Trend:</span>
                             {result.riskDrift === 'up' ? (
                                <span className="flex items-center text-red-400"><TrendingUp size={14}/> Risk ↑</span>
                             ) : (
                                <span className="flex items-center text-emerald-400"><TrendingDown size={14}/> Risk ↓</span>
                             )}
                          </div>
                          
                          <span className="text-slate-500 font-mono text-sm hidden md:inline">ID: {result.id}</span>
                      </div>
                    </div>

                    {/* Main Score Card */}
                    <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl mb-8 relative">
                      {result.overridden && (
                         <div className="absolute top-4 right-4 bg-amber-500/20 text-amber-500 px-3 py-1 rounded border border-amber-500/50 text-xs font-bold z-10">
                           ⚠️ MANUAL OVERRIDE
                         </div>
                      )}
                      
                      <div className="p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                        
                        {/* Left: Score Gauge */}
                        <div className="flex flex-col items-center justify-center text-center">
                          <div className="relative h-48 w-48 mb-6">
                            <svg className="h-full w-full -rotate-90" viewBox="0 0 100 100">
                              <circle className="text-slate-800 stroke-current" strokeWidth="8" cx="50" cy="50" r="40" fill="transparent"></circle>
                              <circle 
                                  className="transition-all duration-1000 ease-out stroke-current" 
                                  style={{ color: getScoreColor(result.score) }}
                                  strokeWidth="8" 
                                  strokeDasharray={`${result.score * 2.51} 251`} 
                                  strokeLinecap="round" 
                                  cx="50" cy="50" r="40" 
                                  fill="transparent"
                              ></circle>
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                              <span className="text-5xl font-bold text-white">{result.score}</span>
                              <span className="text-xs text-slate-400 uppercase tracking-widest mt-1">Risk Score</span>
                            </div>
                          </div>
                          <div className={`px-6 py-2 rounded-full font-bold text-lg tracking-widest ${getDecisionColor(result.decision)}`}>
                            {result.decision}
                          </div>
                          <div className={`mt-3 text-xs font-medium flex items-center gap-1 ${getConfidenceLevel(result.triggeredRules.length).color}`}>
                              <Eye size={12} />
                              {getConfidenceLevel(result.triggeredRules.length).label}
                          </div>
                          
                          {/* Feature 12: Explainability Score */}
                          <div className="mt-2 text-[10px] text-slate-500 flex items-center gap-1">
                             <FileText size={10} /> Explainability Coverage: 100%
                          </div>
                        </div>

                        {/* Right: Breakdown */}
                        <div>
                          <div className="mb-6 bg-slate-900/50 border border-slate-800 rounded-lg p-4">
                             <div className="flex items-center justify-between mb-2">
                                <h4 className="text-sm font-semibold text-indigo-400 flex items-center gap-2">
                                  <User size={14} /> User Behavior Baseline
                                </h4>
                                {result.persona ? (
                                   <span className="text-[10px] uppercase bg-slate-800 px-2 py-0.5 rounded text-slate-400">{result.persona.tier}</span>
                                ) : (
                                   <span className="text-[10px] uppercase bg-slate-800 px-2 py-0.5 rounded text-slate-400">Legacy Profile</span>
                                )}
                             </div>
                             
                             {/* Feature 14: Multi-Account Link */}
                             <div className="flex items-center gap-2 mb-3 text-xs text-slate-500 bg-slate-900 px-2 py-1 rounded border border-slate-800/50 w-fit">
                                <LinkIcon size={12} />
                                <span>Linked Accounts: 0 detected</span>
                             </div>

                             {result.persona && result.persona.id.includes('NEW') ? (
                                <div className="flex items-center gap-2 text-xs text-amber-400">
                                   <Activity size={12} />
                                   Baseline building in progress (Cold Start)
                                </div>
                             ) : (
                               <div className="grid grid-cols-2 gap-4 text-xs">
                                  <div>
                                     <span className="block text-slate-500">Avg Transaction</span>
                                     <span className="block text-slate-200 font-mono">${result.data.userAvgAmount}</span>
                                  </div>
                                  <div>
                                     <span className="block text-slate-500">Typical Max</span>
                                     <span className="block text-slate-200 font-mono">
                                       ${result.persona ? result.persona.typicalMax : (parseFloat(result.data.userAvgAmount) * 3)}
                                     </span>
                                  </div>
                               </div>
                             )}
                          </div>

                          <div className="flex justify-between items-center mb-6 border-b border-slate-800 pb-2">
                             <h3 className="text-xl font-semibold">Analysis Breakdown</h3>
                             <button 
                                onClick={() => setShowExplainPanel(!showExplainPanel)}
                                className={`text-xs flex items-center gap-1 border border-indigo-500/30 px-2 py-1 rounded transition-colors ${showExplainPanel ? 'bg-indigo-600 text-white' : 'text-indigo-400 hover:bg-indigo-600/10'}`}
                             >
                                <Lightbulb size={12} /> Explain Why
                             </button>
                          </div>
                          
                          {result.triggeredRules.length === 0 ? (
                            <div className="flex items-center gap-3 text-emerald-400 bg-emerald-400/10 p-4 rounded-lg">
                              <CheckCircle size={24} />
                              <div>
                                <p className="font-semibold">No Flags Detected</p>
                                <p className="text-sm text-emerald-400/70">{labels.entity} is consistent with user history.</p>
                              </div>
                            </div>
                          ) : (
                            <div className="space-y-3">
                              {result.triggeredRules.map(rule => (
                                <div key={rule.id} className="flex items-start gap-3 bg-slate-900 p-3 rounded-lg border border-slate-800">
                                  <AlertTriangle size={18} className="text-amber-500 mt-0.5 shrink-0" />
                                  <div className="w-full">
                                    <div className="flex items-center justify-between w-full">
                                      <span className="text-slate-200 font-medium">{rule.name}</span>
                                      <div className="flex items-center gap-2">
                                        {/* Feature 9: Alert Severity */}
                                        <span className={`text-[10px] font-bold px-1.5 rounded ${
                                           getSeverity(rule.weight) === 'CRITICAL' ? 'bg-red-500/20 text-red-500' : 
                                           getSeverity(rule.weight) === 'MEDIUM' ? 'bg-amber-500/20 text-amber-500' : 
                                           'bg-blue-500/20 text-blue-500'
                                        }`}>
                                           {getSeverity(rule.weight)}
                                        </span>
                                        <span className="text-xs font-mono text-red-400">+{rule.weight} PTS</span>
                                      </div>
                                    </div>
                                    <p className="text-xs text-slate-500 mt-1">{rule.description}</p>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                          
                          <div className="mt-6 pt-4 border-t border-slate-800 space-y-2">
                            <p className="text-slate-400 text-sm">
                              <span className="text-indigo-400 font-semibold">Summary: </span>
                              {result.triggeredRules.length > 0 
                                ? `${labels.entity} flagged due to ${result.triggeredRules.map(r => r.name.toLowerCase()).join(', ')}.`
                                : "All verification checks passed successfully."}
                            </p>
                            {/* Feature 15: System Confidence Statement */}
                            <p className="text-[10px] text-slate-500 italic">
                               * This decision is based on {rules.length} independent risk signals detected in real-time.
                            </p>
                          </div>

                        </div>
                      </div>
                    </div>

                    {/* NEW: Extra Analysis Details Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                        {/* Feature 3 & 4: Context & Friction Panel */}
                        <div className="bg-slate-950 border border-slate-800 rounded-xl p-6">
                           <h4 className="text-sm font-semibold text-slate-400 uppercase mb-4 flex items-center gap-2">
                              <Tag size={16} /> Transaction Context
                           </h4>
                           <div className="flex flex-wrap gap-2 mb-6">
                              {getContextTags(result.data, result.score).map((tag, i) => (
                                 <span key={i} className="text-xs bg-slate-800 border border-slate-700 px-2 py-1 rounded-full text-slate-300">
                                    {tag}
                                 </span>
                              ))}
                              {getContextTags(result.data, result.score).length === 0 && <span className="text-xs text-slate-500 italic">No specific context tags applied.</span>}
                           </div>
                           
                           <div className="bg-slate-900 rounded-lg p-3 border border-slate-800">
                              <div className="flex items-center justify-between mb-1">
                                 <span className="text-xs text-slate-400 font-semibold uppercase">Proposed Friction</span>
                                 <span className="text-xs text-indigo-400 font-mono">{getFrictionLevel(result.score).level} LEVEL</span>
                              </div>
                              <div className="flex items-center gap-2 text-sm text-slate-200">
                                 <ShieldQuestion size={16} className="text-indigo-500" />
                                 {getFrictionLevel(result.score).action}
                              </div>
                           </div>
                        </div>

                        {/* Feature 2: Decision Override Panel */}
                        <div className="bg-slate-950 border border-slate-800 rounded-xl p-6">
                           <h4 className="text-sm font-semibold text-slate-400 uppercase mb-4 flex items-center gap-2">
                              <Sliders size={16} /> Human Override
                           </h4>
                           {result.overridden ? (
                              <div className="text-center py-4">
                                 <div className="text-amber-500 font-bold mb-1">DECISION OVERRIDDEN</div>
                                 <div className="text-xs text-slate-500">
                                    Changed from {result.originalDecision} to {result.decision} by Admin.
                                 </div>
                              </div>
                           ) : (
                              <div className="grid grid-cols-3 gap-3">
                                 <button onClick={() => handleOverride('ALLOW')} disabled={result.decision === 'ALLOW'} className="p-2 border border-slate-700 hover:border-emerald-500 hover:text-emerald-500 rounded text-xs font-bold transition-all disabled:opacity-30">FORCE ALLOW</button>
                                 <button onClick={() => handleOverride('REVIEW')} disabled={result.decision === 'REVIEW'} className="p-2 border border-slate-700 hover:border-amber-500 hover:text-amber-500 rounded text-xs font-bold transition-all disabled:opacity-30">FORCE REVIEW</button>
                                 <button onClick={() => handleOverride('BLOCK')} disabled={result.decision === 'BLOCK'} className="p-2 border border-slate-700 hover:border-red-500 hover:text-red-500 rounded text-xs font-bold transition-all disabled:opacity-30">FORCE BLOCK</button>
                              </div>
                           )}
                           <p className="text-[10px] text-slate-500 mt-4 text-center">
                              Overrides are logged for audit compliance.
                           </p>
                        </div>
                    </div>

                    {/* Feedback Loop */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="bg-slate-950 border border-slate-800 rounded-xl p-6">
                        <div className="flex justify-between items-start mb-4">
                           <h4 className="text-sm font-semibold text-slate-400 uppercase">Human Feedback Loop</h4>
                           {/* Feature 11: Confidence Decay Visual */}
                           <span className="text-[10px] text-amber-500/80 flex items-center gap-1 bg-amber-500/10 px-1.5 py-0.5 rounded">
                              <ZapOff size={10} /> Confidence decay: -2%
                           </span>
                        </div>
                        <p className="text-sm text-slate-500 mb-6">
                          Is this decision correct? Your feedback will adjust the weights of the neural engine in real-time.
                        </p>
                        <div className="flex gap-4">
                          <button 
                            onClick={() => handleFeedback(false)}
                            className="flex-1 bg-slate-800 hover:bg-emerald-500/20 hover:text-emerald-400 hover:border-emerald-500/50 border border-slate-700 text-slate-300 py-3 rounded-lg flex items-center justify-center gap-2 transition-all"
                          >
                            <CheckCircle size={18} />
                            Mark Legitimate
                          </button>
                          <button 
                            onClick={() => handleFeedback(true)}
                            className="flex-1 bg-slate-800 hover:bg-red-500/20 hover:text-red-400 hover:border-red-500/50 border border-slate-700 text-slate-300 py-3 rounded-lg flex items-center justify-center gap-2 transition-all"
                          >
                            <XCircle size={18} />
                            Confirm Fraud
                          </button>
                        </div>
                      </div>

                      {/* Weight Visualization (Learning) */}
                      <div className="bg-slate-900 border border-slate-800 rounded-xl p-6 relative overflow-hidden">
                        {learningMode && (
                          <div className="absolute inset-0 bg-slate-950/90 z-10 flex flex-col items-center justify-center animate-in fade-in duration-300">
                            <RefreshCw className="h-8 w-8 text-indigo-500 animate-spin mb-3" />
                            <span className="text-indigo-400 font-mono text-sm">Optimizing Weights...</span>
                          </div>
                        )}
                        <h4 className="text-sm font-semibold text-slate-400 uppercase mb-4">Engine Weights</h4>
                        <div className="space-y-2">
                          {rules.map(r => (
                            <div key={r.id} className="flex items-center gap-2 text-xs">
                              <div className="w-24 text-slate-400 truncate">{r.name}</div>
                              <div className="flex-1 h-1.5 bg-slate-800 rounded-full overflow-hidden">
                                <div className="h-full bg-indigo-500 transition-all duration-500" style={{ width: `${(r.weight / 50) * 100}%` }}></div>
                              </div>
                              <div className="w-8 text-right font-mono text-slate-500">{r.weight}</div>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </>
                ) : null}
              </div>

              {/* Feature 1: Explainability Panel (Right Side) */}
              {showExplainPanel && result && (
                 <div className="col-span-1 bg-slate-950 border border-slate-800 rounded-2xl p-6 animate-in slide-in-from-right-10 shadow-2xl h-fit">
                    <div className="flex items-center gap-2 mb-6 border-b border-slate-800 pb-4">
                       <HelpCircle className="text-indigo-400" size={20} />
                       <h3 className="font-semibold text-lg">Why was this flagged?</h3>
                    </div>
                    
                    <div className="space-y-6">
                       {result.triggeredRules.length === 0 ? (
                          <p className="text-slate-400 text-sm">No anomalous patterns were detected. This transaction matches the user's typical behavior profile.</p>
                       ) : (
                          result.triggeredRules.map(rule => (
                             <div key={rule.id} className="bg-slate-900/50 p-4 rounded-lg border border-slate-800/50">
                                <div className="flex justify-between items-center mb-2">
                                   <span className="font-medium text-slate-200 text-sm">{rule.name}</span>
                                   <span className="text-xs bg-red-500/20 text-red-400 px-2 py-0.5 rounded font-mono">+{rule.weight}</span>
                                </div>
                                <p className="text-xs text-slate-400 leading-relaxed">
                                   {rule.id === 'velocity' && "We noticed multiple transactions in a very short timeframe. This is often a sign of a bot attack."}
                                   {rule.id === 'amount' && `The amount is significantly higher (>500%) than THIS user's specific spending history ($${result.data.userAvgAmount}).`}
                                   {rule.id === 'device' && "This device ID has never been associated with this account before."}
                                   {rule.id === 'location' && "The transaction originated from a country different than the user's registered home address."}
                                   {rule.id === 'time' && "The transaction occurred during hours usually associated with lower activity and higher fraud rates (12AM-5AM)."}
                                </p>
                             </div>
                          ))
                       )}
                       
                       <div className="mt-4 p-3 bg-indigo-500/10 border border-indigo-500/20 rounded-lg">
                          <p className="text-[10px] text-indigo-300 uppercase font-bold mb-1">Impact Analysis</p>
                          <p className="text-xs text-slate-400">
                             These combined factors contribute to a <span className="text-white font-medium">{result.score}% probability</span> of fraud. 
                             The Trust Score ({result.trustScore}) is based on this specific user's lifetime behavior.
                          </p>
                       </div>
                    </div>
                 </div>
              )}

            </div>
          )}

          {/* VIEW: DASHBOARD */}
          {activeTab === 'dashboard' && (
            <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
              
              {/* Stats Row */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                <StatCard 
                  title="Total Analyzed" 
                  value={history.length} 
                  icon={<Activity className="text-blue-500" />} 
                  change="+12%" 
                />
                <StatCard 
                  title="Fraud Blocked" 
                  value={history.filter(h => h.decision === 'BLOCK').length} 
                  icon={<ShieldAlert className="text-red-500" />} 
                  change="+4%" 
                />
                <StatCard 
                  title="Avg Risk Score" 
                  value={Math.round(history.reduce((a, b) => a + b.score, 0) / history.length) || 0}
                  icon={<TrendingUp className="text-amber-500" />} 
                  change="-2%" 
                />
                <StatCard 
                  title="Active Rules" 
                  value={rules.length} 
                  icon={<Server className="text-emerald-500" />} 
                  change="Stable" 
                />
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                
                {/* Chart: Risk Distribution */}
                <div className="lg:col-span-2 bg-slate-950 border border-slate-800 rounded-xl p-6 shadow-xl">
                  <h3 className="text-lg font-semibold mb-6">Risk Score Distribution</h3>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={history.slice().reverse()}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                        <XAxis dataKey="id" tick={{fontSize: 10, fill: '#64748b'}} interval={0} />
                        <YAxis tick={{fontSize: 10, fill: '#64748b'}} />
                        <Tooltip 
                          contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }}
                          cursor={{ fill: '#1e293b', opacity: 0.4 }}
                        />
                        <Bar dataKey="score" fill="#6366f1" radius={[4, 4, 0, 0]}>
                           {history.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={getScoreColor(entry.score)} />
                           ))}
                        </Bar>
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Chart: Decision Pie */}
                <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 shadow-xl flex flex-col items-center justify-center">
                   <h3 className="text-lg font-semibold mb-4 w-full text-left">Decision Ratio</h3>
                   <div className="h-48 w-full">
                     <ResponsiveContainer width="100%" height="100%">
                       <PieChart>
                         <Pie
                           data={[
                             { name: 'Allow', value: history.filter(h => h.decision === 'ALLOW').length, color: '#10b981' },
                             { name: 'Review', value: history.filter(h => h.decision === 'REVIEW').length, color: '#f59e0b' },
                             { name: 'Block', value: history.filter(h => h.decision === 'BLOCK').length, color: '#ef4444' },
                           ]}
                           innerRadius={60}
                           outerRadius={80}
                           paddingAngle={5}
                           dataKey="value"
                         >
                           {[
                             { name: 'Allow', color: '#10b981' },
                             { name: 'Review', color: '#f59e0b' },
                             { name: 'Block', color: '#ef4444' },
                           ].map((entry, index) => (
                             <Cell key={`cell-${index}`} fill={entry.color} />
                           ))}
                         </Pie>
                         <Tooltip />
                       </PieChart>
                     </ResponsiveContainer>
                   </div>
                   <div className="flex gap-4 mt-4">
                      <div className="flex items-center gap-1 text-xs"><div className="w-2 h-2 rounded-full bg-emerald-500"></div> Allow</div>
                      <div className="flex items-center gap-1 text-xs"><div className="w-2 h-2 rounded-full bg-amber-500"></div> Review</div>
                      <div className="flex items-center gap-1 text-xs"><div className="w-2 h-2 rounded-full bg-red-500"></div> Block</div>
                   </div>
                </div>

              </div>

              {/* Feature 1: Risk Heatmap (Mocked) */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 shadow-xl">
                 <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                    <Flame className="text-orange-500" size={20} /> Temporal Risk Heatmap
                 </h3>
                 <div className="grid grid-cols-12 gap-1 h-24 w-full">
                    {HEATMAP_DATA.map((point) => (
                       <div 
                         key={point.hour} 
                         className="rounded flex items-end justify-center relative group"
                         style={{ 
                           backgroundColor: point.risk > 70 ? '#ef4444' : point.risk > 30 ? '#f59e0b' : '#10b981',
                           opacity: 0.2 + (point.volume / 60)
                         }}
                       >
                         <div className="h-full w-full absolute opacity-0 group-hover:opacity-100 bg-slate-900/90 text-[10px] text-white flex items-center justify-center pointer-events-none border border-slate-700 rounded z-10 transition-opacity">
                            {point.hour}:00 - Risk {point.risk}
                         </div>
                       </div>
                    ))}
                 </div>
                 <div className="flex justify-between text-xs text-slate-500 mt-2 font-mono">
                    <span>00:00</span>
                    <span>12:00</span>
                    <span>23:59</span>
                 </div>
              </div>

              {/* Transactions Table */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
                 <div className="p-6 border-b border-slate-800 flex justify-between items-center">
                    <h3 className="text-lg font-semibold">Recent Transactions</h3>
                    <button className="text-xs text-indigo-400 hover:text-indigo-300">Export CSV</button>
                 </div>
                 <div className="overflow-x-auto">
                   <table className="w-full text-left text-sm text-slate-400">
                     <thead className="bg-slate-900 text-slate-200 uppercase text-xs font-semibold">
                       <tr>
                         <th className="px-6 py-4">ID</th>
                         <th className="px-6 py-4">Time</th>
                         <th className="px-6 py-4">Amount</th>
                         <th className="px-6 py-4">Country</th>
                         <th className="px-6 py-4">Score</th>
                         <th className="px-6 py-4">Status</th>
                       </tr>
                     </thead>
                     <tbody className="divide-y divide-slate-800">
                       {history.map((txn) => (
                         <tr key={txn.id} className="hover:bg-slate-900/50 transition-colors">
                           <td className="px-6 py-4 font-mono text-slate-300">{maskValue(txn.id, 'id')}</td>
                           <td className="px-6 py-4">{txn.date} {txn.time}</td>
                           <td className="px-6 py-4 text-slate-200 font-medium">${txn.amount}</td>
                           <td className="px-6 py-4">{txn.country}</td>
                           <td className="px-6 py-4">
                             <span style={{ color: getScoreColor(txn.score) }} className="font-bold">{txn.score}</span>
                           </td>
                           <td className="px-6 py-4">
                             <span className={`px-2 py-1 rounded text-xs font-bold ${
                               txn.decision === 'BLOCK' ? 'bg-red-500/10 text-red-500' :
                               txn.decision === 'REVIEW' ? 'bg-amber-500/10 text-amber-500' :
                               'bg-emerald-500/10 text-emerald-500'
                             }`}>
                               {txn.decision}
                             </span>
                           </td>
                         </tr>
                       ))}
                     </tbody>
                   </table>
                 </div>
              </div>

            </div>
          )}

          {/* Feature 5: Timeline View (Tab) */}
          {activeTab === 'timeline' && (
             <div className="max-w-6xl mx-auto bg-slate-950 border border-slate-800 rounded-xl p-8 shadow-xl animate-in fade-in slide-in-from-bottom-4">
                <h3 className="text-xl font-semibold mb-8 flex items-center gap-2">
                   <LayoutList className="text-indigo-400" /> Transaction Timeline
                </h3>
                <div className="relative border-l-2 border-slate-800 ml-4 space-y-8">
                   {history.slice(0, 10).map((txn, idx) => (
                      <div key={txn.id} className="relative pl-8">
                         {/* Dot */}
                         <div className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 border-slate-900 ${
                            txn.decision === 'BLOCK' ? 'bg-red-500' :
                            txn.decision === 'REVIEW' ? 'bg-amber-500' :
                            'bg-emerald-500'
                         }`}></div>
                         
                         {/* Card */}
                         <div className="bg-slate-900 border border-slate-800 rounded-lg p-4 hover:border-slate-700 transition-colors">
                            <div className="flex justify-between items-start">
                               <div>
                                  <span className="font-mono text-xs text-slate-500 block mb-1">{txn.date} • {txn.time}</span>
                                  <span className="font-semibold text-slate-200 text-lg">{maskValue(txn.id, 'id')}</span>
                                  <div className="text-sm text-slate-400 mt-1">
                                     ${txn.amount} in {txn.country}
                                  </div>
                               </div>
                               <div className="text-right">
                                  <div className={`text-xs font-bold px-2 py-1 rounded mb-1 inline-block ${
                                     txn.decision === 'BLOCK' ? 'bg-red-500/10 text-red-500' :
                                     txn.decision === 'REVIEW' ? 'bg-amber-500/10 text-amber-500' :
                                     'bg-emerald-500/10 text-emerald-500'
                                  }`}>
                                     {txn.decision}
                                  </div>
                                  <div className="text-xs text-slate-500 font-mono">Risk: {txn.score}</div>
                               </div>
                            </div>
                         </div>
                      </div>
                   ))}
                </div>
             </div>
          )}

          {/* SYSTEM INSIGHTS TAB */}
          {activeTab === 'insights' && (
            <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4">
               
               {/* Header & Drift Indicator */}
               <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-3 flex items-center justify-between text-amber-200 text-xs px-4">
                  <div className="flex items-center gap-2">
                     <AlertOctagon size={16} />
                     <span className="font-semibold">System Drift Alert:</span> Risk patterns are changing — monitoring recommended.
                  </div>
                  <button className="underline opacity-70 hover:opacity-100">View Report</button>
               </div>

               <div className="flex flex-col md:flex-row justify-between items-end mb-6">
                  <div>
                    <h2 className="text-2xl font-light text-white mb-1 flex items-center gap-2">
                       <Radar className="text-indigo-500" /> System Insights & Monitoring
                    </h2>
                    <p className="text-slate-400 text-sm italic">
                       Detection alone is not enough. These metrics help us continuously measure accuracy, user impact, and system effectiveness.
                    </p>
                  </div>
               </div>

               {/* Row 1: Health & Top Level Metrics */}
               <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                   <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl">
                      <div className="text-xs text-slate-500 mb-1 flex items-center gap-1"><Cpu size={12}/> AVG LATENCY</div>
                      <div className="text-xl font-mono text-white">124<span className="text-xs text-slate-600">ms</span></div>
                      <div className="h-1 w-full bg-slate-800 mt-2 rounded-full overflow-hidden"><div className="h-full w-3/4 bg-emerald-500"></div></div>
                   </div>
                   <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl">
                      <div className="text-xs text-slate-500 mb-1 flex items-center gap-1"><Activity size={12}/> UPTIME</div>
                      <div className="text-xl font-mono text-white">99.99<span className="text-xs text-slate-600">%</span></div>
                      <div className="h-1 w-full bg-slate-800 mt-2 rounded-full overflow-hidden"><div className="h-full w-full bg-emerald-500"></div></div>
                   </div>
                   <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl md:col-span-3 flex items-center justify-between px-8 relative overflow-hidden group">
                      <div className="z-10">
                         <div className="text-xs text-slate-500 mb-1 flex items-center gap-1"><Target size={12}/> FRAUD CATCH RATE (SIMULATED)</div>
                         <div className="text-3xl font-bold text-white flex items-end gap-2">
                            94.2% <span className="text-xs text-emerald-400 font-normal mb-1 flex items-center gap-1"><TrendingUp size={10} /> +2.1%</span>
                         </div>
                      </div>
                      <div className="z-10 text-right">
                         <div className="text-xs text-slate-500 mb-1">FALSE POSITIVE RATE</div>
                         <div className="text-xl font-bold text-slate-200">1.2%</div>
                      </div>
                      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-indigo-500/10 to-transparent"></div>
                   </div>
               </div>

               {/* Row 2: Charts Area */}
               <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Risk Score Distribution Over Time */}
                  <div className="lg:col-span-2 bg-slate-950 border border-slate-800 rounded-xl p-6 shadow-lg">
                     <h3 className="text-sm font-semibold text-slate-400 mb-6 flex items-center gap-2">
                        <TrendingUp size={16} /> Risk Score Distribution (Last 6 Hours)
                     </h3>
                     <div className="h-64 w-full">
                       <ResponsiveContainer width="100%" height="100%">
                         <AreaChart data={INSIGHTS_TREND_DATA}>
                           <defs>
                             <linearGradient id="colorHigh" x1="0" y1="0" x2="0" y2="1">
                               <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                               <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                             </linearGradient>
                             <linearGradient id="colorLow" x1="0" y1="0" x2="0" y2="1">
                               <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                               <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                             </linearGradient>
                           </defs>
                           <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                           <XAxis dataKey="time" tick={{fontSize: 10, fill: '#64748b'}} />
                           <YAxis tick={{fontSize: 10, fill: '#64748b'}} />
                           <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#1e293b', color: '#f8fafc' }} />
                           <Area type="monotone" dataKey="high" stackId="1" stroke="#ef4444" fill="url(#colorHigh)" />
                           <Area type="monotone" dataKey="med" stackId="1" stroke="#f59e0b" fill="#f59e0b" fillOpacity={0.6} />
                           <Area type="monotone" dataKey="low" stackId="1" stroke="#10b981" fill="url(#colorLow)" />
                         </AreaChart>
                       </ResponsiveContainer>
                     </div>
                  </div>

                  {/* Feedback Impact & User Metrics */}
                  <div className="space-y-4">
                     {/* Feedback Impact */}
                     <div className="bg-slate-950 border border-slate-800 rounded-xl p-6">
                        <h3 className="text-sm font-semibold text-slate-400 mb-4 flex items-center gap-2">
                           <GitCommit size={16} /> Feedback Loop Impact
                        </h3>
                        <div className="flex items-center justify-between mb-2">
                           <span className="text-xs text-slate-500">Before Feedback</span>
                           <span className="text-xs text-slate-400 font-mono">88.5% Accuracy</span>
                        </div>
                        <div className="w-full bg-slate-800 h-2 rounded-full mb-4">
                           <div className="bg-slate-500 h-2 rounded-full" style={{ width: '88.5%' }}></div>
                        </div>
                        <div className="flex items-center justify-between mb-2">
                           <span className="text-xs text-emerald-400 font-bold">After Feedback</span>
                           <span className="text-xs text-emerald-400 font-mono">94.2% Accuracy</span>
                        </div>
                        <div className="w-full bg-slate-800 h-2 rounded-full">
                           <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '94.2%' }}></div>
                        </div>
                        <p className="text-[10px] text-slate-500 mt-4 italic">
                           "System accuracy improved after learning from 24 recent feedback points."
                        </p>
                     </div>

                     {/* User Impact */}
                     <div className="bg-slate-950 border border-slate-800 rounded-xl p-6">
                        <h3 className="text-sm font-semibold text-slate-400 mb-3 flex items-center gap-2">
                           <User size={16} /> User Friction Impact
                        </h3>
                        <div className="space-y-3">
                           <div className="flex justify-between items-center text-xs">
                              <span className="text-slate-300">Auto-Approval Rate</span>
                              <span className="text-emerald-400 font-mono">76%</span>
                           </div>
                           <div className="flex justify-between items-center text-xs">
                              <span className="text-slate-300">Reduction in Reviews</span>
                              <span className="text-emerald-400 font-mono">-12%</span>
                           </div>
                           <div className="flex justify-between items-center text-xs">
                              <span className="text-slate-300">High-Trust Pass</span>
                              <span className="text-indigo-400 font-mono">99.1%</span>
                           </div>
                        </div>
                     </div>
                  </div>
               </div>

               {/* Row 3: Rule Performance Table */}
               <div className="bg-slate-950 border border-slate-800 rounded-xl overflow-hidden shadow-xl">
                 <div className="p-4 border-b border-slate-800">
                    <h3 className="text-sm font-semibold text-slate-200">Rule Performance Analytics (Read-Only)</h3>
                 </div>
                 <table className="w-full text-left text-xs text-slate-400">
                   <thead className="bg-slate-900 text-slate-500 uppercase font-semibold">
                     <tr>
                       <th className="px-6 py-3">Rule Name</th>
                       <th className="px-6 py-3">Trigger Frequency</th>
                       <th className="px-6 py-3">Confirmed Fraud %</th>
                       <th className="px-6 py-3">Status</th>
                     </tr>
                   </thead>
                   <tbody className="divide-y divide-slate-800">
                     {RULE_PERFORMANCE_DATA.map((rule, idx) => (
                       <tr key={idx} className="hover:bg-slate-900/50">
                         <td className="px-6 py-3 font-medium text-slate-300">{rule.name}</td>
                         <td className="px-6 py-3">{rule.triggerFreq}</td>
                         <td className="px-6 py-3">
                            <div className="flex items-center gap-2">
                               <div className="w-16 bg-slate-800 h-1.5 rounded-full overflow-hidden">
                                  <div className="bg-indigo-500 h-full" style={{ width: rule.fraudRate }}></div>
                               </div>
                               <span className="font-mono text-slate-400">{rule.fraudRate}</span>
                            </div>
                         </td>
                         <td className="px-6 py-3">
                            <span className="bg-emerald-500/10 text-emerald-500 px-2 py-0.5 rounded text-[10px] font-bold">ACTIVE</span>
                         </td>
                       </tr>
                     ))}
                   </tbody>
                 </table>
               </div>
            </div>
          )}
          
          {/* NEW: SECURITY & TRUST TAB */}
          {activeTab === 'security' && (
            <div className="max-w-6xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-4">
              
              <div className="flex flex-col md:flex-row justify-between items-end mb-6">
                <div>
                   <h2 className="text-2xl font-light text-white mb-1 flex items-center gap-2">
                      <Lock className="text-indigo-500" /> Security, Privacy & Trust
                   </h2>
                   <p className="text-slate-400 text-sm italic">
                      This system prioritizes security, privacy, explainability, and human oversight.
                   </p>
                </div>
                
                {/* Feature 2: Role Based Access Toggle */}
                <div className="bg-slate-900 border border-slate-800 p-1 rounded-lg flex items-center gap-1">
                   <div className="text-[10px] text-slate-500 px-2 font-bold uppercase">View As:</div>
                   {['Admin', 'Analyst', 'Auditor'].map(role => (
                      <button 
                         key={role}
                         onClick={() => setActiveRole(role)}
                         className={`px-3 py-1.5 rounded text-xs font-medium transition-all ${activeRole === role ? 'bg-indigo-600 text-white shadow-md' : 'text-slate-400 hover:text-white hover:bg-slate-800'}`}
                      >
                         {role}
                      </button>
                   ))}
                </div>
              </div>

              {/* Security Controls Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                 
                 {/* 1. Privacy Control */}
                 <div className="bg-slate-950 border border-slate-800 rounded-xl p-6">
                    <div className="flex justify-between items-start mb-4">
                       <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                          <EyeOff size={16} /> Data Privacy
                       </h3>
                       <div className="relative inline-block w-10 mr-2 align-middle select-none transition duration-200 ease-in">
                          <input type="checkbox" checked={privacyMasking} onChange={() => setPrivacyMasking(!privacyMasking)} className="toggle-checkbox absolute block w-5 h-5 rounded-full bg-white border-4 appearance-none cursor-pointer" style={{ right: privacyMasking ? 0 : 'auto', left: privacyMasking ? 'auto' : 0, borderColor: privacyMasking ? '#4f46e5' : '#cbd5e1' }}/>
                          <label className={`toggle-label block overflow-hidden h-5 rounded-full cursor-pointer ${privacyMasking ? 'bg-indigo-600' : 'bg-slate-700'}`}></label>
                       </div>
                    </div>
                    <p className="text-xs text-slate-500 mb-4">
                       Mask sensitive data (PII) such as User IDs, Device IDs, and IP addresses in the dashboard.
                    </p>
                    <div className="bg-slate-900 rounded p-3 border border-slate-800 text-xs font-mono text-slate-400">
                       User ID: {privacyMasking ? 'USR-****' : 'USR-8821'}<br/>
                       Device: {privacyMasking ? 'DEV-****' : 'DEV-1002'}
                    </div>
                 </div>

                 {/* 2. API Security */}
                 <div className="bg-slate-950 border border-slate-800 rounded-xl p-6">
                    <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2 mb-4">
                       <Key size={16} /> API Security
                    </h3>
                    <ul className="space-y-3 text-xs text-slate-400">
                       <li className="flex items-center gap-2">
                          <CheckCircle size={12} className="text-emerald-500" /> 
                          <span>mTLS Authentication Enforced</span>
                       </li>
                       <li className="flex items-center gap-2">
                          <CheckCircle size={12} className="text-emerald-500" /> 
                          <span>Rate Limiting (1000 req/min)</span>
                       </li>
                       <li className="flex items-center gap-2">
                          <CheckCircle size={12} className="text-emerald-500" /> 
                          <span>Input Validation & Sanitization</span>
                       </li>
                    </ul>
                 </div>

                 {/* 3. Incident Response */}
                 <div className={`bg-slate-950 border rounded-xl p-6 ${incidentMode ? 'border-amber-500/50 bg-amber-500/5' : 'border-slate-800'}`}>
                    <div className="flex justify-between items-start mb-4">
                       <h3 className={`text-sm font-semibold flex items-center gap-2 ${incidentMode ? 'text-amber-500' : 'text-slate-300'}`}>
                          <Siren size={16} /> Incident Response
                       </h3>
                       <button 
                          onClick={() => setIncidentMode(!incidentMode)}
                          className={`text-[10px] font-bold px-2 py-1 rounded border ${incidentMode ? 'bg-amber-500 text-black border-amber-500' : 'text-slate-500 border-slate-700'}`}
                       >
                          {incidentMode ? 'ACTIVE' : 'TEST'}
                       </button>
                    </div>
                    <p className="text-xs text-slate-500 mb-2">
                       Simulate a security breach to trigger elevated logging and containment protocols.
                    </p>
                    {incidentMode && (
                       <div className="text-[10px] bg-amber-500/10 text-amber-500 p-2 rounded mt-2 border border-amber-500/20">
                          ALERT: High severity anomaly pattern detected across multiple regions.
                       </div>
                    )}
                 </div>

              </div>

              {/* Secure Principles & Audit */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                 
                 {/* Audit Logs */}
                 <div className="lg:col-span-2 bg-slate-950 border border-slate-800 rounded-xl overflow-hidden">
                    <div className="p-4 border-b border-slate-800 flex justify-between items-center">
                       <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
                          <FileLock size={16} /> Tamper-Resistant Audit Log
                       </h3>
                       <span className="text-[10px] bg-slate-900 px-2 py-1 rounded text-slate-500 border border-slate-800">Immutable Ledger</span>
                    </div>
                    <table className="w-full text-left text-xs text-slate-400">
                       <thead className="bg-slate-900 text-slate-500 uppercase font-semibold">
                          <tr>
                             <th className="px-6 py-3">Timestamp</th>
                             <th className="px-6 py-3">Actor</th>
                             <th className="px-6 py-3">Action</th>
                             <th className="px-6 py-3">Status</th>
                          </tr>
                       </thead>
                       <tbody className="divide-y divide-slate-800">
                          {MOCK_AUDIT_LOGS.map((log) => (
                             <tr key={log.id} className="hover:bg-slate-900/50">
                                <td className="px-6 py-3 font-mono">{log.time}</td>
                                <td className="px-6 py-3">{log.user}</td>
                                <td className="px-6 py-3 text-slate-300">{log.action}</td>
                                <td className="px-6 py-3">
                                   <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${log.status === 'Success' ? 'bg-emerald-500/10 text-emerald-500' : log.status === 'Blocked' ? 'bg-red-500/10 text-red-500' : 'bg-blue-500/10 text-blue-500'}`}>
                                      {log.status}
                                   </span>
                                </td>
                             </tr>
                          ))}
                       </tbody>
                    </table>
                 </div>

                 {/* Secure Design Principles */}
                 <div className="bg-slate-950 border border-slate-800 rounded-xl p-6">
                    <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2 mb-4">
                       <ShieldCheck size={16} /> Secure Design Principles
                    </h3>
                    <div className="space-y-4">
                       <div className="flex gap-3">
                          <div className="bg-indigo-500/10 p-2 rounded h-fit"><Users size={14} className="text-indigo-400"/></div>
                          <div>
                             <h4 className="text-xs font-bold text-slate-200">Least Privilege</h4>
                             <p className="text-[10px] text-slate-500">Access limited by role (Admin vs Analyst).</p>
                          </div>
                       </div>
                       <div className="flex gap-3">
                          <div className="bg-indigo-500/10 p-2 rounded h-fit"><Network size={14} className="text-indigo-400"/></div>
                          <div>
                             <h4 className="text-xs font-bold text-slate-200">Defense in Depth</h4>
                             <p className="text-[10px] text-slate-500">Layered security: API Gateway + App Logic + DB.</p>
                          </div>
                       </div>
                       <div className="flex gap-3">
                          <div className="bg-indigo-500/10 p-2 rounded h-fit"><CheckSquare size={14} className="text-indigo-400"/></div>
                          <div>
                             <h4 className="text-xs font-bold text-slate-200">Human-in-the-Loop</h4>
                             <p className="text-[10px] text-slate-500">Critical decisions require manual analyst review.</p>
                          </div>
                       </div>
                    </div>
                 </div>

              </div>

            </div>
          )}

        </div>
      </main>

      {/* Feature 5: Pattern Library Modal */}
      {showPatternLib && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
           <div className="bg-slate-900 border border-slate-700 w-full max-w-md rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95">
              <div className="bg-slate-950 p-4 border-b border-slate-800 flex justify-between items-center">
                 <h3 className="font-semibold text-lg flex items-center gap-2">
                    <FileText size={18} className="text-indigo-400" />
                    Fraud Pattern Library
                 </h3>
                 <button onClick={() => setShowPatternLib(false)} className="text-slate-500 hover:text-white">
                    <XCircle size={20} />
                 </button>
              </div>
              <div className="p-6 space-y-4">
                 {PATTERN_LIBRARY.map((pat, i) => (
                    <div key={i} className="bg-slate-800/50 p-4 rounded-lg border border-slate-800">
                       <div className="font-semibold text-indigo-300 text-sm mb-1">{pat.name}</div>
                       <div className="text-xs text-slate-400">{pat.desc}</div>
                    </div>
                 ))}
                 <div className="text-[10px] text-slate-500 text-center italic mt-4">
                    System automatically matches these patterns in real-time.
                 </div>
              </div>
           </div>
        </div>
      )}

      {/* Feature 3: Admin Modal (Overlay) */}
      {showAdminPanel && (
         <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-700 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95">
               <div className="bg-slate-950 p-4 border-b border-slate-800 flex justify-between items-center">
                  <h3 className="font-semibold text-lg flex items-center gap-2">
                     <Settings size={18} className="text-indigo-400" />
                     Admin Weight Configuration
                  </h3>
                  <button onClick={() => setShowAdminPanel(false)} className="text-slate-500 hover:text-white">
                     <XCircle size={20} />
                  </button>
               </div>
               <div className="p-6 space-y-6">
                  <div className="bg-indigo-500/10 border border-indigo-500/20 p-3 rounded text-xs text-indigo-300 flex gap-2">
                     <Sliders size={14} className="shrink-0 mt-0.5" />
                     Adjusting these weights will impact the scoring logic for all future simulated transactions.
                  </div>
                  
                  {rules.map((rule, idx) => (
                     <div key={rule.id} className="space-y-2">
                        <div className="flex justify-between text-sm">
                           <span className="text-slate-300">{rule.name}</span>
                           <span className="font-mono text-slate-500">{rule.weight} pts</span>
                        </div>
                        <input 
                           type="range" 
                           min="0" 
                           max="50" 
                           value={rule.weight}
                           onChange={(e) => {
                              const newRules = [...rules];
                              newRules[idx].weight = parseInt(e.target.value);
                              setRules(newRules);
                           }}
                           className="w-full h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                        />
                     </div>
                  ))}

                  {/* Feature 13: Risk vs Revenue Tradeoff Slider */}
                  <div className="pt-6 border-t border-slate-800 mt-6">
                     <div className="flex justify-between items-end mb-4">
                        <h4 className="text-sm font-semibold text-slate-300">Risk Policy Threshold</h4>
                        <span className="text-xs font-mono text-indigo-400">
                           {riskRevenueSkew < 30 ? "AGGRESSIVE GROWTH" : riskRevenueSkew > 70 ? "MAXIMUM SECURITY" : "BALANCED"}
                        </span>
                     </div>
                     <div className="flex items-center gap-4 text-xs text-slate-500">
                        <span className="w-20 text-right">More Revenue</span>
                        <input 
                           type="range" 
                           min="0" 
                           max="100" 
                           value={riskRevenueSkew} 
                           onChange={(e) => setRiskRevenueSkew(parseInt(e.target.value))}
                           className="flex-1 h-2 bg-slate-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                        />
                        <span className="w-20">Less Fraud</span>
                     </div>
                  </div>

               </div>
               <div className="bg-slate-950 p-4 border-t border-slate-800 flex justify-end">
                  <button 
                     onClick={() => setShowAdminPanel(false)}
                     className="bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors"
                  >
                     Apply Configuration
                  </button>
               </div>
            </div>
         </div>
      )}

    </div>
  );
}

// --- SUB-COMPONENTS ---

const NavButton = ({ active, onClick, icon, label, disabled }) => (
  <button 
    onClick={onClick}
    disabled={disabled}
    className={`w-full flex items-center p-3 rounded-lg transition-all duration-200 mb-1
      ${active 
        ? 'bg-indigo-600/10 text-indigo-400 border border-indigo-500/20' 
        : 'text-slate-400 hover:bg-slate-900 hover:text-slate-200'
      }
      ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
    `}
  >
    {icon}
    <span className="hidden lg:block ml-3 font-medium text-sm">{label}</span>
    {active && <div className="ml-auto w-1 h-1 rounded-full bg-indigo-500 shadow-[0_0_8px_rgba(99,102,241,0.8)] hidden lg:block"></div>}
  </button>
);

const InputField = ({ label, value, onChange, type = "text", icon, readOnly, highlight }) => (
  <div className="space-y-1">
    <label className="text-xs font-semibold text-slate-500 uppercase tracking-wide">{label}</label>
    <div className="relative">
      {icon && <span className="absolute left-3 top-2.5 text-slate-500">{icon}</span>}
      <input 
        type={type} 
        value={value} 
        onChange={onChange}
        readOnly={readOnly}
        className={`w-full bg-slate-900 border rounded-lg py-2.5 ${icon ? 'pl-8' : 'pl-3'} pr-3 text-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all ${readOnly ? 'opacity-70 cursor-not-allowed bg-slate-950' : ''} ${highlight ? 'border-indigo-500/50' : 'border-slate-700'}`}
      />
    </div>
  </div>
);

const DemoButton = ({ title, desc, onClick, color }) => (
  <button 
    onClick={onClick}
    className={`w-full text-left p-3 rounded-lg border border-slate-800 bg-slate-900/50 transition-all duration-200 group ${color}`}
  >
    <div className="font-semibold text-slate-300 text-sm group-hover:text-white">{title}</div>
    <div className="text-xs text-slate-500 mt-1">{desc}</div>
  </button>
);

const StatCard = ({ title, value, icon, change }) => (
  <div className="bg-slate-950 border border-slate-800 p-5 rounded-xl shadow-lg">
    <div className="flex justify-between items-start mb-2">
      <h4 className="text-slate-400 text-sm font-medium">{title}</h4>
      {icon}
    </div>
    <div className="flex items-end gap-2">
      <span className="text-2xl font-bold text-white">{value}</span>
      <span className="text-xs text-emerald-400 mb-1">{change}</span>
    </div>
  </div>
);