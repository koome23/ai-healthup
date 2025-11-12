/**
 * TypeScript types for iOS Health data
 * 
 * These types represent the structure of data exported from iOS Health app.
 * iOS Health exports data in XML format with specific schema.
 */

/**
 * Base health data record from iOS Health export
 */
export interface HealthRecord {
  type: string; // e.g., "HKQuantityTypeIdentifierStepCount"
  sourceName: string; // Device or app that recorded the data
  sourceVersion?: string;
  unit: string; // e.g., "count", "bpm", "hr"
  creationDate: string; // ISO date string
  startDate: string; // ISO date string
  endDate: string; // ISO date string
  value: string; // Numeric value as string
}

/**
 * Parsed and normalized health metric
 */
export interface HealthMetric {
  id: string; // Unique identifier
  type: HealthMetricType;
  value: number;
  unit: string;
  date: Date;
  sourceName: string;
}

/**
 * Supported health metric types
 * These map to iOS Health quantity type identifiers
 */
export type HealthMetricType =
  | 'stepCount'
  | 'heartRate'
  | 'activeEnergyBurned'
  | 'distanceWalkingRunning'
  | 'flightsClimbed'
  | 'sleepAnalysis'
  | 'bodyMass'
  | 'height'
  | 'bloodPressureSystolic'
  | 'bloodPressureDiastolic'
  | 'respiratoryRate'
  | 'oxygenSaturation'
  | 'bodyTemperature'
  | 'other';

/**
 * Aggregated health data for a time period
 */
export interface AggregatedHealthData {
  metricType: HealthMetricType;
  period: TimePeriod;
  total?: number;
  average?: number;
  min?: number;
  max?: number;
  dataPoints: HealthMetric[];
}

/**
 * Time period for filtering data
 */
export type TimePeriod =
  | 'today'
  | 'last7days'
  | 'last30days'
  | 'last90days'
  | 'lastYear'
  | 'allTime'
  | 'custom';

/**
 * Custom date range
 */
export interface DateRange {
  start: Date;
  end: Date;
}

/**
 * Dashboard metric card data
 */
export interface MetricCard {
  type: HealthMetricType;
  label: string;
  value: number | string;
  unit: string;
  trend?: 'up' | 'down' | 'stable';
  change?: number; // Percentage change
  period: TimePeriod;
}

/**
 * Chart data point for visualization
 */
export interface ChartDataPoint {
  date: string; // ISO date string or formatted date
  value: number;
  label?: string;
}

/**
 * Chart configuration
 */
export interface ChartConfig {
  metricType: HealthMetricType;
  period: TimePeriod;
  dateRange?: DateRange;
  aggregation?: 'daily' | 'weekly' | 'monthly';
}

