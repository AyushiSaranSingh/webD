import React from 'react'

const table = ({n}) => {
  const list =(n)=>{
    let l=[];
    for(let index = 1;index<=n;index++){
      l.push(
        <li key = {index}>
          {n} = {index}={n*index}
        </li>
      )
    }
  }
  return (
    <div>{list(n)}</div>
  )
}

export default table