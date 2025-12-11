import React from 'react'
function WaterEntry({
  entry,
  index,
  editingId,
  startEditing,
  editAmount,
  setEditAmount,
  resetData,
  saveEdit,
}) {
  return (
    <div className="entry-item" style={{ animationDelay: `${index * 0.05}s` }}>
      {entry.id === editingId ? (
        <div className="edit-mode">
          <input
            type="number"
            value={editAmount}
            onChange={(e) => setEditAmount(e.target.value)}
            className="edit-input"
            autoFocus
          />
          <button onClick={() => saveEdit(entry.id)} className="save-btn">
            Сохранить
          </button>
        </div>
      ) : (
        <>
          <span
            className="entry-amount"
            onClick={() => startEditing(entry)}
            title="Нажми для редактирования"
          >
            {entry.amount}мл.
          </span>
          <span className="entry-time">
            {new Date(entry.time).toLocaleTimeString([], {
              hour: '2-digit',
              minute: '2-digit',
            })}
          </span>
          <button onClick={() => resetData(entry.id)} className="delete-button">
            x
          </button>
        </>
      )}
    </div>
  )
}
export default React.memo(WaterEntry)
