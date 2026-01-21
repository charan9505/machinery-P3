
import React, { useState } from 'react';
import { PlanEntry, Equipment, EquipmentCategory, ShopName } from './types';
import { INITIAL_PLANS, EQUIPMENT_MASTER } from './constants';
import PlanningForm from './components/PlanningForm';
import SummaryCards from './components/SummaryCards';
import LivePlanningTable from './components/LivePlanningTable';
import ReportSection from './components/ReportSection';
import MachineryInventory from './components/MachineryInventory';
import { downloadCSV } from './utils/helpers';
import { FileDown, Printer, Construction, Settings, ClipboardList, BarChart3 } from 'lucide-react';

const App: React.FC = () => {
  const [plans, setPlans] = useState<PlanEntry[]>(INITIAL_PLANS);
  const [machinery, setMachinery] = useState<Equipment[]>(EQUIPMENT_MASTER);
  const [activeTab, setActiveTab] = useState<'dashboard' | 'reports' | 'inventory'>('inventory');

  const addPlan = (entry: PlanEntry) => {
    setPlans(prev => [entry, ...prev]);
  };

  const updatePlan = (id: string, updates: Partial<PlanEntry>) => {
    setPlans(prev => prev.map(p => p.id === id ? { ...p, ...updates } : p));
  };

  const deletePlan = (id: string) => {
    setPlans(prev => prev.filter(p => p.id !== id));
  };

  const addMachinery = (item: Equipment) => {
    setMachinery(prev => [...prev, item]);
  };

  const divertMachinery = (id: string, newShop: ShopName) => {
    setMachinery(prev => prev.map(m => m.id === id ? { ...m, shop: newShop } : m));
  };

  const deleteMachinery = (id: string) => {
    setMachinery(prev => prev.filter(m => m.id !== id));
  };

  const toggleMaintenance = (id: string) => {
    setMachinery(prev => prev.map(m => m.id === id ? { ...m, underMaintenance: !m.underMaintenance } : m));
  };

  const handleExportExcel = () => {
    const exportData = plans.map(({ id, ...rest }) => rest);
    downloadCSV(exportData, `Shift_Plan_${new Date().toISOString().split('T')[0]}.csv`);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <header className="bg-slate-900 text-white shadow-lg no-print">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-yellow-400 rounded-lg text-slate-900">
              <Construction size={24} strokeWidth={2.5} />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">ShiftPlan Pro</h1>
              <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">Shop-wise Logistics</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button onClick={handleExportExcel} className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg text-sm font-medium border border-slate-700">
              <FileDown size={18} className="text-green-400" />
              <span className="hidden md:inline">Export Excel</span>
            </button>
            <button onClick={() => window.print()} className="flex items-center gap-2 bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-lg text-sm font-medium border border-slate-700">
              <Printer size={18} className="text-blue-400" />
              <span className="hidden md:inline">Print PDF</span>
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-6 space-y-6">
        <div className="flex p-1 bg-slate-200 rounded-xl w-fit no-print">
          <button onClick={() => setActiveTab('inventory')} className={`flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'inventory' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600'}`}>
            <Settings size={16} /> Machinery Inventory
          </button>
          <button onClick={() => setActiveTab('dashboard')} className={`flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'dashboard' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600'}`}>
            <ClipboardList size={16} /> Planning Board
          </button>
          <button onClick={() => setActiveTab('reports')} className={`flex items-center gap-2 px-6 py-2 rounded-lg text-sm font-bold transition-all ${activeTab === 'reports' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-600'}`}>
            <BarChart3 size={16} /> Analytics
          </button>
        </div>

        {activeTab === 'inventory' && (
          <MachineryInventory 
            machinery={machinery} 
            onAdd={addMachinery} 
            onDivert={divertMachinery}
            onDelete={deleteMachinery} 
            onToggleMaintenance={toggleMaintenance}
          />
        )}

        {activeTab === 'dashboard' && (
          <div className="space-y-8">
            <SummaryCards plans={plans} machinery={machinery} />
            <PlanningForm onAdd={addPlan} existingPlans={plans} machinery={machinery} />
            <LivePlanningTable 
              plans={plans} 
              machinery={machinery}
              onUpdate={updatePlan} 
              onDelete={deletePlan} 
            />
          </div>
        )}

        {activeTab === 'reports' && <ReportSection plans={plans} machinery={machinery} />}
      </main>
    </div>
  );
};

export default App;
