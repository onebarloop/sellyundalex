'use client';

import type { TotalsByMonthAndType } from '@/src/db/queries';
import { toMonth, toCurrency } from '@/src/lib/utils';
import { useRef, useEffect } from 'react';
import Chart from 'chart.js/auto';
import type { ChartConfiguration } from 'chart.js';
import ChartDataLabels from 'chartjs-plugin-datalabels';
import { SPENDING_CONFIG } from '@/src/lib/spendingIcons';

export default function MonthTypeTotal({
  data,
}: {
  data: TotalsByMonthAndType;
}) {
  const months = new Set(data.map((d) => d.month));

  return (
    <>
      {[...months].map((month) => (
        <div className="overflow-hidden rounded-md bg-mauve-200" key={month}>
          <h3 className="bg-mauve-300 px-2 py-1 font-bold">{toMonth(month)}</h3>
          <PieChart data={data.filter((item) => item.month === month)} />
        </div>
      ))}
    </>
  );
}

function PieChart({ data }: { data: TotalsByMonthAndType }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!canvasRef.current) return;
    const styles = getComputedStyle(document.documentElement);

    const config: ChartConfiguration<'pie'> = {
      type: 'pie',
      data: {
        labels: data.map((item) => SPENDING_CONFIG[item.type ?? 'misc'].label),
        datasets: [
          {
            data: data.map((item) => item.total ?? 0),
            backgroundColor: [
              styles.getPropertyValue('--color-food'),
              styles.getPropertyValue('--color-fun'),
              styles.getPropertyValue('--color-household'),
              styles.getPropertyValue('--color-misc'),
            ],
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
    Chart.register(ChartDataLabels);
    const chart = new Chart(canvasRef.current, config);
    return () => chart.destroy();
  });
  return <canvas className="p-2" ref={canvasRef}></canvas>;
}
