import { format, getHours } from 'date-fns';

export function calculateCallInsights(records) {
  const totalCalls = records.length;
  const totalDuration = records.reduce((sum, record) => sum + record.duration, 0);
  const totalDataUsage = records.reduce((sum, record) => sum + record.dataUsage, 0);
  const totalCost = records.reduce((sum, record) => sum + record.cost, 0);
  const averageCallDuration = totalCalls > 0 ? totalDuration / totalCalls : 0;

  return {
    totalCalls,
    totalDuration,
    totalDataUsage,
    totalCost,
    averageCallDuration
  };
}

export function getTopCallers(records, limit = 10) {
  const callerMap = new Map();
  
  records.forEach(record => {
    const existing = callerMap.get(record.phoneNumber);
    if (existing) {
      existing.callCount++;
      existing.totalDuration += record.duration;
    } else {
      callerMap.set(record.phoneNumber, {
        callCount: 1,
        totalDuration: record.duration,
        location: record.location
      });
    }
  });

  return Array.from(callerMap.entries())
    .map(([phoneNumber, data]) => ({
      phoneNumber,
      ...data
    }))
    .sort((a, b) => b.callCount - a.callCount)
    .slice(0, limit);
}

export function getPeakHours(records) {
  const hourlyData = new Map();
  
  // Initialize all hours
  for (let i = 0; i < 24; i++) {
    hourlyData.set(i, 0);
  }
  
  records.forEach(record => {
    const hour = getHours(record.timestamp);
    hourlyData.set(hour, (hourlyData.get(hour) || 0) + 1);
  });

  return Array.from(hourlyData.entries())
    .map(([hour, callCount]) => ({ hour, callCount }))
    .sort((a, b) => a.hour - b.hour);
}

export function getDataUsageTrends(records) {
  const dailyUsage = new Map();
  
  records.forEach(record => {
    const dateKey = format(record.timestamp, 'yyyy-MM-dd');
    dailyUsage.set(dateKey, (dailyUsage.get(dateKey) || 0) + record.dataUsage);
  });

  return Array.from(dailyUsage.entries())
    .map(([date, usage]) => ({ date, usage: Math.round(usage * 100) / 100 }))
    .sort((a, b) => a.date.localeCompare(b.date));
}

export function filterCDRRecords(records, filters) {
  return records.filter(record => {
    // Call type filter
    if (filters.callType && filters.callType !== 'all' && record.callType !== filters.callType) {
      return false;
    }
    
    // Date range filter
    if (filters.dateRange) {
      const recordDate = record.timestamp;
      if (recordDate < filters.dateRange.start || recordDate > filters.dateRange.end) {
        return false;
      }
    }
    
    // Search term filter
    if (filters.searchTerm) {
      const searchLower = filters.searchTerm.toLowerCase();
      return record.phoneNumber.toLowerCase().includes(searchLower) ||
             record.location.toLowerCase().includes(searchLower);
    }
    
    return true;
  });
}

export function formatDuration(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remainingSeconds = seconds % 60;
  
  if (hours > 0) {
    return `${hours}h ${minutes}m ${remainingSeconds}s`;
  } else if (minutes > 0) {
    return `${minutes}m ${remainingSeconds}s`;
  } else {
    return `${remainingSeconds}s`;
  }
}