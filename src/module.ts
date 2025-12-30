import { PanelPlugin } from '@grafana/data';
import { SimpleOptions } from './types';
import { SimplePanel } from './components/SimplePanel';

export const plugin = new PanelPlugin<SimpleOptions>(SimplePanel).setPanelOptions((builder) => {
  return builder
    .addBooleanSwitch({
      path: 'ac',
      name: 'Renklendirme',
      description: 'Renklendirmeyi açıp kapatır.',
      defaultValue: true,
    })
    .addColorPicker({
      path: 'r1',
      name: 'Üst Renk',
      defaultValue: '#00ff00',
    })
    .addColorPicker({
      path: 'r2',
      name: 'Alt Renk',
      defaultValue: '#ff0000',
    });
});