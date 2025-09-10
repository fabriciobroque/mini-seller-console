import { useState, useEffect } from 'react';

// Adiciona a nova prop onConvert
function LeadDetailPanel({ lead, onClose, onSave, onConvert }) {
  const [formData, setFormData] = useState({ ...lead });
  const [error, setError] = useState('');

  useEffect(() => {
    setFormData({ ...lead });
  }, [lead]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const validateEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
  };

  const handleSave = () => {
    if (!validateEmail(formData.email)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    onSave(formData);
  };

  if (!lead) return null;
  
  const statusOptions = ['New', 'Contacted', 'Qualified', 'Unqualified'];

  return (
    <div className="fixed inset-0 bg-black/60 z-10" onClick={onClose}>
      <div
        className="fixed top-0 right-0 h-full w-full sm:max-w-md bg-gray-900 shadow-xl z-20 p-8 text-white flex flex-col" // A MUDANÇA ESTÁ AQUI
        onClick={(e) => e.stopPropagation()}
      >
        {/* --- CABEÇALHO --- */}
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-cyan-400">{formData.name}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white text-2xl">&times;</button>
        </div>

        {/* --- CORPO DO FORMULÁRIO --- */}
        <div className="flex-grow space-y-6">
          <div>
            <label className="text-sm font-medium text-gray-400">Company</label>
            <p className="text-lg mt-1">{formData.company}</p>
          </div>

          {/* 3. Campos editáveis */}
          <div>
            <label htmlFor="email" className="text-sm font-medium text-gray-400">Email</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full bg-gray-800 border border-gray-700 rounded-md px-3 py-2 mt-1 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
            />
          </div>
          <div>
            <label htmlFor="status" className="text-sm font-medium text-gray-400">Status</label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              className="w-full bg-gray-800 border border-gray-700 rounded-md px-3 py-2 mt-1 text-white focus:outline-none focus:ring-2 focus:ring-cyan-500"
            >
              {statusOptions.map(option => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          </div>
          
          {/* Exibição de Erro */}
          {error && <p className="text-sm text-red-500">{error}</p>}
        </div>

        {/* --- RODAPÉ COM BOTÕES --- */}
        <div className="flex justify-between items-center pt-4">
          <div>
            {/* O botão de conversão só aparece para leads qualificados */}
            {formData.status === 'Qualified' && (
              <button
                onClick={() => onConvert(formData)}
                className="px-4 py-2 bg-green-600 rounded-md hover:bg-green-500 font-semibold"
              >
                Convert to Opportunity
              </button>
            )}
          </div>
          <div className="flex gap-4">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-gray-700 rounded-md hover:bg-gray-600"
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              className="px-4 py-2 bg-cyan-600 rounded-md hover:bg-cyan-500 font-semibold"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default LeadDetailPanel;