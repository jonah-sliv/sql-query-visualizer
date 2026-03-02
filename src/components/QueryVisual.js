import React from 'react'

const QueryVisual = ({ select, where, orderBy }) => {
  return (
    <div className="query-visual">
      <h3>Query Visualization</h3>
      <p className='visual'>
        {select && (
            <div>
              <p>SELECT {select} FROM CHARACTERS</p>
              <br/>
            </div>
        )}
        {select && where.column && where.operator && where.value && (
            <div>
              <p>WHERE {where.column} {where.operator} {" "} {!isNaN(where.value) && where.value !== "" ? Number(where.value) : `"${where.value}"`}</p>
              <br/>
            </div>
        )}
        {select && orderBy.column && (
            <div>
              <p>ORDER BY {orderBy.column} {orderBy.direction}</p>
              <br/>
            </div>
        )}
        </p>
    </div>
  )
}

export default QueryVisual