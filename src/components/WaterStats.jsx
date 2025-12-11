export default function WaterStats({
  totalWater,
  dailyGoal,
  percentageComplete,
  setDailyGoal,
  streak,
  lastUpdated,
}) {
  return (
    <div className="water-counter">
      <h2>Выпито сегодня:</h2>
      <h2>Стрик дней:{streak}</h2>
      <p className="count">{totalWater} мл.</p>
      <p className="glasses">
        ({Math.floor(totalWater / 250)} стаканов по 250 мл)
      </p>
      <div className="progress-container">
        <div
          className="progress-bar"
          role="progressbar"
          aria-valuenow={percentageComplete}
          aria-valuemin="0"
          aria-valuemax="100"
          aria-label="Прогресс дневной цели"
        >
          <div
            className={`progress-fill ${
              totalWater >= dailyGoal ? 'completed' : ''
            }`}
            style={{ width: `${percentageComplete}%` }}
          ></div>
        </div>
        {totalWater >= dailyGoal ? (
          <p className="progress-text">Цель достигнута!</p>
        ) : (
          <p className="progress-text">
            {percentageComplete.toFixed(0)}% от дневной нормы {dailyGoal}мл.
          </p>
        )}
      </div>
      <div className="last-updated">Последнее обновление: {lastUpdated}</div>
    </div>
  )
}
