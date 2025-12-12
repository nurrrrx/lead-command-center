// Agent configurations for CEC and Sales teams
export const agentRoles = {
  cec: {
    id: 'cec',
    name: 'CEC Agent',
    description: 'Customer Experience Center - handles inbound leads',
    department: 'Customer Experience'
  },
  sales: {
    id: 'sales',
    name: 'Sales Executive',
    description: 'Showroom sales team',
    department: 'Sales'
  },
  manager: {
    id: 'manager',
    name: 'Sales Manager',
    description: 'Branch sales management',
    department: 'Sales'
  }
};

// Mock agent data generator
const firstNames = {
  uae: ['Ahmed', 'Mohammed', 'Khalid', 'Omar', 'Ali', 'Hassan', 'Faisal', 'Rashid', 'Sara', 'Fatima', 'Aisha', 'Mariam', 'Noura', 'Layla', 'Huda', 'Reem'],
  ksa: ['Abdullah', 'Salman', 'Fahad', 'Nasser', 'Sultan', 'Turki', 'Mansour', 'Saud', 'Nouf', 'Reema', 'Lama', 'Sarah', 'Dana', 'Haya', 'Maha', 'Asma']
};

const lastNames = {
  uae: ['Al Maktoum', 'Al Nahyan', 'Al Qassimi', 'Al Sharqi', 'Al Nuaimi', 'Khan', 'Ahmed', 'Hassan', 'Ali', 'Sharma', 'Patel', 'Singh', 'Fernandez', 'Santos'],
  ksa: ['Al Saud', 'Al Rashid', 'Al Otaibi', 'Al Ghamdi', 'Al Qahtani', 'Al Dosari', 'Al Shehri', 'Al Harbi', 'Al Zahrani', 'Al Malki']
};

// Generate deterministic agents
export const agents = {
  uae: {
    cec: Array.from({ length: 12 }, (_, i) => ({
      id: `uae-cec-${i + 1}`,
      firstName: firstNames.uae[i % firstNames.uae.length],
      lastName: lastNames.uae[i % lastNames.uae.length],
      role: 'cec',
      country: 'uae',
      branch: null, // CEC agents are not branch-specific
      hireDate: new Date(2022, Math.floor(Math.random() * 24), 1).toISOString(),
      targetLeadsPerDay: 35 + (i % 5) * 2,
      targetContactRate: 85 + (i % 5),
      targetHotLeadRate: 55 + (i % 8)
    })),
    sales: [
      // SZR branch
      ...Array.from({ length: 8 }, (_, i) => ({
        id: `uae-sales-szr-${i + 1}`,
        firstName: firstNames.uae[(i + 4) % firstNames.uae.length],
        lastName: lastNames.uae[(i + 4) % lastNames.uae.length],
        role: 'sales',
        country: 'uae',
        branch: 'szr',
        hireDate: new Date(2021 + Math.floor(i / 4), (i * 3) % 12, 1).toISOString(),
        targetDeals: 12 + (i % 4),
        targetConversion: 30 + (i % 10)
      })),
      // DFC branch
      ...Array.from({ length: 10 }, (_, i) => ({
        id: `uae-sales-dfc-${i + 1}`,
        firstName: firstNames.uae[(i + 8) % firstNames.uae.length],
        lastName: lastNames.uae[(i + 6) % lastNames.uae.length],
        role: 'sales',
        country: 'uae',
        branch: 'dfc',
        hireDate: new Date(2020 + Math.floor(i / 5), (i * 2) % 12, 1).toISOString(),
        targetDeals: 14 + (i % 4),
        targetConversion: 32 + (i % 8)
      })),
      // Abu Dhabi branch
      ...Array.from({ length: 8 }, (_, i) => ({
        id: `uae-sales-auh-${i + 1}`,
        firstName: firstNames.uae[(i + 2) % firstNames.uae.length],
        lastName: lastNames.uae[(i + 8) % lastNames.uae.length],
        role: 'sales',
        country: 'uae',
        branch: 'abu-dhabi-airport',
        hireDate: new Date(2021, (i * 4) % 12, 1).toISOString(),
        targetDeals: 11 + (i % 5),
        targetConversion: 28 + (i % 12)
      })),
      // Other UAE branches
      ...Array.from({ length: 15 }, (_, i) => {
        const branchList = ['sharjah', 'dubai-airport', 'al-ain', 'rak', 'fujairah'];
        return {
          id: `uae-sales-other-${i + 1}`,
          firstName: firstNames.uae[i % firstNames.uae.length],
          lastName: lastNames.uae[(i + 10) % lastNames.uae.length],
          role: 'sales',
          country: 'uae',
          branch: branchList[i % branchList.length],
          hireDate: new Date(2022, (i * 3) % 12, 1).toISOString(),
          targetDeals: 8 + (i % 6),
          targetConversion: 25 + (i % 15)
        };
      })
    ]
  },
  ksa: {
    cec: Array.from({ length: 15 }, (_, i) => ({
      id: `ksa-cec-${i + 1}`,
      firstName: firstNames.ksa[i % firstNames.ksa.length],
      lastName: lastNames.ksa[i % lastNames.ksa.length],
      role: 'cec',
      country: 'ksa',
      branch: null,
      hireDate: new Date(2022, Math.floor(i / 2), 1).toISOString(),
      targetLeadsPerDay: 32 + (i % 6) * 2,
      targetContactRate: 82 + (i % 8),
      targetHotLeadRate: 52 + (i % 10)
    })),
    sales: [
      // Riyadh branches
      ...Array.from({ length: 12 }, (_, i) => ({
        id: `ksa-sales-riyadh-${i + 1}`,
        firstName: firstNames.ksa[(i + 4) % firstNames.ksa.length],
        lastName: lastNames.ksa[(i + 2) % lastNames.ksa.length],
        role: 'sales',
        country: 'ksa',
        branch: i < 6 ? 'riyadh-olaya' : 'riyadh-exit10',
        hireDate: new Date(2021 + Math.floor(i / 6), (i * 2) % 12, 1).toISOString(),
        targetDeals: 13 + (i % 4),
        targetConversion: 30 + (i % 10)
      })),
      // Jeddah branches
      ...Array.from({ length: 10 }, (_, i) => ({
        id: `ksa-sales-jeddah-${i + 1}`,
        firstName: firstNames.ksa[(i + 8) % firstNames.ksa.length],
        lastName: lastNames.ksa[(i + 5) % lastNames.ksa.length],
        role: 'sales',
        country: 'ksa',
        branch: i < 6 ? 'jeddah-tahlia' : 'jeddah-corniche',
        hireDate: new Date(2020 + Math.floor(i / 5), (i * 3) % 12, 1).toISOString(),
        targetDeals: 12 + (i % 5),
        targetConversion: 28 + (i % 12)
      })),
      // Eastern region
      ...Array.from({ length: 8 }, (_, i) => ({
        id: `ksa-sales-east-${i + 1}`,
        firstName: firstNames.ksa[(i + 2) % firstNames.ksa.length],
        lastName: lastNames.ksa[(i + 7) % lastNames.ksa.length],
        role: 'sales',
        country: 'ksa',
        branch: i < 5 ? 'dammam' : 'khobar',
        hireDate: new Date(2021, (i * 4) % 12, 1).toISOString(),
        targetDeals: 10 + (i % 4),
        targetConversion: 26 + (i % 14)
      })),
      // Other KSA branches
      ...Array.from({ length: 6 }, (_, i) => ({
        id: `ksa-sales-other-${i + 1}`,
        firstName: firstNames.ksa[(i + 12) % firstNames.ksa.length],
        lastName: lastNames.ksa[(i + 3) % lastNames.ksa.length],
        role: 'sales',
        country: 'ksa',
        branch: i < 3 ? 'makkah' : 'madinah',
        hireDate: new Date(2022, (i * 5) % 12, 1).toISOString(),
        targetDeals: 8 + (i % 4),
        targetConversion: 24 + (i % 12)
      }))
    ]
  }
};

// Helper functions
export function getAgentsByCountry(country) {
  if (country === 'all') {
    return {
      cec: [...agents.uae.cec, ...agents.ksa.cec],
      sales: [...agents.uae.sales, ...agents.ksa.sales]
    };
  }
  return agents[country] || { cec: [], sales: [] };
}

export function getAgentsByBranch(branchId) {
  const allSales = [...agents.uae.sales, ...agents.ksa.sales];
  return allSales.filter(a => a.branch === branchId);
}

export function getCECAgents(country = 'all') {
  if (country === 'all') {
    return [...agents.uae.cec, ...agents.ksa.cec];
  }
  return agents[country]?.cec || [];
}

export function getSalesAgents(country = 'all', branch = 'all') {
  let salesAgents;
  if (country === 'all') {
    salesAgents = [...agents.uae.sales, ...agents.ksa.sales];
  } else {
    salesAgents = agents[country]?.sales || [];
  }

  if (branch !== 'all') {
    salesAgents = salesAgents.filter(a => a.branch === branch);
  }

  return salesAgents;
}

export function getAgentById(agentId) {
  const allAgents = [
    ...agents.uae.cec,
    ...agents.uae.sales,
    ...agents.ksa.cec,
    ...agents.ksa.sales
  ];
  return allAgents.find(a => a.id === agentId);
}

export function getAgentFullName(agent) {
  return `${agent.firstName} ${agent.lastName}`;
}

export default agents;
