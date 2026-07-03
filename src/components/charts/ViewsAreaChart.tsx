import { useReducedMotion } from 'framer-motion';
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
  CartesianGrid,
} from 'recharts';

interface Point {
  day: string;
  views: number;
}

function ChartTooltip({ active, payload, label }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-xl border border-white/10 bg-background/90 px-3 py-2 shadow-[0_8px_24px_rgba(0,0,0,0.5)] backdrop-blur-xl">
      <p className="text-[10px] uppercase tracking-wider text-white/45">{label}</p>
      <p className="tnum font-display text-sm font-semibold text-foreground">
        {payload[0].value.toLocaleString()} views
      </p>
    </div>
  );
}

/**
 * Weekly views area chart. Electric gradient fill, soft grid, dark glass tooltip,
 * tabular figures, and reduced-motion aware. Replaces the hand-rolled CSS bars.
 */
export default function ViewsAreaChart({ data }: { data: Point[] }) {
  const reduced = useReducedMotion();

  return (
    <div className="h-40 w-full" role="img" aria-label="Weekly views trend chart">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 8, right: 6, left: 6, bottom: 0 }}>
          <defs>
            <linearGradient id="viewsFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="hsl(224 64% 52%)" stopOpacity={0.5} />
              <stop offset="100%" stopColor="hsl(224 64% 52%)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid
            vertical={false}
            stroke="hsl(0 0% 100% / 0.06)"
            strokeDasharray="3 6"
          />
          <XAxis
            dataKey="day"
            tickLine={false}
            axisLine={false}
            tick={{ fill: 'hsl(0 0% 100% / 0.4)', fontSize: 11 }}
            dy={6}
          />
          <YAxis hide domain={[0, 'dataMax + 40']} />
          <Tooltip
            content={<ChartTooltip />}
            cursor={{ stroke: 'hsl(224 64% 52% / 0.4)', strokeWidth: 1 }}
          />
          <Area
            type="monotone"
            dataKey="views"
            stroke="hsl(222 64% 62%)"
            strokeWidth={2}
            fill="url(#viewsFill)"
            dot={false}
            activeDot={{ r: 4, fill: 'hsl(220 64% 68%)', stroke: 'hsl(222 47% 6%)', strokeWidth: 2 }}
            isAnimationActive={!reduced}
            animationDuration={900}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
