import {
  setTheme,
  HeaderFooterLayout,
  Card,
  Progress,
  InlineLoader,
  StatusDot,
  Badge,
  Table,
  Skeleton,
  TwoColumn,
  renderToStdout,
} from '../dist/index.js';

setTheme(process.argv[2] ?? 'michael');

const metrics = TwoColumn({
  left: Card({
    title: 'CPU',
    body: Progress({ value: 0.72, label: 'load', variant: 'warning', width: 22 }).output,
    badge: 'hot',
    width: 30,
  }).output,
  right: Card({
    title: 'Jobs',
    body: [
      StatusDot({ status: 'online', label: 'api' }).output,
      StatusDot({ status: 'busy', label: 'worker' }).output,
      InlineLoader({ label: 'syncing caches', frame: 4 }).output,
    ].join('\n'),
    width: 30,
  }).output,
  width: 64,
}).output;

const table = Table({
  columns: [
    { id: 'svc', header: 'Service', width: 12 },
    { id: 'status', header: 'Status', width: 10 },
    { id: 'p95', header: 'p95', width: 8, align: 'right' },
  ],
  rows: [
    { svc: 'gateway', status: 'up', p95: '42ms' },
    { svc: 'billing', status: 'degraded', p95: '210ms' },
    { svc: 'search', status: 'up', p95: '88ms' },
  ],
  selectedRow: 1,
}).output;

renderToStdout(
  HeaderFooterLayout({
    header: 'dashboard',
    headerRight: Badge({ label: 'LIVE', variant: 'success' }).plain.trim(),
    footer: 'lucifer-ui example',
    children: [metrics, '', table, '', Skeleton({ lines: 2, width: 48 }).output].join('\n'),
    width: 68,
  }),
);
