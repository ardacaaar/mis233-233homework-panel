import { PanelPlugin } from '@grafana/data';
import { SimpleOptions } from './types';
import { SimplePanel } from './components/SimplePanel';

export const plugin = new PanelPlugin<SimpleOptions>(SimplePanel).setPanelOptions((builder) => {
  return builder
    .addTextInput({
      path: 'text',
      name: 'Simple text option',
      description: 'Description of panel option',
      defaultValue: 'Default value of text input option',
    })
    .addBooleanSwitch({
      path: 'showSeriesCount',
      name: 'Show series counter',
      defaultValue: false,
    })
    .addBooleanSwitch({
      path: 'showDataPointCount',
      name: 'Show data points count',
      defaultValue: true,
    })
    .addRadio({
      path: 'seriesCountSize',
      defaultValue: 'sm',
      name: 'Series counter size',
      settings: {
        options: [
          { value: 'sm', label: 'Small' },
          { value: 'md', label: 'Medium' },
          { value: 'lg', label: 'Large' },
        ],
      },
      showIf: (config) => config.showSeriesCount,
    })
    .addTextInput({
      path: 'lineColor',
      name: 'Line color',
      description: 'Enter a color (e.g. #5794F2)',
      defaultValue: '#5794F2',
    })
    .addSliderInput({
      path: 'lineWidth',
      name: 'Line width',
      settings: {
        min: 1,
        max: 10,
        step: 1,
      },
      defaultValue: 3,
    })
    .addBooleanSwitch({
      path: 'showDataPoints',
      name: 'Show data points',
      defaultValue: true,
    });
});
