type SeriesSize = 'sm' | 'md' | 'lg';

export interface SimpleOptions {
  text: string;
  showSeriesCount: boolean;
  seriesCountSize: SeriesSize;
  showDataPointCount: boolean;
  lineColor: string;
  lineWidth: number;
  showDataPoints: boolean;
}
