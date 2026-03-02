import React from 'react'

const QueryOutput = ({select, where, orderBy, dataset}) => {
  const applyWhere = data => {
    if (!where || !where.column) {
      return data;
    }
    return data.filter(row => {
      const val = row[where.column];
      const target = isNaN(where.value) ? where.value : Number(where.value);
      switch (where.operator) {
        case '=': return val == target;
        case '!=': return val != target;
        case '<': return val < target;
        case '<=': return val <= target;
        case '>': return val > target;
        case '>=': return val >= target;
        default: return true;
      }
    });
  };

  const applyOrderBy = data => {
    if (!orderBy || !orderBy.column) {
      return data;
    }
    const sorted = [...data].sort((a, b) => {
      const aVal = a[orderBy.column];
      const bVal = b[orderBy.column];
      if (aVal === bVal) return 0;
      if (orderBy.direction === 'desc') {
        return aVal < bVal ? 1 : -1;
      }
      return aVal < bVal ? -1 : 1;
    });
    return sorted;
  };

  const applySelect = data => {
    if (!select || select.trim() === '*' ) {
      return data;
    }
    const cols = select.split(',').map(s => s.trim()).filter(Boolean);
    return data.map(row => {
      const newRow = {};
      cols.forEach(c => {
        if (row.hasOwnProperty(c)) {
          newRow[c] = row[c];
        }
      });
      return newRow;
    });
  };

  const queried = applyOrderBy(applySelect(applyWhere(dataset || [])));

  return (
    <div className="query-output">
      <h3>Query Output</h3>
      {queried.length > 0 ? (
        <div className="dataset-table">
          <table>
            <thead>
              <tr>
                {Object.keys(queried[0]).map(key => (
                  <th key={key}>{key}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {queried.map((row, idx) => (
                <tr key={row.id || idx}>
                  {Object.values(row).map((value, i) => (
                    <td key={i}>{value}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <p>No results</p>
      )}
    </div>
  )
}

export default QueryOutput