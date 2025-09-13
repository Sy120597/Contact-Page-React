import styles from './Button.module.css'

const Button = ({ isOutline, text, icon, ...rest }) => {
  return (
    <button
      {...rest}
      className={isOutline ? styles.isOutline_btn : styles.primary_btn}
    >
      {icon && <span>{icon}</span>}
      {text}
    </button>
  )
}

export default Button
