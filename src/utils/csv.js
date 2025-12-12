// CSV export utilities

// Convert array of objects to CSV string
export function arrayToCSV(data, columns) {
  if (!data || data.length === 0) return '';

  // If columns not specified, use keys from first object
  const cols = columns || Object.keys(data[0]);

  // Header row
  const header = cols.map(col => {
    if (typeof col === 'object') {
      return `"${col.label || col.key}"`;
    }
    return `"${col}"`;
  }).join(',');

  // Data rows
  const rows = data.map(row => {
    return cols.map(col => {
      const key = typeof col === 'object' ? col.key : col;
      let value = row[key];

      // Handle different types
      if (value === null || value === undefined) {
        return '';
      }
      if (typeof value === 'number') {
        return value;
      }
      if (typeof value === 'boolean') {
        return value ? 'Yes' : 'No';
      }
      if (value instanceof Date) {
        return `"${value.toISOString()}"`;
      }
      // Escape quotes and wrap in quotes
      return `"${String(value).replace(/"/g, '""')}"`;
    }).join(',');
  }).join('\n');

  return `${header}\n${rows}`;
}

// Download CSV file
export function downloadCSV(data, filename, columns) {
  const csv = arrayToCSV(data, columns);
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);

  const link = document.createElement('a');
  link.setAttribute('href', url);
  link.setAttribute('download', `${filename}.csv`);
  link.style.visibility = 'hidden';

  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);

  URL.revokeObjectURL(url);
}

// Export leads data
export function exportLeads(leads, filename = 'leads-export') {
  const columns = [
    { key: 'id', label: 'Lead ID' },
    { key: 'name', label: 'Customer Name' },
    { key: 'phone', label: 'Phone' },
    { key: 'email', label: 'Email' },
    { key: 'source', label: 'Source' },
    { key: 'model', label: 'Model Interest' },
    { key: 'status', label: 'Status' },
    { key: 'createdAt', label: 'Created At' },
    { key: 'ageDisplay', label: 'Age' },
    { key: 'slaStatus', label: 'SLA Status' },
    { key: 'assignedTo', label: 'Assigned To' },
    { key: 'value', label: 'Estimated Value' }
  ];

  downloadCSV(leads, filename, columns);
}

// Export branch performance
export function exportBranchPerformance(branches, filename = 'branch-performance') {
  const columns = [
    { key: 'name', label: 'Branch' },
    { key: 'city', label: 'City' },
    { key: 'hotLeads', label: 'Hot Leads' },
    { key: 'testDrives', label: 'Test Drives' },
    { key: 'opportunities', label: 'Opportunities' },
    { key: 'orders', label: 'Orders' },
    { key: 'revenue', label: 'Revenue' },
    { key: 'conversionRate', label: 'Conversion Rate (%)' }
  ];

  downloadCSV(branches, filename, columns);
}

// Export agent metrics
export function exportAgentMetrics(agents, filename = 'agent-performance') {
  const columns = [
    { key: 'name', label: 'Agent Name' },
    { key: 'totalLeads', label: 'Total Leads' },
    { key: 'contacted', label: 'Contacted' },
    { key: 'hotLeads', label: 'Hot Leads' },
    { key: 'contactRate', label: 'Contact Rate (%)' },
    { key: 'hotLeadRate', label: 'Hot Lead Rate (%)' },
    { key: 'avgResponseTime', label: 'Avg Response Time (hrs)' }
  ];

  downloadCSV(agents, filename, columns);
}

// Export channel performance
export function exportChannelPerformance(channels, filename = 'channel-performance') {
  const columns = [
    { key: 'name', label: 'Channel' },
    { key: 'category', label: 'Category' },
    { key: 'leads', label: 'Leads' },
    { key: 'orders', label: 'Orders' },
    { key: 'spend', label: 'Spend' },
    { key: 'revenue', label: 'Revenue' },
    { key: 'cpl', label: 'CPL' },
    { key: 'roi', label: 'ROI (%)' }
  ];

  downloadCSV(channels, filename, columns);
}

export default {
  arrayToCSV,
  downloadCSV,
  exportLeads,
  exportBranchPerformance,
  exportAgentMetrics,
  exportChannelPerformance
};
