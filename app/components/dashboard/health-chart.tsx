/**
 * Health Chart component
 * 
 * Your first visualization component for health metrics
 */

import { Chart } from '@/app/components/ui/chart';
import type { ChartDataPoint } from '@/app/lib/types';

interface HealthChartProps {
  data: ChartDataPoint[];
  metricType: string;
  unit: string;
}

export function HealthChart({ data, metricType, unit }: HealthChartProps) {
  // TODO: Implement actual chart visualization
  // This is a placeholder - integrate with your chosen charting library
  
  if (data.length === 0) {
    return (
      <Chart title={`${metricType} Trends`}>
        <div className="flex h-full items-center justify-center text-gray-500">
          No data available
        </div>
      </Chart>
    );
  }
  
  return (
    <Chart title={`${metricType} Trends`}>
      <div className="flex h-full items-center justify-center">
        <div className="text-center">
          <p className="text-sm text-gray-500">
            Chart visualization coming soon
          </p>
          <p className="mt-2 text-xs text-gray-400">
            {data.length} data points available
          </p>
        </div>
      </div>
    </Chart>
  );
}

