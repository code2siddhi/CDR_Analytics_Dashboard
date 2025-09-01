import React, { useState, useMemo } from 'react';
import { Phone, Clock, Database, DollarSign } from 'lucide-react';
import { sampleCDRData } from '../data/cdrData';
import { calculateCallInsights, getTopCallers, getPeakHours, getDataUsageTrends, filterCDRRecords, formatDuration } from '../utils/analytics';
import { StatsCard } from './StatsCard';
import { FilterPanel } from './FilterPanel';
import { TopCallersChart } from './TopCallersChart';
import { PeakHoursChart } from './PeakHoursChart';
import { CallTypeChart } from './CallTypeChart';
import { DataUsageChart } from './DataUsageChart';
import { CallRecordsTable } from './CallRecordsTable';
import { format, subDays } from 'date-fns';

export function Dashboard() {
  const [searchTerm, setSearchTerm] = useState('');
  const [callTypeFilter, setCallTypeFilter] = useState('all');
  const [dateRange, setDateRange] = useState({
    start: format(subDays(new Date(), 30), 'yyyy-MM-dd'),
    end: format(new Date(), 'yyyy-MM-dd')
  });

  const filteredRecords = useMemo(() => {
    return filterCDRRecords(sampleCDRData, {
      callType: callTypeFilter,
      dateRange: {
        start: new Date(dateRange.start),
        end: new Date(dateRange.end)
      },
      searchTerm
    });
  }, [searchTerm, callTypeFilter, dateRange]);

  const insights = useMemo(() => calculateCallInsights(filteredRecords), [filteredRecords]);
  const topCallers = useMemo(() => getTopCallers(filteredRecords, 8), [filteredRecords]);
  const peakHours = useMemo(() => getPeakHours(filteredRecords), [filteredRecords]);
  const dataUsageTrends = useMemo(() => getDataUsageTrends(filteredRecords), [filteredRecords]);
//javascript code above
  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <div className="p-6 max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white mb-2">CDR Analytics Dashboard</h1>
          <p className="text-gray-400">Comprehensive call detail records analysis and insights</p>
        </div>

        {/* Filters */}
        <div className="mb-8">
          <FilterPanel
            searchTerm={searchTerm}
            onSearchChange={setSearchTerm}
            callTypeFilter={callTypeFilter}
            onCallTypeChange={setCallTypeFilter}
            dateRange={dateRange}
            onDateRangeChange={setDateRange}
          />
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <StatsCard
            title="Total Calls"
            value={insights.totalCalls.toLocaleString()}
            subtitle="All call types included"
            icon={<Phone className="w-6 h-6" />}
            trend={{ value: 12.5, isPositive: true }}
          />
          <StatsCard
            title="Total Duration"
            value={formatDuration(insights.totalDuration)}
            subtitle="Combined call time"
            icon={<Clock className="w-6 h-6" />}
            trend={{ value: 8.3, isPositive: true }}
          />
          <StatsCard
            title="Data Usage"
            value={`${insights.totalDataUsage.toFixed(1)} MB`}
            subtitle="Total data consumed"
            icon={<Database className="w-6 h-6" />}
            trend={{ value: 5.7, isPositive: false }}
          />
          <StatsCard
            title="Total Cost"
            value={`$${insights.totalCost.toFixed(2)}`}
            subtitle="Call charges"
            icon={<DollarSign className="w-6 h-6" />}
            trend={{ value: 15.2, isPositive: true }}
          />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          <TopCallersChart topCallers={topCallers} />
          <PeakHoursChart hourlyData={peakHours} />
          <CallTypeChart records={filteredRecords} />
          <DataUsageChart usageData={dataUsageTrends} />
        </div>

        {/* Call Records Table */}
        <CallRecordsTable records={filteredRecords} />
      </div>
    </div>
  );
}