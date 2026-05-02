function Button({ label, size, color }) {
  const style = {
    backgroundColor: color || 'blue',
    color: 'white',
    padding: size === 'large' ? '14px 28px' : '8px 16px',
    fontSize: size === 'large' ? '18px' : '14px',
    border: 'none',
    borderRadius: '5px',
    cursor: 'pointer',
    margin: '5px'
  }

  return <button style={style}>{label || 'Click Me'}</button>
}

export default Button