import styles from './Button.module.css'

function Button({
  children,
  onClick,
  variant = 'primary',
  size = 'medium',
  disabled = false,
  className = '',
  ...props
}) {
  return (
    <button
      className={`${styles.button} ${styles[`button--${variant}`]} ${
        styles[`button--${size}`]
      } ${className}`}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </button>
  )
}

export default Button

