import React from 'react'
import Card from './Components/card'

const App = () => {
  const cards = [
    {
      id: '01',
      title: 'Testimonials',
      text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      tilt: 'tilt-right',
      wrapperClass: 'childCard',
      pinClass: 'pin',
      snColor: 'tomato',
      cardBg: 'rgb(246, 194, 204)'
    },
    {
      id: '02',
      title: 'Trust Badges',
      text: 'Lorem ipsum dolor sit amet consectetur adipisicing elit.',
      tilt: 'tilt-left',
      wrapperClass: 'childCard01',
      pinClass: 'pin01',
      snColor: 'rgb(100, 162, 182)',
      cardBg: 'rgb(187, 211, 219)'
    },
    {
      id: '03',
      title: 'Add Contacts',
      text: 'Clear policies increase customer confidence.',
      tilt: 'tilt-right',
      wrapperClass: 'childCard02',
      pinClass: 'pin02',
      snColor: 'rgb(160, 68, 194)',
      cardBg: 'rgba(233, 191, 231, 1)'
    },
    {
      id: '04',
      title: 'Case Studies',
      text: 'Clear policies increase customer confidence.',
      tilt: 'tilt-left',
      wrapperClass: 'childCard03',
      pinClass: 'pin03',
      snColor: 'tomato',
      cardBg: 'rgba(248, 173, 143, 1)'
    }
  ]

  return (
    <div className="parentCard">
      <h1 style={{ textAlign: 'center' }}>
        How to build Trust on <br /> Your Website
      </h1>
 {cards.map((item) => (
  <Card
    key={item.id}
    id={item.id}
    title={item.title}
    text={item.text}
    tilt={item.tilt}
    wrapperClass={item.wrapperClass}
    pinClass={item.pinClass}
    snColor={item.snColor}    
    cardBg={item.cardBg}    
  />
))}

    </div>
  )
}

export default App
