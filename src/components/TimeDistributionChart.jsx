import { Pie } from 'react-chartjs-2'
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js'

ChartJS.register(ArcElement, Tooltip, Legend)
export default function TimeDistributionChart({ entries }) {
  let morning = 0
  let afternoon = 0
  let evening = 0
  let night = 0
  entries.forEach((entry) => {
    const date = new Date(entry.time)
    const hour = date.getHours()
    if (hour >= 6 && hour < 12) {
      morning += entry.amount
    } else if (hour >= 12 && hour < 18) {
      afternoon += entry.amount
    } else if (hour >= 18 && hour < 23) {
      evening += entry.amount
    } else {
      night += entry.amount
    }
  })
  const data = {
    labels: ['Утро', 'День', 'Вечер', 'Ночь'],
    datasets: [
      {
        label: 'Объем воды (мл)',
        data: [morning, afternoon, evening, night], // <-- Используем переменные из Задачи 3.2
        backgroundColor: [
          'rgba(255, 206, 86, 0.6)', // Желтый для утра
          'rgba(54, 162, 235, 0.6)', // Синий для дня
          'rgba(153, 102, 255, 0.6)', // Фиолетовый для вечера
          'rgba(75, 192, 192, 0.6)', // Бирюзовый для ночи
        ],
        borderColor: [
          'rgba(255, 206, 86, 1)',
          'rgba(54, 162, 235, 1)',
          'rgba(153, 102, 255, 1)',
          'rgba(75, 192, 192, 1)',
        ],
        borderWidth: 2,
      },
    ],
  }

  return (
    <div className="chart-container">
      <Pie data={data} />
    </div>
  )
}
