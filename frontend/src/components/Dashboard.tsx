import React, { useState, useEffect } from 'react';
import {
  Box,
  Container,
  Paper,
  Typography,
  CircularProgress,
  Alert,
} from '@mui/material';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
} from 'chart.js';
import { Bar, Line, Doughnut } from 'react-chartjs-2';

import FilterPanel from './FilterPanel';
import SummaryCards from './SummaryCards';
import apiService, { Filters, FilterOptions, ChartData, SummaryStats } from '../services/api';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
);

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D', '#FFC658', '#FF7C7C'];

const Dashboard: React.FC = () => {
  const [filters, setFilters] = useState<Filters>({});
  const [filterOptions, setFilterOptions] = useState<FilterOptions | null>(null);
  const [summaryStats, setSummaryStats] = useState<SummaryStats | null>(null);
  const [chartData, setChartData] = useState<{
    salesByYearVolume: ChartData | null;
    yearlySalesValue: ChartData | null;
    monthlyTrend: ChartData | null;
    marketShare: ChartData | null;
  }>({
    salesByYearVolume: null,
    yearlySalesValue: null,
    monthlyTrend: null,
    marketShare: null,
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadFilterOptions();
  }, []);

  useEffect(() => {
    if (filterOptions) {
      loadDashboardData();
    }
  }, [filters, filterOptions]);

  const loadFilterOptions = async () => {
    try {
      const options = await apiService.getFilterOptions();
      setFilterOptions(options);
    } catch (err) {
      setError('Failed to load filter options');
      console.error('Error loading filter options:', err);
    }
  };

  const loadDashboardData = async () => {
    setLoading(true);
    setError(null);
    
    try {
      const [
        summaryStatsData,
        salesByYearVolumeData,
        yearlySalesValueData,
        monthlyTrendData,
        marketShareData,
      ] = await Promise.all([
        apiService.getSummaryStats(filters),
        apiService.getSalesByYearVolume(filters),
        apiService.getYearlySalesValue(filters),
        apiService.getMonthlyTrend(filters),
        apiService.getMarketShare(filters),
      ]);

      setSummaryStats(summaryStatsData);
      setChartData({
        salesByYearVolume: salesByYearVolumeData,
        yearlySalesValue: yearlySalesValueData,
        monthlyTrend: monthlyTrendData,
        marketShare: marketShareData,
      });
    } catch (err) {
      setError('Failed to load dashboard data');
      console.error('Error loading dashboard data:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleFiltersChange = (newFilters: Filters) => {
    setFilters(newFilters);
  };

  const getChartOptions = (title: string) => ({
    responsive: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
      title: {
        display: true,
        text: title,
        font: {
          size: 16,
          weight: 'bold' as const,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  });

  const getDoughnutOptions = (title: string) => ({
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom' as const,
      },
      title: {
        display: true,
        text: title,
        font: {
          size: 16,
          weight: 'bold' as const,
        },
      },
    },
  });

  if (loading && !filterOptions) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="100vh">
        <CircularProgress size={60} />
      </Box>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ py: 4 }}>
      <Typography variant="h3" component="h1" gutterBottom align="center" sx={{ mb: 4, fontWeight: 'bold' }}>
        FMCG Retail Analytics Dashboard
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {error}
        </Alert>
      )}

      <Box sx={{ display: 'flex', gap: 3, flexDirection: { xs: 'column', md: 'row' } }}>
        {/* Filter Panel */}
        <Box sx={{ width: { xs: '100%', md: '300px' }, flexShrink: 0 }}>
          <FilterPanel
            filterOptions={filterOptions}
            filters={filters}
            onFiltersChange={handleFiltersChange}
          />
        </Box>

        {/* Dashboard Content */}
        <Box sx={{ flexGrow: 1 }}>
          {/* Summary Cards */}
          {summaryStats && (
            <SummaryCards stats={summaryStats} />
          )}

          {/* Charts Grid */}
          <Box sx={{ 
            display: 'grid', 
            gridTemplateColumns: { xs: '1fr', lg: '1fr 1fr' }, 
            gap: 3, 
            mt: 2 
          }}>
            {/* Sales by Year and Volume - Horizontal Bar Chart */}
            <Paper sx={{ p: 3, height: 400 }}>
              {chartData.salesByYearVolume ? (
                <Bar
                  data={{
                    labels: chartData.salesByYearVolume.labels,
                    datasets: [
                      {
                        label: 'Sales Value',
                        data: chartData.salesByYearVolume.sales_data || [],
                        backgroundColor: COLORS[0],
                        borderColor: COLORS[0],
                        borderWidth: 1,
                      },
                      {
                        label: 'Volume (kg)',
                        data: chartData.salesByYearVolume.volume_data || [],
                        backgroundColor: COLORS[1],
                        borderColor: COLORS[1],
                        borderWidth: 1,
                      },
                    ],
                  }}
                  options={{
                    ...getChartOptions('Sales Value by Year and Volume'),
                    indexAxis: 'y' as const,
                  }}
                />
              ) : (
                <Box display="flex" justifyContent="center" alignItems="center" height="100%">
                  <CircularProgress />
                </Box>
              )}
            </Paper>

            {/* Year-wise Sales Value - Vertical Bar Chart */}
            <Paper sx={{ p: 3, height: 400 }}>
              {chartData.yearlySalesValue ? (
                <Bar
                  data={{
                    labels: chartData.yearlySalesValue.labels,
                    datasets: [
                      {
                        label: 'Sales Value',
                        data: chartData.yearlySalesValue.data,
                        backgroundColor: COLORS[2],
                        borderColor: COLORS[2],
                        borderWidth: 1,
                      },
                    ],
                  }}
                  options={getChartOptions('Year-wise Sales Value')}
                />
              ) : (
                <Box display="flex" justifyContent="center" alignItems="center" height="100%">
                  <CircularProgress />
                </Box>
              )}
            </Paper>

            {/* Monthly Sales Trend - Line Chart */}
            <Paper sx={{ p: 3, height: 400 }}>
              {chartData.monthlyTrend ? (
                <Line
                  data={{
                    labels: chartData.monthlyTrend.labels,
                    datasets: [
                      {
                        label: 'Monthly Sales',
                        data: chartData.monthlyTrend.data,
                        borderColor: COLORS[3],
                        backgroundColor: COLORS[3] + '20',
                        borderWidth: 2,
                        fill: true,
                        tension: 0.4,
                      },
                    ],
                  }}
                  options={getChartOptions('Monthly Sales Trend')}
                />
              ) : (
                <Box display="flex" justifyContent="center" alignItems="center" height="100%">
                  <CircularProgress />
                </Box>
              )}
            </Paper>

            {/* Market Share - Pie/Donut Chart */}
            <Paper sx={{ p: 3, height: 400 }}>
              {chartData.marketShare ? (
                <Doughnut
                  data={{
                    labels: chartData.marketShare.labels,
                    datasets: [
                      {
                        data: chartData.marketShare.data,
                        backgroundColor: COLORS,
                        borderColor: COLORS.map(color => color + '80'),
                        borderWidth: 2,
                      },
                    ],
                  }}
                  options={getDoughnutOptions('Market Share by Sales')}
                />
              ) : (
                <Box display="flex" justifyContent="center" alignItems="center" height="100%">
                  <CircularProgress />
                </Box>
              )}
            </Paper>
          </Box>
        </Box>
      </Box>
    </Container>
  );
};

export default Dashboard;