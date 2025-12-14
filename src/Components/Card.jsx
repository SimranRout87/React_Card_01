import React from 'react'
import { Pin } from 'lucide-react'

const Card = ({
  id,
  title,
  text,
  tilt,
  wrapperClass,
  pinClass,
  snColor,
  cardBg
}) => {
  return (
    <div className={wrapperClass}>
      <span className={pinClass}>
        <Pin size={20} />
      </span>
      <div className={`card ${tilt}`} style={{ backgroundColor: cardBg }}>
        <p className="sn" style={{ color: snColor }}>{id}</p>
        <h1>{title}</h1>
        <p>{text}</p>
      </div>
    </div>
  )
}

export default Card
