import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

export function CallTypeChart({ records }) {
  const callTypeCounts = records.reduce(
    (acc, record) => {
      acc[record.callType]++;
      return acc;
    },
    { incoming: 0, outgoing: 0, missed: 0 }
  );

  const data = {
    labels: ['Incoming', 'Outgoing', 'Missed'],
    datasets: [
      {
        data: [callTypeCounts.incoming, callTypeCounts.outgoing, callTypeCounts.missed],
        backgroundColor: [
          'rgba(34, 197, 94, 0.8)',
          'rgba(59, 130, 246, 0.8)',
          'rgba(239, 68, 68, 0.8)',
        ],
        borderColor: [
          'rgba(34, 197, 94, 1)',
          'rgba(59, 130, 246, 1)',
          'rgba(239, 68, 68, 1)',
        ],
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          color: '#E5E7EB',
          padding: 20,
        },
      },
      title: {
        display: true,
        text: 'Call Distribution by Type',
        color: '#E5E7EB',
        font: {
          size: 16,
          weight: 'bold',
        },
      },
    },
  };

  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700">
      <div className="h-80">
        <Doughnut data={data} options={options} />
      </div>
    </div>
  );
}