import { useEffect } from 'react'
import styles from './Toast.module.css'

function Toast({ message, type, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000)
    return () => clearTimeout(timer)
  }, [onClose])

  return (
    <div className={`${styles.toast} ${styles[`toast--${type}`]}`}>
      <span>{message}</span>
      <button className={styles.closeBtn} onClick={onClose}>×</button>
    </div>
  )
}

export default Toast

