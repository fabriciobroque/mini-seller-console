function LeadsTable({ leads, onRowClick }) {
  // NOVO: Adiciona a verificação de lista vazia
  if (leads.length === 0) {
    return (
      <div className="bg-gray-900 text-center py-10 px-6 rounded-lg">
        <h3 className="text-xl font-semibold text-white">No Leads Found</h3>
        <p className="text-gray-400 mt-2">Try adjusting your search or filter criteria.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-700">
        <thead className="bg-gray-800">
          <tr>
            {/* MUDANÇA: px-3 py-3 sm:px-6 */}
            <th className="px-3 py-3 sm:px-6 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Name</th>
            <th className="px-3 py-3 sm:px-6 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Company</th>
            <th className="px-3 py-3 sm:px-6 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Email</th>
            <th className="px-3 py-3 sm:px-6 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Status</th>
            <th className="px-3 py-3 sm:px-6 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Score</th>
          </tr>
        </thead>
        <tbody className="bg-gray-900 divide-y divide-gray-800">
          {leads.map((lead) => (
            <tr
              key={lead.id}
              className="hover:bg-gray-800/50 cursor-pointer"
              onClick={() => onRowClick(lead)}
            >
              {/* MUDANÇA: px-3 py-4 sm:px-6 */}
              <td className="px-3 py-4 sm:px-6 whitespace-nowrap text-sm font-medium text-white">{lead.name}</td>
              <td className="px-3 py-4 sm:px-6 whitespace-nowrap text-sm text-gray-300">{lead.company}</td>
              <td className="px-3 py-4 sm:px-6 whitespace-nowrap text-sm text-gray-300">{lead.email}</td>
              <td className="px-3 py-4 sm:px-6 whitespace-nowrap text-sm text-gray-300">{lead.status}</td>
              <td className="px-3 py-4 sm:px-6 whitespace-nowrap text-sm font-bold text-cyan-400">{lead.score}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default LeadsTable;