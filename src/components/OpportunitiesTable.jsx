function OpportunitiesTable({ opportunities }) {
  
  if (opportunities.length === 0) {
    return <p className="text-gray-400">No opportunities yet. Convert a qualified lead to get started!</p>;
  }

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full divide-y divide-gray-700">
        <thead className="bg-gray-800">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Opportunity Name</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Account Name</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Stage</th>
          </tr>
        </thead>
        <tbody className="bg-gray-900 divide-y divide-gray-800">
          {opportunities.map((opp) => (
            <tr key={opp.id}>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-white">{opp.name}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{opp.accountName}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-300">{opp.stage}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default OpportunitiesTable;