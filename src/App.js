import React, { useState } from 'react';
import './App.css';

import DatasetTable from './components/DatasetTable';
import QueryInput from './components/QueryInput';
import QueryVisual from './components/QueryVisual';
import QueryOutput from './components/QueryOutput';

const data = [
    { id: 1, first: "Jon", last: "Snow", age: 35, gender: "Male" },
    { id: 2, first: "Cersei", last: "Lannister", age: 42, gender: "Female" },
    { id: 3, first: "Jaime", last: "Lannister", age: 45, gender: "Male" },
    { id: 4, first: "Arya", last: "Stark", age: 16, gender: "Female" },
    { id: 5, first: "Daenerys", last: "Targaryen", age: 30, gender: "Female" },
    { id: 6, first: "Tywin", last: "Lannister", age: 58, gender: "Male" },
    { id: 7, first: "Eddard", last: "Stark", age: 40, gender: "Male" },
    { id: 8, first: "Catelyn", last: "Stark", age: 38, gender: "Female" },
    { id: 9, first: "Sansa", last: "Stark", age: 20, gender: "Female" },
    { id: 10, first: "Tyrion", last: "Lannister", age: 38, gender: "Male" },
    { id: 11, first: "Joffrey", last: "Baratheon", age: 19, gender: "Male" },
    { id: 12, first: "Theon", last: "Greyjoy", age: 25, gender: "Male" },
    { id: 13, first: "Samwell", last: "Tarly", age: 32, gender: "Male" },
    { id: 14, first: "Stannis", last: "Baratheon", age : 45, gender: "Male"},
    { id: 15, first: "Robert", last: "Baratheon", age: 40, gender: "Male" },
    { id: 16, first: "Petyr", last: "Baelish", age: 40, gender: "Male" },
    { id: 17, first: "Robb", last: "Stark", age: 22, gender: "Male" },
    { id: 18, first: "Bran", last: "Stark", age: 18, gender: "Male" },
    { id: 19, first: "Brienne", last: "Tarth", age: 32, gender: "Female" },
    { id: 20, first: "Sandor", last: "Clegane", age: 38, gender: "Male" },
    { id: 21, first: "Ramsay", last: "Bolton", age: 35, gender: "Male" },
    { id: 22, first: "Roose", last: "Bolton", age: 50, gender: "Male" },
    { id: 23, first: "Jorah", last: "Mormont", age: 45, gender: "Male" },
    { id: 24, first: "Margaery", last: "Tyrell", age: 28, gender: "Female" }
  ];

function App() {
  const [dataset, setDataset] = useState(data);
  const [select, setSelect] = useState("*");
  const [where, setWhere] = useState({
    column: "",
    operator: "",
    value: ""
  });
  const [orderBy, setOrderBy] = useState({
    column: "",
    direction: ""
  });

  return (
    <div className="App">
      <div className='left-panel'>
        <DatasetTable dataset={dataset} />
      </div>
      <div className='upper-middle-panel'>
        <QueryInput select={select} setSelect={setSelect} where={where} setWhere={setWhere} orderBy={orderBy} setOrderBy={setOrderBy} />
      </div>
      <div className='lower-middle-panel'>
        <QueryVisual select={select} where={where} orderBy={orderBy} />
      </div>
      <div className='right-panel'>
        <QueryOutput select={select} where={where} orderBy={orderBy} dataset={dataset} />
      </div>
    </div>
  );
}

export default App;
