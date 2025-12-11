import { Bar } from 'react-chartjs-2'
import { useRef } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend
)
export default function WeeklyChart({ waterEntries, dailyGoal }) {
  const chartRef = useRef(null)

  const days = []
  const amounts = []
  const previousWeekAmounts = []
  for (let i = 6; i >= 0; i--) {
    const date = new Date()
    date.setDate(date.getDate() - i)
    const dateString = date.toISOString().split('T')[0]
    days.push(date.toLocaleDateString('ru-RU', { weekday: 'short' }))
    const dayEntries = waterEntries[dateString] || []
    const dayTotal = Array.isArray(dayEntries)
      ? dayEntries.reduce((sum, entry) => sum + entry.amount, 0)
      : 0
    amounts.push(dayTotal)

    // Логика для прошлой недели
    const prevDate = new Date()
    prevDate.setDate(prevDate.getDate() - (i + 7))
    const prevDateString = prevDate.toISOString().split('T')[0]
    const prevDayEntries = waterEntries[prevDateString] || []
    const prevDayTotal = Array.isArray(prevDayEntries)
      ? prevDayEntries.reduce((sum, entry) => sum + entry.amount, 0)
      : 0
    previousWeekAmounts.push(prevDayTotal)
  }

  const data = {
    labels: days, // Используем массив дней из Задачи 2.2
    datasets: [
      {
        label: 'Выпито воды (мл)',
        data: amounts, // Используем массив объемов из Задачи 2.2
        backgroundColor: 'rgba(33, 150, 243, 0.6)',
        borderColor: 'rgba(33, 150, 243, 1)',
        borderWidth: 2,
        order: 1,
      },
      {
        label: 'Прошлая неделя',
        data: previousWeekAmounts,
        backgroundColor: 'rgba(200, 200, 200, 0.5)',
        borderColor: 'rgba(200, 200, 200, 1)',
        borderWidth: 2,
        order: 2,
      },
      {
        label: 'Цель (мл)',
        // Создаем массив такой же длины, заполненный значением dailyGoal
        data: new Array(days.length).fill(dailyGoal),
        borderColor: 'rgba(244, 67, 54, 1)',
        borderWidth: 2,
        type: 'line',
        borderDash: [5, 5],
      },
    ],
  }
  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
      },
      title: {
        display: true,
        text: 'Прогресс за неделю',
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        title: {
          display: true,
          text: 'Объем (мл)',
        },
      },
    },
    onClick: (event, elements) => {
      if (elements.length > 0) {
        const index = elements[0].index
        const label = data.labels[index]
        const value = data.datasets[0].data[index]
        alert(`В ${label} вы выпили ${value} мл воды!`)
      }
    },
  }
  const downloadChart = () => {
    if (chartRef.current) {
      const link = document.createElement('a')
      link.download = 'weekly-stats.png'
      link.href = chartRef.current.toBase64Image()
      link.click()
    }
  }
  return (
    <div className="chart-container">
      <Bar ref={chartRef} data={data} options={options} />
      <button
        onClick={downloadChart}
        style={{
          marginBottom: '10px',
          background: 'green',
          border: 'none',
          cursor: 'pointer',
          color: 'white',
          borderRadius: '3px',
        }}
      >
        Скачать график
      </button>
    </div>
  )
}
