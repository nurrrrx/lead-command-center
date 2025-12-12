import React, { createContext, useContext, useReducer, useMemo } from 'react';

// Initial filter state
const initialState = {
  period: 'mtd', // mtd, qtd, ytd, custom
  year: 2025,
  month: 12,
  country: 'all', // all, uae, ksa
  brand: 'all', // all, toyota, lexus, honda, byd-uae, byd-ksa, jeep, volvo, dodge, ram, chrysler
  channel: 'all', // all, retail, corporate, fleet
  branch: 'all', // all or specific branch name
  dateRange: {
    start: null,
    end: null
  }
};

// Action types
const SET_FILTER = 'SET_FILTER';
const SET_MULTIPLE_FILTERS = 'SET_MULTIPLE_FILTERS';
const RESET_FILTERS = 'RESET_FILTERS';
const SET_DATE_RANGE = 'SET_DATE_RANGE';

// Reducer
function filterReducer(state, action) {
  switch (action.type) {
    case SET_FILTER:
      return {
        ...state,
        [action.key]: action.value
      };
    case SET_MULTIPLE_FILTERS:
      return {
        ...state,
        ...action.filters
      };
    case RESET_FILTERS:
      return initialState;
    case SET_DATE_RANGE:
      return {
        ...state,
        period: 'custom',
        dateRange: action.dateRange
      };
    default:
      return state;
  }
}

// Create context
const FilterContext = createContext(null);

// Provider component
export function FilterProvider({ children }) {
  const [filters, dispatch] = useReducer(filterReducer, initialState);

  // Memoized actions
  const actions = useMemo(() => ({
    setFilter: (key, value) => {
      dispatch({ type: SET_FILTER, key, value });
    },
    setMultipleFilters: (filters) => {
      dispatch({ type: SET_MULTIPLE_FILTERS, filters });
    },
    resetFilters: () => {
      dispatch({ type: RESET_FILTERS });
    },
    setDateRange: (start, end) => {
      dispatch({ type: SET_DATE_RANGE, dateRange: { start, end } });
    }
  }), []);

  // Calculate date range based on period
  const dateRange = useMemo(() => {
    if (filters.period === 'custom' && filters.dateRange.start && filters.dateRange.end) {
      return filters.dateRange;
    }

    const year = filters.year;
    const month = filters.month;
    const now = new Date(year, month - 1, 15); // Middle of the month for safety

    let start, end;

    switch (filters.period) {
      case 'mtd':
        start = new Date(year, month - 1, 1);
        end = new Date(year, month - 1, new Date(year, month, 0).getDate());
        break;
      case 'qtd':
        const quarterStartMonth = Math.floor((month - 1) / 3) * 3;
        start = new Date(year, quarterStartMonth, 1);
        end = new Date(year, month - 1, new Date(year, month, 0).getDate());
        break;
      case 'ytd':
        start = new Date(year, 0, 1);
        end = new Date(year, month - 1, new Date(year, month, 0).getDate());
        break;
      default:
        start = new Date(year, month - 1, 1);
        end = new Date(year, month - 1, new Date(year, month, 0).getDate());
    }

    return { start, end };
  }, [filters.period, filters.year, filters.month, filters.dateRange]);

  // Context value
  const value = useMemo(() => ({
    filters,
    dateRange,
    ...actions
  }), [filters, dateRange, actions]);

  return (
    <FilterContext.Provider value={value}>
      {children}
    </FilterContext.Provider>
  );
}

// Custom hook to use filters
export function useFilters() {
  const context = useContext(FilterContext);
  if (!context) {
    throw new Error('useFilters must be used within a FilterProvider');
  }
  return context;
}

export default FilterContext;
