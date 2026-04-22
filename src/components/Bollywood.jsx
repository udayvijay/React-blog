import React from 'react'
import Data from '../Data'

const Bollywood = () => {
  const bollywoodData = Data.filter(item => item.category === "Bollywood")
  return (

    <div>
      {bollywoodData.map((bollydata) => (
        <>
        <h1>{bollydata.title}</h1>
        <img src={bollydata.img_url} />
        </>
      ))}
    </div>
  )
}

export default Bollywood