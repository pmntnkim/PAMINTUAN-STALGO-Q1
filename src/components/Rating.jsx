import React from 'react'

function Rating({ value = 0, text = '' }) {
  const stars = []
  for (let i = 1; i <= 5; i++) {
    if (i <= Math.floor(value)) {
      stars.push(<span key={i} style={{ color: '#FFD700' }}>★</span>)
    } else if (i - value < 1) {
      stars.push(<span key={i} style={{ color: '#FFD700' }}>★</span>)
    } else {
      stars.push(<span key={i} style={{ color: '#ccc' }}>★</span>)
    }
  }

  return (
    <div>
      {stars} <span className="text-muted">{text}</span>
    </div>
  )
}

export default Rating