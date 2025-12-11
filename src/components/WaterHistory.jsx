import WaterEntry from './WaterEntry'

export default function WaterHistory({
  waterEntries,
  entriesCount,
  averageAmount,
  maxAmount,
  toggleSort,
  sortOrder,
  minFilter,
  setMinFilter,
  editingId,
  startEditing,
  editAmount,
  setEditAmount,
  resetData,
  saveEdit,
}) {
  return (
    <div className="history-container">
      <h3>
        История за сегодня
        <button className="sort-button" onClick={toggleSort}>
          {sortOrder === 'newest' ? 'Сначала новые ↓' : 'Сначала старые ↑'}
        </button>
        <input
          placeholder="Фильтр (мин.мл)"
          value={minFilter}
          onChange={(e) => setMinFilter(e.target.value)}
          className="filter-input"
        />
      </h3>
      <div className="stats-container">
        <div>Всего записей: {entriesCount}</div>
        <div>Среднее: {averageAmount} мл</div>
        <div>Максимум: {maxAmount} мл</div>
      </div>

      {waterEntries.length === 0 ? (
        'Нет записей'
      ) : (
        <div>
          {waterEntries
            .filter((entry) => {
              if (!minFilter) return true
              return entry.amount >= Number(minFilter)
            })
            .map((entry, index) => (
              <WaterEntry
                key={entry.id}
                entry={entry}
                index={index}
                editingId={editingId}
                startEditing={startEditing}
                editAmount={editAmount}
                setEditAmount={setEditAmount}
                resetData={resetData}
                saveEdit={saveEdit}
              />
            ))}
        </div>
      )}
    </div>
  )
}
