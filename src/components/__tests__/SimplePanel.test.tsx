import React from 'react';
import { render, screen } from '@testing-library/react';
import { PanelProps, FieldType } from '@grafana/data';
import { SimpleOptions } from '../../types';
import { SimplePanel } from '../SimplePanel';

describe('SimplePanel', () => {
  it('renders the student name', () => {
    const panelProps = {
      options: {
        text: 'Test text',
        showSeriesCount: true,
        showDataPointCount: true,
        seriesCountSize: 'sm',
        lineColor: '#5794F2',
        lineWidth: 3,
        showDataPoints: true,
      },
      data: {
        series: [
          {
            fields: [
              {
                name: 'Value',
                type: FieldType.string,
                values: ['Test'],
                config: {},
              },
            ],
            length: 1,
          },
        ],
        state: 'Done',
        timeRange: {
          from: new Date(),
          to: new Date(),
          raw: { from: 'now-1h', to: 'now' },
        },
      } as any,
      width: 400,
      height: 300,
      fieldConfig: {} as any,
      id: 1,
    } as unknown as PanelProps<SimpleOptions>;

    render(<SimplePanel {...panelProps} />);

    expect(screen.getByText(/Student: Arda Acar/)).toBeInTheDocument();
  });
});

