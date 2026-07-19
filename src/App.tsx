import React, { useState } from 'react';
import { 
  Bell, 
  User, 
  Zap, 
  Wifi, 
  Tv, 
  CreditCard, 
  ChevronRight, 
  Sparkles, 
  Smartphone, 
  Wallet, 
  Plus, 
  CheckCircle2, 
  ArrowLeft,
  Info,
  Settings2,
  X,
  Play,
  Users
} from 'lucide-react';

type Screen = 'home' | 'builder';

const OTT_CATALOG = {
  premium: [
    { id: 'p1', name: 'Netflix', color: 'bg-red-600' },
    { id: 'p2', name: 'Prime Video', color: 'bg-cyan-600' },
    { id: 'p3', name: 'Disney+ Hotstar', color: 'bg-blue-800' }
  ],
  regular: [
    { id: 'r1', name: 'Sony LIV', color: 'bg-orange-500' },
    { id: 'r2', name: 'Zee5', color: 'bg-purple-600' },
    { id: 'r3', name: 'JioCinema Premium', color: 'bg-pink-600' },
    { id: 'r4', name: 'Apple TV+', color: 'bg-gray-800' }
  ],
  basic: [
    { id: 'b1', name: 'Lionsgate Play', color: 'bg-teal-600' },
    { id: 'b2', name: 'Sun NXT', color: 'bg-yellow-500' },
    { id: 'b3', name: 'Aha', color: 'bg-orange-600' },
    { id: 'b4', name: 'Eros Now', color: 'bg-red-500' },
    { id: 'b5', name: 'AltBalaji', color: 'bg-blue-500' }
  ]
};

const OTT_LIMITS = {
  premium: 2,
  regular: 3,
  basic: 3
};

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center font-sans">
      <div className="w-full max-w-md bg-white min-h-screen shadow-xl relative overflow-hidden flex flex-col">
        {currentScreen === 'home' ? (
          <HomeScreen onNavigate={() => setCurrentScreen('builder')} />
        ) : (
          <BuilderScreen onNavigate={() => setCurrentScreen('home')} />
        )}
      </div>
    </div>
  );
}

function HomeScreen({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div className="bg-indigo-700 text-white p-6 pb-8 rounded-b-3xl shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center">
              <User size={20} />
            </div>
            <div>
              <p className="text-indigo-200 text-xs font-medium uppercase tracking-wider">Welcome back</p>
              <p className="font-semibold text-lg">Aarav Sharma</p>
            </div>
          </div>
          <button className="w-10 h-10 bg-indigo-600 rounded-full flex items-center justify-center relative">
            <Bell size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full"></span>
          </button>
        </div>

        {/* Current Plan Summary */}
        <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20">
          <div className="flex justify-between items-end">
            <div>
              <p className="text-indigo-100 text-sm mb-1">Postpaid Mobile • 98765-43210</p>
              <div className="flex items-baseline gap-1">
                <span className="text-3xl font-bold">100</span>
                <span className="text-indigo-200 font-medium">GB</span>
              </div>
              <p className="text-xs text-indigo-200 mt-1">Renews in 14 days</p>
            </div>
            <button className="bg-white text-indigo-700 px-4 py-2 rounded-full text-sm font-semibold shadow-sm">
              Pay Bill
            </button>
          </div>
        </div>
      </div>

      {/* Main Content Scroll */}
      <div className="flex-1 overflow-y-auto p-4 space-y-6 pb-24">
        
        {/* AI Banner - The Pitch */}
        <div className="bg-gradient-to-br from-indigo-50 to-purple-50 rounded-2xl p-5 border border-indigo-100 shadow-sm relative overflow-hidden">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-200 rounded-full blur-3xl opacity-50"></div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles size={18} className="text-indigo-600" />
              <h3 className="font-bold text-indigo-900">AI Bundle Builder</h3>
            </div>
            <p className="text-sm text-indigo-700/80 mb-4 leading-relaxed">
              Combine your Mobile, Wi-Fi, and OTT into one modular plan. Customize your favorite apps and save up to 30%.
            </p>
            <button 
              onClick={onNavigate}
              className="w-full bg-indigo-600 text-white py-3 rounded-xl font-medium flex items-center justify-center gap-2 shadow-md shadow-indigo-200 active:scale-[0.98] transition-transform"
            >
              Build My Bundle <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Quick Actions Grid */}
        <div>
          <h4 className="font-semibold text-gray-800 mb-3 px-1">Quick Actions</h4>
          <div className="grid grid-cols-4 gap-3">
            {[
              { icon: Zap, label: 'Pay Bills', color: 'text-orange-500', bg: 'bg-orange-50' },
              { icon: Wifi, label: 'Add Wi-Fi', color: 'text-blue-500', bg: 'bg-blue-50' },
              { icon: Tv, label: 'OTT Apps', color: 'text-pink-500', bg: 'bg-pink-50' },
              { icon: CreditCard, label: 'UPI / Pay', color: 'text-emerald-500', bg: 'bg-emerald-50' },
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <div className={`w-14 h-14 ${item.bg} rounded-2xl flex items-center justify-center`}>
                  <item.icon size={24} className={item.color} />
                </div>
                <span className="text-[11px] font-medium text-gray-600 text-center">{item.label}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Bottom Nav */}
      <div className="bg-white border-t border-gray-100 flex justify-between px-6 py-3 pb-6 absolute bottom-0 w-full shadow-[0_-10px_20px_rgba(0,0,0,0.03)] z-40">
        {[
          { icon: Smartphone, label: 'Home', active: true },
          { icon: CreditCard, label: 'Pay', active: false },
          { icon: Tv, label: 'Shop', active: false },
          { icon: User, label: 'Manage', active: false },
        ].map((item, i) => (
          <div key={i} className={`flex flex-col items-center gap-1 ${item.active ? 'text-indigo-600' : 'text-gray-400'}`}>
            <item.icon size={22} className={item.active ? 'fill-indigo-50' : ''} />
            <span className="text-[10px] font-medium">{item.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function BuilderScreen({ onNavigate }: { onNavigate: () => void }) {
  const [selectedModules, setSelectedModules] = useState({
    mobile: true,
    broadband: true,
    ott: true,
    finance: true,
  });

  const [hasFamilyMember, setHasFamilyMember] = useState(false);

  const [ottSelections, setOttSelections] = useState<{
    premium: string[];
    regular: string[];
    basic: string[];
  }>({
    premium: ['p1', 'p2'], // Netflix, Prime
    regular: ['r1', 'r2', 'r3'], // Sony LIV, Zee5, JioCinema
    basic: ['b1', 'b2', 'b3'], // Lionsgate, Sun NXT, Aha
  });

  const [showOttConfig, setShowOttConfig] = useState(false);

  const activeCount = Object.values(selectedModules).filter(Boolean).length;
  
  // Escalating discount logic
  const discountMap: Record<number, number> = { 0: 0, 1: 0, 2: 10, 3: 20, 4: 30 };
  const discountPercent = discountMap[activeCount] || 0;

  // Base prices in INR
  const prices = {
    mobile: 499 + (hasFamilyMember ? 299 : 0),
    broadband: 899,
    ott: 644,
    finance: 0 // Altura Auto-Pay itself is free but acts as a multiplier/discount unlocker
  };

  const separateTotal = Object.entries(selectedModules)
    .filter(([_, active]) => active)
    .reduce((sum, [key, _]) => sum + prices[key as keyof typeof prices], 0);

  const bundleTotal = separateTotal * (1 - discountPercent / 100);

  const toggleModule = (key: keyof typeof selectedModules) => {
    // Removed the "prevent unselecting the last module" logic to allow unselecting anything
    setSelectedModules(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const toggleOttApp = (category: keyof typeof ottSelections, id: string) => {
    setOttSelections(prev => {
      const current = prev[category];
      if (current.includes(id)) {
        return { ...prev, [category]: current.filter(x => x !== id) };
      } else {
        if (current.length >= OTT_LIMITS[category]) {
          // Replace the oldest one if limit reached
          return { ...prev, [category]: [...current.slice(1), id] };
        }
        return { ...prev, [category]: [...current, id] };
      }
    });
  };

  const getOttNames = () => {
    const allSelectedIds = [...ottSelections.premium, ...ottSelections.regular, ...ottSelections.basic];
    const allApps = [...OTT_CATALOG.premium, ...OTT_CATALOG.regular, ...OTT_CATALOG.basic];
    return allSelectedIds.map(id => allApps.find(a => a.id === id)?.name).filter(Boolean).join(' + ');
  };

  return (
    <div className="flex flex-col h-full bg-gray-50 relative">
      {/* Header */}
      <div className="bg-white px-4 py-4 flex items-center gap-3 sticky top-0 z-20 border-b border-gray-100">
        <button onClick={onNavigate} className="p-2 -ml-2 rounded-full hover:bg-gray-100 text-gray-600">
          <ArrowLeft size={20} />
        </button>
        <h2 className="font-semibold text-gray-800 text-lg">AI Bundle Builder</h2>
      </div>

      <div className="flex-1 overflow-y-auto pb-40">
        {/* AI Suggestion Banner */}
        <div className="bg-indigo-600 p-5 text-white">
          <div className="flex items-start gap-3">
            <div className="mt-1 bg-white/20 p-2 rounded-full">
              <Sparkles size={20} className="text-indigo-100" />
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-1">Your "Super Entertainment" Bundle</h3>
              <p className="text-indigo-100 text-sm leading-relaxed mb-3">
                Pre-selected with high-speed fiber and your most watched apps. Edit freely below.
              </p>
              <div className="inline-flex items-center gap-1.5 bg-white/10 px-3 py-1.5 rounded-full border border-white/20">
                <span className="w-2 h-2 rounded-full bg-green-400"></span>
                <span className="text-xs font-medium">94% Match for you</span>
              </div>
            </div>
          </div>
        </div>

        {/* Builder Area */}
        <div className="p-4 -mt-2">
          
          {/* Discount Ladder Visualizer */}
          <div className="bg-white rounded-2xl p-4 mb-4 shadow-sm border border-gray-100">
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Bundle Discount</span>
              <span className="text-sm font-bold text-green-600">{discountPercent}% OFF applied</span>
            </div>
            <div className="flex gap-1 h-2">
              {[1, 2, 3, 4].map(level => (
                <div 
                  key={level} 
                  className={`flex-1 rounded-full transition-colors ${
                    level <= activeCount ? 'bg-green-500' : 'bg-gray-100'
                  }`}
                />
              ))}
            </div>
            <p className="text-[11px] text-gray-400 text-center mt-2">Add {activeCount < 4 ? 'more services' : 'no more services'} to {activeCount < 4 ? 'increase' : 'maximize'} discount</p>
          </div>

          <div className="space-y-3">
            {/* Mobile Module */}
            <ModuleCard 
              active={selectedModules.mobile}
              onToggle={() => toggleModule('mobile')}
              icon={Smartphone}
              title="Mobile (Postpaid)"
              subtitle="5G Unlimited • 100GB Base"
              price={prices.mobile}
              color="indigo"
              details="Keep your current number: 98765-43210."
              extraContent={
                <div 
                  className="mt-3 flex items-center justify-between bg-white border border-indigo-100 rounded-lg p-2.5 shadow-sm cursor-default"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full bg-indigo-50 flex items-center justify-center">
                      <Users size={16} className="text-indigo-600" />
                    </div>
                    <span className="text-sm font-semibold text-gray-700">Add family member</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-gray-500">+₹299/mo</span>
                    <button 
                      onClick={() => setHasFamilyMember(!hasFamilyMember)}
                      className={`w-11 h-6 rounded-full flex items-center p-1 transition-colors focus:outline-none ${hasFamilyMember ? 'bg-indigo-600' : 'bg-gray-200'}`}
                    >
                      <div className={`w-4 h-4 rounded-full bg-white transition-transform ${hasFamilyMember ? 'translate-x-5' : 'translate-x-0'}`} />
                    </button>
                  </div>
                </div>
              }
            />

            {/* Broadband Module */}
            <ModuleCard 
              active={selectedModules.broadband}
              onToggle={() => toggleModule('broadband')}
              icon={Wifi}
              title="Altura Fiber"
              subtitle="300 Mbps Unlimited"
              price={prices.broadband}
              color="blue"
              details="Includes free smart router installation."
            />

            {/* OTT Curated Bundle Module - Extended */}
            <div 
              className={`relative overflow-hidden border-2 rounded-2xl transition-all cursor-pointer ${
                selectedModules.ott ? 'border-gray-900 bg-white shadow-sm' : 'border-gray-200 bg-gray-50/50'
              }`}
              onClick={() => toggleModule('ott')}
            >
              <div className="p-4 flex gap-4">
                <div className={`mt-1 w-12 h-12 rounded-full flex items-center justify-center shrink-0 border ${
                  selectedModules.ott ? 'bg-pink-50 text-pink-600 border-pink-200' : 'bg-gray-50 text-gray-400 border-gray-200'
                }`}>
                  <Tv size={24} />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className={`font-bold ${selectedModules.ott ? 'text-gray-900' : 'text-gray-500'}`}>OTT Bundle</h4>
                    {selectedModules.ott ? (
                      <div className="text-gray-900">
                        <CheckCircle2 size={20} />
                      </div>
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-gray-300 flex items-center justify-center">
                        <Plus size={12} className="text-gray-400" />
                      </div>
                    )}
                  </div>
                  <p className={`text-sm mb-2 ${selectedModules.ott ? 'text-gray-700 font-medium' : 'text-gray-400'}`}>
                    Choose up to 2 Premium, 3 Regular & 3 Basic apps.
                  </p>
                  
                  {selectedModules.ott && (
                    <div className="mt-3 cursor-default" onClick={(e) => e.stopPropagation()}>
                      <p className="text-xs text-gray-500 mb-2 truncate pr-4">{getOttNames()}</p>
                      <button 
                        onClick={() => setShowOttConfig(true)}
                        className="flex items-center gap-1.5 text-sm font-semibold text-pink-600 bg-pink-50 px-3 py-1.5 rounded-lg w-fit border border-pink-100"
                      >
                        <Settings2 size={16} /> Edit App Selection
                      </button>
                    </div>
                  )}
                </div>
              </div>
              
              {selectedModules.ott && prices.ott > 0 && (
                <div className="absolute top-4 right-4 bg-gray-900 text-white text-xs font-bold px-2 py-1 rounded">
                  +₹{prices.ott}/mo
                </div>
              )}
            </div>

            {/* Finance / Retention Layer */}
            <ModuleCard 
              active={selectedModules.finance}
              onToggle={() => toggleModule('finance')}
              icon={Wallet}
              title="Altura Auto-Pay"
              subtitle="Pay via UPI/Altura Wallet"
              price={prices.finance}
              color="emerald"
              details="Mandate unlocks maximum 30% discount on the bundle."
            />
          </div>
        </div>
      </div>

      {/* Sticky Checkout Footer */}
      <div className="absolute bottom-0 w-full bg-white border-t border-gray-200 shadow-[0_-10px_30px_rgba(0,0,0,0.05)] p-4 pb-8 z-30">
        <div className="flex justify-between items-end mb-4 px-1">
          <div>
            <div className="flex items-center gap-1.5 text-gray-500 mb-1">
              <span className="text-xs line-through decoration-gray-300">Separate total: ₹{separateTotal}/mo</span>
              <Info size={12} />
            </div>
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold text-gray-900">₹{Math.round(bundleTotal)}</span>
              <span className="text-sm text-gray-500 font-medium">/mo</span>
            </div>
          </div>
          <div className="text-right">
            {separateTotal - bundleTotal > 0 && (
              <span className="inline-block bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded mb-1">
                Save ₹{Math.round(separateTotal - bundleTotal)}/mo
              </span>
            )}
          </div>
        </div>
        
        <button 
          disabled={activeCount === 0}
          className={`w-full py-3.5 rounded-xl font-semibold text-lg flex items-center justify-center gap-2 transition-transform ${
            activeCount > 0 ? 'bg-gray-900 text-white active:scale-[0.98]' : 'bg-gray-200 text-gray-400 cursor-not-allowed'
          }`}
        >
          {activeCount === 0 ? 'Select a module' : 'Lock in my Bundle'}
        </button>
      </div>

      {/* OTT Configuration Bottom Sheet */}
      {showOttConfig && (
        <div className="absolute inset-0 z-50 flex flex-col justify-end">
          <div 
            className="absolute inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity"
            onClick={() => setShowOttConfig(false)}
          />
          <div className="relative bg-white rounded-t-3xl h-[85vh] flex flex-col shadow-2xl animate-in slide-in-from-bottom-full duration-300">
            <div className="flex items-center justify-between p-5 border-b border-gray-100">
              <div>
                <h3 className="font-bold text-lg text-gray-900">Customize OTT Apps</h3>
                <p className="text-sm text-gray-500">Pick apps for your ₹{prices.ott}/mo allowance</p>
              </div>
              <button 
                onClick={() => setShowOttConfig(false)}
                className="w-8 h-8 bg-gray-100 rounded-full flex items-center justify-center text-gray-600"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-5 space-y-8 pb-20">
              {/* Premium Tier */}
              <OttTierSection 
                title="Premium Apps"
                description={`Choose up to ${OTT_LIMITS.premium} premium platforms`}
                limit={OTT_LIMITS.premium}
                selectedCount={ottSelections.premium.length}
                apps={OTT_CATALOG.premium}
                selectedApps={ottSelections.premium}
                onToggle={(id) => toggleOttApp('premium', id)}
              />

              {/* Regular Tier */}
              <OttTierSection 
                title="Regular Apps"
                description={`Choose up to ${OTT_LIMITS.regular} regular platforms`}
                limit={OTT_LIMITS.regular}
                selectedCount={ottSelections.regular.length}
                apps={OTT_CATALOG.regular}
                selectedApps={ottSelections.regular}
                onToggle={(id) => toggleOttApp('regular', id)}
              />

              {/* Basic Tier */}
              <OttTierSection 
                title="Basic Apps"
                description={`Choose up to ${OTT_LIMITS.basic} basic platforms`}
                limit={OTT_LIMITS.basic}
                selectedCount={ottSelections.basic.length}
                apps={OTT_CATALOG.basic}
                selectedApps={ottSelections.basic}
                onToggle={(id) => toggleOttApp('basic', id)}
              />
            </div>
            
            <div className="p-4 bg-white border-t border-gray-100 shadow-[0_-10px_20px_rgba(0,0,0,0.03)] pb-8">
              <button 
                onClick={() => setShowOttConfig(false)}
                className="w-full bg-gray-900 text-white py-3.5 rounded-xl font-semibold"
              >
                Confirm Selection
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function OttTierSection({ 
  title, 
  description, 
  limit, 
  selectedCount, 
  apps, 
  selectedApps, 
  onToggle 
}: {
  title: string,
  description: string,
  limit: number,
  selectedCount: number,
  apps: { id: string, name: string, color: string }[],
  selectedApps: string[],
  onToggle: (id: string) => void
}) {
  const isComplete = selectedCount === limit;
  
  return (
    <div>
      <div className="flex justify-between items-end mb-3">
        <div>
          <h4 className="font-bold text-gray-900">{title}</h4>
          <p className="text-xs text-gray-500">{description}</p>
        </div>
        <span className={`text-xs font-bold px-2 py-1 rounded-md ${
          isComplete ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'
        }`}>
          {selectedCount} / {limit}
        </span>
      </div>
      
      <div className="grid grid-cols-2 gap-3">
        {apps.map(app => {
          const isSelected = selectedApps.includes(app.id);
          return (
            <div 
              key={app.id}
              onClick={() => onToggle(app.id)}
              className={`border-2 rounded-xl p-3 flex flex-col gap-2 cursor-pointer transition-all ${
                isSelected ? 'border-gray-900 bg-gray-50' : 'border-gray-100 hover:border-gray-300'
              }`}
            >
              <div className="flex justify-between items-start">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-white ${app.color}`}>
                  <Play size={14} className="ml-0.5 fill-current" />
                </div>
                <div className={`w-5 h-5 rounded-full border flex items-center justify-center ${
                  isSelected ? 'border-gray-900 bg-gray-900 text-white' : 'border-gray-300'
                }`}>
                  {isSelected && <CheckCircle2 size={14} />}
                </div>
              </div>
              <span className={`font-semibold text-sm ${isSelected ? 'text-gray-900' : 'text-gray-700'}`}>
                {app.name}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// Helper Component for Modules
function ModuleCard({ 
  active, 
  onToggle, 
  icon: Icon, 
  title, 
  subtitle, 
  price, 
  color,
  details,
  extraContent
}: { 
  active: boolean, 
  onToggle: () => void, 
  icon: any, 
  title: string, 
  subtitle: string, 
  price: number,
  color: string,
  details: string,
  extraContent?: React.ReactNode
}) {
  
  const colorMap: Record<string, string> = {
    indigo: 'bg-indigo-50 text-indigo-600 border-indigo-200',
    blue: 'bg-blue-50 text-blue-600 border-blue-200',
    pink: 'bg-pink-50 text-pink-600 border-pink-200',
    emerald: 'bg-emerald-50 text-emerald-600 border-emerald-200',
    gray: 'bg-gray-50 text-gray-400 border-gray-200'
  };

  const activeColors = colorMap[color];
  const inactiveColors = colorMap.gray;

  return (
    <div 
      onClick={onToggle}
      className={`relative overflow-hidden border-2 rounded-2xl transition-all cursor-pointer ${
        active ? 'border-gray-900 bg-white shadow-sm' : 'border-gray-200 bg-gray-50/50'
      }`}
    >
      <div className="p-4 flex gap-4">
        <div className={`mt-1 w-12 h-12 rounded-full flex items-center justify-center shrink-0 border ${active ? activeColors : inactiveColors}`}>
          <Icon size={24} />
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-start mb-1">
            <h4 className={`font-bold ${active ? 'text-gray-900' : 'text-gray-500'}`}>{title}</h4>
            {active ? (
              <div className="text-gray-900">
                <CheckCircle2 size={20} />
              </div>
            ) : (
              <div className="w-5 h-5 rounded-full border-2 border-gray-300 flex items-center justify-center">
                <Plus size={12} className="text-gray-400" />
              </div>
            )}
          </div>
          <p className={`text-sm mb-2 ${active ? 'text-gray-700 font-medium' : 'text-gray-400'}`}>
            {subtitle}
          </p>
          
          {active && (
            <>
              <div className="bg-gray-50 rounded-lg p-2.5 text-xs text-gray-600 border border-gray-100 flex items-start gap-2 mt-2">
                <Info size={14} className="mt-0.5 shrink-0 text-gray-400" />
                <span className="leading-tight">{details}</span>
              </div>
              {extraContent}
            </>
          )}
        </div>
      </div>
      
      {active && price > 0 && (
        <div className="absolute top-4 right-4 bg-gray-900 text-white text-xs font-bold px-2 py-1 rounded">
          +₹{price}/mo
        </div>
      )}
    </div>
  );
}
