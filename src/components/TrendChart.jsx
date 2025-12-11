import { Line } from 'react-chartjs-2'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)
export default function TrendChart({ waterEntries }) {
  const days = [...Array(30)].map((_, i) => {
    const d = new Date()
    d.setDate(d.getDate() - (29 - i))
    return d.toISOString().split('T')[0]
  })
  const rawData = days.map((day) => {
    const entry = waterEntries[day]
    if (!entry) return 0
    return Array.isArray(entry)
      ? entry.reduce((acc, curr) => acc + curr.amount, 0)
      : entry
  })
  const movingAverage = rawData.map((val, index, arr) => {
    if (index < 2) return val
    const sum = arr[index] + arr[index - 1] + arr[index - 2]
    return sum / 3
  })
  const data = {
    labels: days.map((d) => d.split('-').slice(1).join('.')), // Формат MM.DD
    datasets: [
      {
        label: 'Дневной объем',
        data: rawData,
        borderColor: 'rgba(53, 162, 235, 0.5)',
        backgroundColor: 'rgba(53, 162, 235, 0.5)',
        borderDash: [5, 5], // Пунктирная линия для сырых данных
        tension: 0.1,
      },
      {
        label: 'Тренд (среднее за 3 дня)',
        data: movingAverage,
        borderColor: 'rgb(75, 192, 192)',
        backgroundColor: 'rgba(75, 192, 192, 0.5)',
        borderWidth: 3,
        tension: 0.4, // Плавные изгибы
      },
    ],
  }
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      title: { display: true, text: 'Динамика за 30 дней' },
    },
  }
  return (
    <div className="chart-container">
      <Line data={data} options={options} />
    </div>
  )
}
