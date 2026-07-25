/**
 * Site / financial report terminal — run: node examples/financial-report.mjs
 */
import {
  setTheme,
  HeaderFooterLayout,
  Table,
  Progress,
  Loader,
  Alert,
  StatusBar,
  Text,
  renderToStdout,
} from '../dist/index.js';

setTheme(process.argv[2] ?? 'metatron');

const generating = process.argv.includes('--loading');

const table = Table({
  columns: [
    { id: 'line', header: 'Line item', width: 18 },
    { id: 'q1', header: 'Q1', width: 10, align: 'right' },
    { id: 'q2', header: 'Q2', width: 10, align: 'right' },
    { id: 'yoy', header: 'YoY', width: 8, align: 'right' },
  ],
  rows: [
    { line: 'Revenue', q1: '1.2M', q2: '1.5M', yoy: '+18%' },
    { line: 'COGS', q1: '420K', q2: '480K', yoy: '+12%' },
    { line: 'Gross profit', q1: '780K', q2: '1.02M', yoy: '+22%' },
    { line: 'OpEx', q1: '510K', q2: '540K', yoy: '+6%' },
    { line: 'Net income', q1: '270K', q2: '480K', yoy: '+41%' },
  ],
  selectedRow: 4,
}).output;

const body = generating
  ? [
      Loader({ label: 'Generating financial report…', value: 0.62, frame: 3, width: 48 }).output,
      '',
      Progress({ value: 0.62, label: 'pages', width: 40 }).output,
    ].join('\n')
  : [
      Text({ children: 'Acme Corp — Quarterly summary', bold: true }).output,
      '',
      table,
      '',
      Alert({
        message: 'Net income up 41% YoY. Report ready for export.',
        variant: 'success',
        width: 52,
      }).output,
      '',
      StatusBar({
        left: 'REPORT',
        center: 'confidential',
        right: new Date().toISOString().slice(0, 10),
        width: 52,
      }).output,
    ].join('\n');

renderToStdout(
  HeaderFooterLayout({
    header: 'site-report',
    headerRight: 'CLI',
    footer: 'lucifer-ui financial-report example',
    children: body,
    width: 64,
  }),
);
