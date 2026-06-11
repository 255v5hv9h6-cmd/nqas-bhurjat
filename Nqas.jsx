import React, { useState, useEffect, useMemo } from 'react';

// Preloaded Dataset explicitly parsed from the HWC BHURJAT NQAS matrix
const initialData = [
  { id: 1, ref: "ME A1.1", dept: "A: Service Provision", element: "Maternal Health", checkpoint: "First aid, referral & follow up services for high risk pregnancies are provided", verification: "APH, PIH, Pre eclampsia, Severe Anaemia, IUGR, Multiple pregnancies", compliance: 1, gapType: "training required", level: "Facility", responsibility: "m.o. ic", timeline: "14 days", remarks: "Continuous monitoring required" },
  { id: 2, ref: "ME A1.1", dept: "A: Service Provision", element: "Maternal Health", checkpoint: "Availability of Normal Vaginal delivery services and referral services for Obstetrics emergencies", verification: "Normal Delivery using partograph, danger signs, post delivery 24 hr stay", compliance: 0, gapType: "infrastructure gap", level: "Facility", responsibility: "m.o.ic", timeline: "30 days", remarks: "Labor room infrastructure requires upgrades" },
  { id: 3, ref: "ME A1.1", dept: "A: Service Provision", element: "Maternal Health", checkpoint: "Availability of prompt referral services for Obstetrics emergencies", verification: "PPH, Eclampsia, Sepsis response tracking", compliance: 0, gapType: "training required", level: "Facility", responsibility: "m.o.ic", timeline: "14 days", remarks: "Retraining loops planned" },
  { id: 4, ref: "ME A1.2", dept: "A: Service Provision", element: "Neonatal & Infant", checkpoint: "The facility provides Neonatal & Infant Health services", verification: "Identification, primary management & prompt referral of sick new born & infant", compliance: 0, gapType: "training required", level: "Facility", responsibility: "m.o.ic", timeline: "14 days", remarks: "retraining under NSSK recommended" },
  { id: 5, ref: "ME A1.2", dept: "A: Service Provision", element: "Neonatal & Infant", checkpoint: "Availability of post natal new born care services", verification: "Essential New born care including new born resuscitation", compliance: 0, gapType: "training required", level: "Facility", responsibility: "m.o.ic", timeline: "14 days", remarks: "Module mapping required" },
  { id: 6, ref: "ME A1.3", dept: "A: Service Provision", element: "Childhood & Adolescent", checkpoint: "The facility provides Childhood & Adolescent health services", verification: "Identification, primary management, referral & follow up services", compliance: 1, gapType: "training required", level: "Facility", responsibility: "m.o.ic", timeline: "14 days", remarks: "Tracking lines need verification" },
  { id: 7, ref: "ME A1.5", dept: "A: Service Provision", element: "NTEP/RNTCP", checkpoint: "Preventive & promotive measures under NTEP", verification: "Community engagement, facilitate referral, promote treatment completion & reduce stigma", compliance: 1, gapType: "community mapping", level: "Subcenter", responsibility: "c.h.o.", timeline: "14 days", remarks: "Motivational camps organized" },
  { id: 8, ref: "ME A1.5", dept: "A: Service Provision", element: "NTEP/RNTCP", checkpoint: "Case detection, treatment, referral & follow up of cases under NTEP", verification: "Early identification, link with designed microscopy centre, compliance monitoring", compliance: 1, gapType: "compliance review", level: "Subcenter", responsibility: "c.h.o.", timeline: "7 days", remarks: "Monitoring of cards ongoing" },
  { id: 9, ref: "ME A1.5", dept: "A: Service Provision", element: "NLEP", checkpoint: "Preventive & promotive measures under NLEP", verification: "Community engagement, promote treatment completion, stigma reduction", compliance: 0, gapType: "training required", level: "Facility", responsibility: "m.o. ic", timeline: "14 days", remarks: "Leprosy diagnostic protocols require focus" },
  { id: 10, ref: "ME B1.1", dept: "B: Patient Rights", element: "Information", checkpoint: "List of Available drugs prominently displayed", verification: "Updated as per current stock on standard display board", compliance: 0, gapType: "administrative", level: "Facility", responsibility: "c.h.o.", timeline: "15 days", remarks: "Daily dynamic stock board configuration required" },
  { id: 11, ref: "ME B1.1", dept: "B: Patient Rights", element: "Information", checkpoint: "All signages are of uniform colour, user friendly & in local language", verification: "Information available in local script, high contrast formatting", compliance: 0, gapType: "administrative", level: "Facility", responsibility: "m.o.i/c", timeline: "15 days", remarks: "Internal layout sign panel procurement mapped" },
  { id: 12, ref: "ME C1.1", dept: "C: Inputs", element: "Infrastructure", checkpoint: "Demarcated space for Laboratory / diagnostics", verification: "Lab space is clean and adequate for carrying out standard point of care testing", compliance: 0, gapType: "demarcation step", level: "Facility", responsibility: "c.h.o.", timeline: "14 days", remarks: "Separate partition setup needed" },
  { id: 13, ref: "ME C1.1", dept: "C: Inputs", element: "Infrastructure", checkpoint: "Availability of separate room for delivery with required amenities", verification: "Labour table with functional mattress, New born care corner setup complete", compliance: 0, gapType: "administrative", level: "Facility", responsibility: "m.o.i/c", timeline: "1 month", remarks: "Space exists but structural segregation is needed" },
  { id: 14, ref: "ME D1.1", dept: "D: Support Services", element: "Equipment", checkpoint: "All the measuring equipment/ instrument are calibrated", verification: "Weighing machine, BP apparatus verification stamps checked once in 6 months", compliance: 0, gapType: "administrative", level: "Facility", responsibility: "m.o. i/c", timeline: "1 month", remarks: "Calibration cycle overdue" },
  { id: 15, ref: "ME F5.1", dept: "F: Infection Control", element: "Waste Management", checkpoint: "There is no mixing of the Biomedical & general waste", verification: "Segregation at generation source using designated color coded bins", compliance: 0, gapType: "facility level", level: "Facility", responsibility: "CHO", timeline: "15 days", remarks: "Compliance verification rounds needed" }
];

export default function NqasDashboard() {
  const [data, setData] = useState(() => {
    const saved = localStorage.getItem('nqas_bhurjat_data');
    return saved ? JSON.parse(saved) : initialData;
  });
  const [activeTab, setActiveTab] = useState('checklist');
  const [selectedDept, setSelectedDept] = useState('ALL');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    localStorage.setItem('nqas_bhurjat_data', JSON.stringify(data));
  }, [data]);

  // Dynamic Metrics Recalculator Engine
  const stats = useMemo(() => {
    const total = data.length;
    const maxScore = total * 2;
    const currentScore = data.reduce((sum, item) => sum + Number(item.compliance), 0);
    const percentage = maxScore > 0 ? ((currentScore / maxScore) * 100).toFixed(1) : 0;
    const gaps = data.filter(item => Number(item.compliance) < 2).length;
    return { percentage, currentScore, maxScore, total, gaps };
  }, [data]);

  const uniqueDepartments = useMemo(() => {
    return ['ALL', ...new Set(data.map(item => item.dept))];
  }, [data]);

  const filteredData = useMemo(() => {
    return data.filter(item => {
      const matchDept = selectedDept === 'ALL' || item.dept === selectedDept;
      const matchSearch = item.checkpoint.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.ref.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          item.responsibility.toLowerCase().includes(searchTerm.toLowerCase());
      return matchDept && matchSearch;
    });
  }, [data, selectedDept, searchTerm]);

  const updateCell = (id, field, value) => {
    setData(prev => prev.map(item => {
      if (item.id === id) {
        return { ...item, [field]: field === 'compliance' ? Number(value) : value };
      }
      return item;
    }));
  };

  const resetData = () => {
    if(window.confirm("Reset all changes back to HWC Bhurjat's base plan?")) {
      setData(initialData);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Mobile-Friendly Header */}
      <header className="bg-emerald-700 text-white px-4 py-4 shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex flex-col gap-2 sm:flex-row sm:justify-between sm:items-center">
          <div>
            <h1 className="text-xl font-bold tracking-tight">NQAS HWC BHURJAT</h1>
            <p className="text-emerald-100 text-xs">Interactive Internal Matrix & Gap Tracker</p>
          </div>
          <button 
            onClick={resetData}
            className="self-start sm:self-center bg-emerald-800 hover:bg-emerald-900 text-white text-xs font-semibold py-1.5 px-3 rounded shadow transition"
          >
            Reset Metrics
          </button>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-3 py-6">
        {/* Real-time Status Analytics Cards */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-6">
          <div className="bg-white p-3 rounded-xl shadow-sm border border-slate-200">
            <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">NQAS Live Score</span>
            <span className="text-2xl font-black text-emerald-600 block mt-1">{stats.percentage}%</span>
            <span className="text-[10px] text-slate-500 font-medium">({stats.currentScore} / {stats.maxScore} Pts)</span>
          </div>
          <div className="bg-white p-3 rounded-xl shadow-sm border border-slate-200">
            <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Total Indicators</span>
            <span className="text-2xl font-black text-slate-800 block mt-1">{stats.total}</span>
            <span className="text-[10px] text-slate-400 block font-medium">Mapped internal criteria</span>
          </div>
          <div className="bg-white p-3 rounded-xl shadow-sm border border-slate-200">
            <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Open Gaps Matrix</span>
            <span className="text-2xl font-black text-rose-600 block mt-1">{stats.gaps}</span>
            <span className="text-[10px] text-rose-400 block font-medium">Score 0 or 1 tracking points</span>
          </div>
          <div className="bg-white p-3 rounded-xl shadow-sm border border-slate-200">
            <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">Auto-Save Memory</span>
            <span className="text-2xl font-black text-sky-600 block mt-1">Active</span>
            <span className="text-[10px] text-slate-400 block font-medium">Synced to iPhone Cache</span>
          </div>
        </section>

        {/* Dynamic Navigation Architecture Tabs */}
        <div className="flex border-b border-slate-200 mb-6">
          <button
            onClick={() => setActiveTab('checklist')}
            className={`py-3 px-4 font-bold text-xs border-b-2 tracking-wide transition-all ${
              activeTab === 'checklist' ? 'border-emerald-600 text-emerald-600' : 'border-transparent text-slate-400'
            }`}
          >
            📋 REF_MATRIX CHECKLIST
          </button>
          <button
            onClick={() => setActiveTab('report')}
            className={`py-3 px-4 font-bold text-xs border-b-2 tracking-wide transition-all ${
              activeTab === 'report' ? 'border-blue-600 text-blue-600' : 'border-transparent text-slate-400'
            }`}
          >
            📊 EXECUTIVE GAP ASSESSMENT
          </button>
        </div>

        {/* TAB 1: THE INTERACTIVE CHECKLIST MATRIX */}
        {activeTab === 'checklist' && (
          <section className="space-y-4">
            {/* Context Dropdown & Search Filters */}
            <div className="bg-white p-3 rounded-xl shadow-sm border border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Filter by Department</label>
                <select
                  value={selectedDept}
                  onChange={(e) => setSelectedDept(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs font-semibold text-slate-700 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                >
                  {uniqueDepartments.map(dept => (
                    <option key={dept} value={dept}>{dept === 'ALL' ? 'Show All Departments' : dept}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1">Search Key Terms / Ref</label>
                <input
                  type="text"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  placeholder="Search criteria, responsibility track..."
                  className="w-full bg-slate-50 border border-slate-200 rounded-lg p-2 text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-emerald-500"
                />
              </div>
            </div>

            {/* Matrix Data Stack */}
            <div className="bg-white shadow-sm rounded-xl border border-slate-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 text-slate-400 font-bold uppercase border-b border-slate-200 tracking-wider text-[10px]">
                      <th className="p-3 w-16">Ref</th>
                      <th className="p-3 w-64">Assessment Checkpoint</th>
                      <th className="p-3 w-28">Compliance Matrix</th>
                      <th className="p-3 w-36">Intervention Type</th>
                      <th className="p-3 w-32">Responsibility</th>
                      <th className="p-3 w-24">Timeline</th>
                      <th className="p-3 w-40">Remarks / Log</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 font-medium">
                    {filteredData.map(item => (
                      <tr key={item.id} className="hover:bg-slate-50/50 transition-colors align-top">
                        <td className="p-3 font-mono font-bold text-slate-500 bg-slate-50/30">{item.ref}</td>
                        <td className="p-3 space-y-1">
                          <p className="text-slate-800 font-semibold leading-normal">{item.checkpoint}</p>
                          <p className="text-[10px] text-slate-400 italic font-normal leading-relaxed">{item.verification}</p>
                        </td>
                        <td className="p-2">
                          <select
                            value={item.compliance}
                            onChange={(e) => updateCell(item.id, 'compliance', e.target.value)}
                            className={`w-full text-xs font-bold p-1.5 rounded-md border focus:outline-none ${
                              item.compliance === 2 ? 'bg-green-50 text-green-700 border-green-200' :
                              item.compliance === 1 ? 'bg-amber-50 text-amber-700 border-amber-200' :
                              'bg-rose-50 text-rose-700 border-rose-200'
                            }`}
                          >
                            <option value={2}>Full (2)</option>
                            <option value={1}>Partial (1)</option>
                            <option value={0}>Non-Compliant (0)</option>
                          </select>
                        </td>
                        <td className="p-2">
                          <input
                            type="text"
                            value={item.gapType}
                            onChange={(e) => updateCell(item.id, 'gapType', e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded p-1 text-[11px] focus:bg-white focus:outline-none"
                          />
                        </td>
                        <td className="p-2">
                          <input
                            type="text"
                            value={item.responsibility}
                            onChange={(e) => updateCell(item.id, 'responsibility', e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded p-1 text-[11px] font-semibold text-slate-600 focus:bg-white focus:outline-none"
                          />
                        </td>
                        <td className="p-2">
                          <input
                            type="text"
                            value={item.timeline}
                            onChange={(e) => updateCell(item.id, 'timeline', e.target.value)}
                            className="w-full bg-slate-50 border border-slate-200 rounded p-1 text-[11px] text-slate-500 focus:bg-white focus:outline-none"
                          />
                        </td>
                        <td className="p-2">
                          <textarea
                            value={item.remarks}
                            onChange={(e) => updateCell(item.id, 'remarks', e.target.value)}
                            rows={1}
                            className="w-full bg-slate-50 border border-slate-200 rounded p-1 text-[11px] text-slate-500 focus:bg-white focus:outline-none resize-y"
                          />
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        )}

        {/* TAB 2: LIVE STRATEGIC GAP REPORT GENERATOR */}
        {activeTab === 'report' && (
          <section className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 space-y-6">
            <div className="border-b pb-4 flex flex-col gap-2 sm:flex-row sm:justify-between sm:items-center">
              <div>
                <h2 class="text-base font-black text-slate-800">NQAS Deficit Action Matrix</h2>
                <p className="text-xs text-slate-400 mt-0.5">Automated compilation showcasing active infrastructure and clinical workflow gaps.</p>
              </div>
              <button 
                onClick={() => window.print()}
                className="self-start sm:self-center bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold py-1.5 px-3 rounded shadow transition"
              >
                Export PDF
              </button>
            </div>

            {/* Isolated Deficit Action Cards Block */}
            <div className="space-y-3">
              {data.filter(item => Number(item.compliance) < 2).length === 0 ? (
                <div className="p-6 text-center bg-green-50 rounded-xl border border-green-100">
                  <p className="text-xs font-bold text-green-700">🎉 Outstanding Status! No operational gaps detected across current monitoring sweeps.</p>
                </div>
              ) : (
                data.filter(item => Number(item.compliance) < 2).map(gap => (
                  <div key={gap.id} className="p-3 rounded-xl border border-rose-100 bg-rose-50/20 grid grid-cols-1 md:grid-cols-4 gap-2 text-xs">
                    <div className="md:col-span-2 space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-black text-rose-700 bg-rose-100/60 px-1.5 py-0.5 rounded text-[10px]">{gap.ref}</span>
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{gap.dept}</span>
                      </div>
                      <p className="font-bold text-slate-800 leading-tight">{gap.checkpoint}</p>
                      <p className="text-[10px] text-slate-400 font-normal">{gap.verification}</p>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[9px] font-bold text-slate-400 block uppercase tracking-wider">Strategic Intervention Required</span>
                      <p className="font-semibold text-slate-700 capitalize italic">{gap.gapType || 'Unassigned Action Category'}</p>
                      <span className="inline-block mt-1 px-2 py-0.5 rounded font-bold text-[9px] bg-rose-100 text-rose-800">
                        Score: {gap.compliance}
                      </span>
                    </div>
                    <div className="space-y-1">
                      <span className="text-[9px] font-bold text-slate-400 block uppercase tracking-wider">Assigned Task Force Track</span>
                      <p className="font-bold text-slate-800 uppercase">{gap.responsibility || 'Pending Assignment'}</p>
                      <p className="text-[10px] text-slate-500 font-medium">Target window: {gap.timeline || 'Immediate'}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
