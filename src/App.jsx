import { useState, useMemo, useEffect } from 'react';
import leadsData from './data/leads.json';
import LeadsTable from './components/LeadsTable';
import LeadDetailPanel from './components/LeadDetailPanel';
import OpportunitiesTable from './components/OpportunitiesTable';

function App() {
  // --- STATES ---
  const [leads, setLeads] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [opportunities, setOpportunities] = useState([]);
  
  // 1. LER DADOS DO LOCALSTORAGE NO INÍCIO
  const [searchTerm, setSearchTerm] = useState(
    localStorage.getItem('searchTerm') || ''
  );
  const [statusFilter, setStatusFilter] = useState(
    localStorage.getItem('statusFilter') || 'All'
  );

  const [selectedLead, setSelectedLead] = useState(null);

  // Simula o carregamento dos dados iniciais
  useEffect(() => {
    setTimeout(() => {
      setLeads(leadsData);
      setIsLoading(false);
    }, 1000);
  }, []);

  // 2. SALVAR DADOS NO LOCALSTORAGE QUANDO ELES MUDAM
  useEffect(() => {
    localStorage.setItem('searchTerm', searchTerm);
    localStorage.setItem('statusFilter', statusFilter);
  }, [searchTerm, statusFilter]);

  // --- HANDLERS ---
  const handleSelectLead = (lead) => setSelectedLead(lead);
  const handleClosePanel = () => setSelectedLead(null);

  const handleSaveLead = (updatedLead) => {
    setLeads(prevLeads => prevLeads.map(lead => lead.id === updatedLead.id ? updatedLead : lead));
    handleClosePanel();
  };

  const handleConvertToOpportunity = (leadToConvert) => {
    const newOpportunity = {
      id: Date.now(),
      name: `${leadToConvert.name} Opportunity`,
      accountName: leadToConvert.company,
      stage: 'Prospecting',
    };
    setOpportunities(prev => [...prev, newOpportunity]);
    setLeads(prev => prev.filter(lead => lead.id !== leadToConvert.id));
    handleClosePanel();
  };

  // --- DERIVED DATA ---
  const displayedLeads = useMemo(() => {
    return leads
      .filter(lead => {
        if (statusFilter !== 'All' && lead.status !== statusFilter) return false;
        if (searchTerm &&
            !lead.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
            !lead.company.toLowerCase().includes(searchTerm.toLowerCase())) return false;
        return true;
      })
      .sort((a, b) => b.score - a.score);
  }, [leads, searchTerm, statusFilter]);

  const uniqueStatuses = ['All', ...new Set(leadsData.map(lead => lead.status))];

  if (isLoading) {
    return (
      <div className="bg-slate-900 min-h-screen flex items-center justify-center">
        <h1 className="text-2xl text-cyan-400">Loading Console...</h1>
      </div>
    );
  }

  // --- RENDER ---
  return (
    <div className="bg-slate-900 min-h-screen text-white">
      <div className="container mx-auto p-4 sm:p-8 space-y-10">
        <div>
          <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-cyan-400">Leads</h1>
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <input
              type="text"
              placeholder="Search by name or company..."
              className="flex-grow bg-gray-800 border border-gray-700 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <select
              className="bg-gray-800 border border-gray-700 rounded-md px-4 py-2 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              {uniqueStatuses.map(status => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>
          <LeadsTable leads={displayedLeads} onRowClick={handleSelectLead} />
        </div>
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold mb-6 text-green-400">Opportunities</h2>
          <OpportunitiesTable opportunities={opportunities} />
        </div>
      </div>
      {selectedLead && (
        <LeadDetailPanel
          lead={selectedLead}
          onClose={handleClosePanel}
          onSave={handleSaveLead}
          onConvert={handleConvertToOpportunity}
        />
      )}
    </div>
  );
}

export default App;