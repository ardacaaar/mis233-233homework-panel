import React from 'react';
import { FieldType, PanelProps } from '@grafana/data';
import { SimpleOptions } from 'types';
import { css, cx } from '@emotion/css';
import { useStyles2, useTheme2 } from '@grafana/ui';
import { PanelDataErrorView } from '@grafana/runtime';

interface Props extends PanelProps<SimpleOptions> {}

const getStyles = () => {
  return {
    wrapper: css`
      font-family: Open Sans;
      position: relative;
    `,
    svg: css`
      position: absolute;
      top: 0;
      left: 0;
    `,
    textBox: css`
      position: absolute;
      bottom: 0;
      left: 0;
      padding: 10px;
    `,
  };
};

export const SimplePanel: React.FC<Props> = ({ options, data, width, height, fieldConfig, id }) => {
  const theme = useTheme2();
  const styles = useStyles2(getStyles);
const numericField = data.series[0]?.fields.find(
  (field) => field.type === FieldType.number
);

const values = numericField
  ? Array.from(
      { length: numericField.values.length },
      (_, index) => numericField.values.get(index)
    ).filter(
      (value): value is number =>
        value !== null && value !== undefined && Number.isFinite(Number(value))
    ).map(Number)
  : [];

const minValue = Math.min(...values);
const maxValue = Math.max(...values);
const valueRange = maxValue - minValue || 1;

const points = values
  .map((value, index) => {
    const x = 40 + (index / Math.max(values.length - 1, 1)) * (width - 80);
    const y = height - 40 - ((value - minValue) / valueRange) * (height - 80);
    return `${x},${y}`;
  })
  .join(' ');

  if (data.series.length === 0) {
    return <PanelDataErrorView fieldConfig={fieldConfig} panelId={id} data={data} needsStringField />;
  }

  return (
    <div
      className={cx(
        styles.wrapper,
        css`
          width: ${width}px;
          height: ${height}px;
        `
      )}
    >
      <svg
        className={styles.svg}
        width={width}
        height={height}
        xmlns="http://www.w3.org/2000/svg"
        xmlnsXlink="http://www.w3.org/1999/xlink"
        viewBox={`-${width / 2} -${height / 2} ${width} ${height}`}
      >
       <g>
<line
  x1="40"
  y1={height - 40}
  x2={width - 40}
  y2={height - 40}
  stroke={theme.colors.border.weak}
  strokeWidth="1"
/>
<line
  x1="40"
  y1="40"
  x2="40"
  y2={height - 40}
  stroke={theme.colors.border.weak}
  strokeWidth="1"
/>

{values.length > 1 && (
    <polyline
    data-testid="simple-panel-line"
    points={points}
    fill="none"
    stroke={options.lineColor || theme.colors.primary.main}
    strokeWidth={options.lineWidth || 3}
    strokeLinejoin="round"
    strokeLinecap="round"
   />
)}
{options.showDataPoints && values.map((value, index) => {
  const x = 40 + (index / Math.max(values.length - 1, 1)) * (width - 80);
  const y = height - 40 - ((value - minValue) / valueRange) * (height - 80);
  return (
    <circle
      key={index}
      cx={x}
      cy={y}
      r="7"
      fill={options.lineColor || theme.colors.primary.main}
	style={{ cursor: 'pointer' }}
    >
	<title>{'Value: ' + value}</title>
</circle>
  );
})}
	</g>
      </svg>

      <div className={styles.textBox}>
        {options.showSeriesCount && (
          <div data-testid="simple-panel-series-counter">Number of series: {data.series.length}</div>
        )}
{options.showDataPointCount && (	
	<div>
		Number of data points: {
			data.series.reduce(
				(total, series) => total + series.fields.reduce(
					(count, field) => count + field.values.length,
					0
				),
				0
			)
		}
	</div>
)}
	<div>Arda Acar</div>
      </div>
    </div>
  );
};
