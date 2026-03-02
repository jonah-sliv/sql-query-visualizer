import React from 'react'

const DatasetTable = ({ dataset }) => {
  return (
    <div className="dataset-table">
      <h3>Characters</h3>
      <table>
        <thead>
          <tr>
            {Object.keys(dataset[0]).map(key => (
              <th key={key}>{key}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {dataset.map(row => (
            <tr key={row.id}>
              {Object.values(row).map((value, index) => (
                <td key={index}>{value}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default DatasetTable