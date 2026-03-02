import React from 'react'

const QueryInput = ({ select, setSelect, where, setWhere, orderBy, setOrderBy }) => {
  return (
    <div>
        <div className='query-input'>
            <h3>Query Input</h3>
            <div className='select-input'>
                <label htmlFor="select">SELECT</label>
                <div className='input-group'>
                    <input type="checkbox" id="selectAll" checked={select === "*"} onChange={(e) => setSelect(e.target.checked ? "*" : "")} />
                    <label htmlFor="selectAll">all</label>
                    <div className='divider' />
                    <input type="checkbox" id="selectId" checked={select.includes("id")} onChange={(e) => {
                        if (e.target.checked) {
                            setSelect(prev => prev === "*" || prev === "" ? "id" : `${prev}, id`);
                        } else {
                            setSelect(prev => prev.split(",").filter(col => col.trim() !== "id").join(", "));
                        }
                    }} />
                    <label htmlFor="selectId">id</label>
                    <div className='divider' />
                    <input type="checkbox" id="selectFirst" checked={select.includes("first")} onChange={(e) => {
                        if (e.target.checked) {
                            setSelect(prev => prev === "*" || prev === "" ? "first" : `${prev}, first`);
                        } else {
                            setSelect(prev => prev.split(",").filter(col => col.trim() !== "first").join(", "));
                        }
                    }} />
                    <label htmlFor="selectFirst">first</label>
                    <div className='divider' />
                    <input type="checkbox" id="selectLast" checked={select.includes("last")} onChange={(e) => {
                        if (e.target.checked) {
                            setSelect(prev => prev === "*" || prev === "" ? "last" : `${prev}, last`);
                        } else {
                            setSelect(prev => prev.split(",").filter(col => col.trim() !== "last").join(", "));
                        }
                    }} />
                    <label htmlFor="selectLast">last</label>
                    <div className='divider' />
                    <input type="checkbox" id="selectAge" checked={select.includes("age")} onChange={(e) => {
                        if (e.target.checked) {
                            setSelect(prev => prev === "*" || prev === "" ? "age" : `${prev}, age`);
                        } else {
                            setSelect(prev => prev.split(",").filter(col => col.trim() !== "age").join(", "));
                        }
                    }} />
                    <label htmlFor="selectAge">age</label>
                    <div className='divider' />
                    <input type="checkbox" id="selectGender" checked={select.includes("gender")} onChange={(e) => {
                        if (e.target.checked) {
                            setSelect(prev => prev === "*" || prev === "" ? "gender" : `${prev}, gender`);
                        } else {
                            setSelect(prev => prev.split(",").filter(col => col.trim() !== "gender").join(", "));
                        }
                    }} />
                    <label htmlFor="selectGender">gender</label>
                </div>
            </div>
            <div className='where-input'>
                <label htmlFor="where">WHERE</label>
                <div className='input-group'>
                    <select id="whereColumn" value={where.column} onChange={(e) => setWhere({ ...where, column: e.target.value })}>
                        <option value="">none</option>
                        <option value="id">id</option>
                        <option value="first">first</option>
                        <option value="last">last</option>
                        <option value="age">age</option>
                        <option value="gender">gender</option>
                    </select>
                    <select id="whereOperator" value={where.operator} onChange={(e) => setWhere({ ...where, operator: e.target.value })}>
                        <option value="">none</option>
                        <option value="=">=</option>
                        <option value="!=">!=</option>
                        <option value="<">&lt;</option>
                        <option value="<=">&lt;=</option>
                        <option value=">">&gt;</option>
                        <option value=">=">&gt;=</option>
                    </select>
                    <input type="text" id="whereValue" value={where.value} onChange={(e) => setWhere({ ...where, value: e.target.value })} />
                </div>
            </div>
            <div className='order-by-input'>
                <label htmlFor="orderBy">ORDER BY</label>
                <div className='input-group'>
                    <select id="orderByColumn" value={orderBy.column} onChange={(e) => setOrderBy({ ...orderBy, column: e.target.value })}>
                        <option value="">none</option>
                        <option value="id">id</option>
                        <option value="first">first</option>
                        <option value="last">last</option>
                        <option value="age">age</option>
                        <option value="gender">gender</option>
                    </select>
                    <select id="orderByDirection" value={orderBy.direction} onChange={(e) => setOrderBy({ ...orderBy, direction: e.target.value })}>
                        <option value="">none</option>
                        <option value="asc">asc</option>
                        <option value="desc">desc</option>
                    </select>
                </div>
            </div>
        </div>
    </div>
  )
}

export default QueryInput