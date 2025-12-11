import styles from './DateNavigator.module.css'
export default function DateNavigator({ currentDate, onDateChange }) {
  const handlePrevDay = () => {
    const date = new Date(currentDate)
    date.setDate(date.getDate() - 1)
    onDateChange(date.toISOString().split('T')[0])
  }
  const handleNextDay = () => {
    const date = new Date(currentDate)
    date.setDate(date.getDate() + 1)
    onDateChange(date.toISOString().split('T')[0])
  }
  const formatDate = (dateString) => {
    const options = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }
    return new Date(dateString).toLocaleDateString('ru-Ru', options)
  }
  const isFuture = () => {
    const today = new Date().toISOString().split('T')[0]
    return currentDate >= 0
  }
  return (
    <div className={styles.container}>
      <button className={styles.button} onClick={handlePrevDay}>
        ← Назад
      </button>
      <span className={styles.dateText}>{formatDate(currentDate)}</span>
      <button
        className={styles.button}
        onClick={handleNextDay}
        disabled={isFuture()}
      >
        Вперед →
      </button>
    </div>
  )
}
