'use client';

import type { TotalsByMonthAndType } from '@/src/db/queries';
import { toMonth, toCurrency } from '@/src/lib/utils';
import { useRef, useEffect, useState } from 'react';
import Chart from 'chart.js/auto';
import type { ChartConfiguration } from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import { SPENDING_CONFIG } from '@/src/lib/spendingIcons';
import { ScanSearch } from 'lucide-react';
import Popup from '@/src/components/Popup';

Chart.register(ChartDataLabels);

export default function MonthTypeTotal({
  data,
}: {
  data: TotalsByMonthAndType;
}) {
  const months = new Set(data.map((d) => d.month));

  return (
    <>
      {[...months].map((month) => (
        <MonthCard
          key={month}
          data={data.filter((item) => item.month === month)}
          month={month}
        />
      ))}
    </>
  );
}

function MonthCard({
  data,
  month,
}: {
  data: TotalsByMonthAndType;
  month: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <div className="overflow-hidden rounded-md bg-mauve-200">
      <Popup
        trigger={
          <h3
            onClick={() => setOpen(true)}
            className="flex justify-between gap-2 bg-mauve-300 px-2 py-1 font-bold"
          >
            {toMonth(month)}
            <ScanSearch size="18" />
          </h3>
        }
        show={open}
        onClick={() => setOpen(false)}
      >
        <PieChartCanvas data={data} />
      </Popup>
      <PieChartCanvas data={data} />
    </div>
  );
}

function PieChartCanvas({ data }: { data: TotalsByMonthAndType }) {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const chart = new Chart(canvas, createPieChartConfig(data));
    return () => chart.destroy();
  }, [data]);

  return <canvas className="p-2" ref={canvasRef} />;
}

function createPieChartConfig(
  data: TotalsByMonthAndType,
): ChartConfiguration<'pie'> {
  const styles = getComputedStyle(document.documentElement);

  return {
    type: 'pie',
    data: {
      labels: data.map((item) => SPENDING_CONFIG[item.type ?? 'misc'].label),
      datasets: [
        {
          data: data.map((item) => item.total ?? 0),
          backgroundColor: data.map((item) =>
            styles.getPropertyValue(`--color-${item.type}`),
          ),
          hoverOffset: 4,
        },
      ],
    },
    options: {
      plugins: {
        legend: {
          display: false,
          labels: {},
        },
        tooltip: {
          callbacks: {
            label: function (context) {
              return toCurrency(context.dataset.data[context.dataIndex]);
            },
          },
        },
        datalabels: {
          color: 'black',
          backgroundColor: 'white',
          font: {
            weight: 'bold',
            size: 10,
          },
          formatter: function (_, context) {
            return context.chart.data.labels![context.dataIndex];
          },
          anchor: 'center',
          align: 'center',
          padding: 3,
          borderRadius: 6,
        },
      },
    },
  };
}
