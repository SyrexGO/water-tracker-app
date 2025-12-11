export default function OverallStats({ waterEntries }) {
  const activeDays = Object.keys(waterEntries).filter(
    (date) => waterEntries[date] && waterEntries[date].length > 0
  )
  const daysCount = activeDays.length
  if (daysCount === 0) return null
  const totalAllTime = activeDays.reduce((sum, date) => {
    const daySum = waterEntries[date].reduce(
      (dSum, entry) => dSum + entry.amount,
      0
    )
    return sum + daySum
  }, 0)
  const averagePerDay = Math.round(totalAllTime / daysCount)
  const maxDayAmount = activeDays.reduce((max, date) => {
    const daySum = waterEntries[date].reduce(
      (dSum, entry) => dSum + entry.amount,
      0
    )
    return Math.max(max, daySum)
  }, 0)
  return (
    <div
      style={{
        background: '#e3f2fd',
        padding: '1rem',
        borderRadius: '8px',
        marginBottom: '1rem',
        display: 'flex',
        justifyContent: 'space-between',
      }}
    >
      <div>
        <div style={{ fontSize: '0.8rem', color: '#666' }}>Всего дней</div>
        <div style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>
          {daysCount}
        </div>
      </div>
      <div>
        <div style={{ fontSize: '0.8rem', color: '#666' }}>Среднее в день</div>
        <div style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>
          {averagePerDay}
        </div>
      </div>
      <div>
        <div style={{ fontSize: '0.8rem', color: '#666' }}>Рекорд</div>
        <div style={{ fontWeight: 'bold', fontSize: '1.2rem' }}>
          {maxDayAmount}
        </div>
      </div>
    </div>
  )
}
