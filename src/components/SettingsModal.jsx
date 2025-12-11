import React, { useState } from 'react'
import Button from './Button'
import styles from './SettingsModal.module.css'

export default function SettingsModal({ currentGoal, onSave, onClose }) {
  const [goal, setGoal] = useState(currentGoal)

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(Number(goal))
    onClose()
  }

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <h3>Настройки</h3>
        <form onSubmit={handleSubmit}>
          <label style={{ display: 'block', marginBottom: '1rem' }}>
            Дневная цель (мл):
            <input
              className={styles.input}
              type="number"
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              min={500}
              max={5000}
              step={50}
              autoFocus
            />
          </label>
          <div className={styles.actions}>
            <Button type="button" variant="outline" onClick={onClose}>
              Отмена
            </Button>
            <Button type="submit" variant="primary">
              Сохранить
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}
