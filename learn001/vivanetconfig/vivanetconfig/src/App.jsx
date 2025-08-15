import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

import {BrowserRouter, Link, Route, Routes} from 'react-router-dom';

import ListaParametrosRemu from './ListaParametrosRemu.jsx';
import ListaIuPeriodo from './ListaIuPeriodo.jsx';
import ListaIuPeriodoRemoto from './ListaIuPeriodoRemoto.jsx' 
import Hoja1 from './Hoja1.jsx';
import Hoja2 from './Hoja2.jsx';
import Hoja3 from './Hoja3.jsx';
// import {anios} from  './Utils.jsx';

function App(){

  return(
    <BrowserRouter>
      <header>
        <Link to='/' style={{padding: '10px'}} >Home</Link>
        <Link to='/hoja2' style={{padding: '10px'}} >Hoja2</Link>
        <Link to='/hoja3' style={{padding: '10px'}} >Hoja3</Link>
      </header>

      <Routes>
        <Route path='/'  element={<Hoja1 />} />
        <Route path='/hoja2' element={<Hoja2 />} />
        <Route path='/hoja3' element={<Hoja3 />} />
      </Routes>

    </BrowserRouter>
  );

}

function __App(){

  const [dataIU, setDataIU] = useState(null);

  const fetchDataIU = async (anio=null) => {
    try {
      const var_anio = anio == null ? '' : '?anio='+anio ;
      const response = await fetch('https://localhost:7229/ParametrosRemu'+var_anio); // Reemplazar con tu endpoint
      const jsonData = await response.json();

      console.log("jsonDataIU");
      console.log(jsonData);

      setDataIU(jsonData);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const cambioAnio =(anio)=>{
    setDataIU(jsonData);
  }

  useEffect(() => {
      fetchDataIU(); // Obtener datos al montar el componente    
      return;
    }, []);

  return (
    <>
      <h1>Front ParametrosRemu</h1>
      <hr></hr>
      <table>
        <tbody>
          <tr>
            <td><ListaParametrosRemu datosApi={dataIU} cambioAnio={fetchDataIU} /></td>
            <td style={{ verticalAlign: 'top' }} >
              <h3>Agregar impuesto unico</h3>
              <ListaIuPeriodo />
              <ListaIuPeriodoRemoto />
            </td>
          </tr>
        </tbody>
      </table>
    </>
  )
}

function App_() {
  // const [count, setCount] = useState(0)

  const [data, setData] = useState(null);
  const [list_anios, setAnios] = useState(null);

  const fetchData = async (anio=null) => {
    try {
      const var_anio = anio == null ? '' : '?anio='+anio ;
      const response = await fetch('https://localhost:7229/ParametrosRemu'+var_anio); // Reemplazar con tu endpoint
      const jsonData = await response.json();

      console.log("jsonData");
      console.log(jsonData);

      setData(jsonData);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };

  const handleOptionChange = (event) => {
    // setSelectedValue(event.target.value);
    //console.log(event.target.value);
    setData(null);
    fetchData(event.target.value);
  };

  // const getAnios = ()=>{
  //   let los_anios = anios()
  //   setAnios(anios())
  //   console.log(los_anios)
  // }

  // useEffect(() => {
  //  console.log('list_anios')
  //  console.log(list_anios)
  // }, [list_anios]);


  useEffect(() => {
    setAnios(anios())
    fetchData(); // Obtener datos al montar el componente    
    return;
  }, []);

  return (
    <>
      {/* <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div> */}
      <h1>Front ParametrosRemu</h1>
      {/* <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p> */}

      <div>
        {/* <button onClick={getAnios}> Click </button> */}

        <div>
          <label htmlFor="fruit-select">Choose a Año: </label>
          <select id="fruit-select" onChange={handleOptionChange} >
            <option value="">--Please choose an Año--</option>
            {list_anios && list_anios.map((option) => {
              // console.log("anio")
              // console.log(option)
              return(              
                <option key={option} value={option}>
                  {option}
                </option>
              )}
            )}
          </select>
          {/* {selectedValue && <p>You selected: {selectedValue}</p>} */}
        </div>

      </div>
      <hr></hr>
      {data == null ? <p>Cargando data del api...</p>       
      :  <><p>Data {data[0].fechaVigencia}</p> <ul>
        { data.map((item, key)=>
          { if(item.hasta != "99999999,0000"){
              return(
                <li key={key} >{item.desde} - {item.hasta}, {item.factor} {item.rebaja} {item.fechaVigencia}</li>          
              )}
            else{
              return (<p>...</p>)
            }
          }
        )}
      </ul> 
        </>
      }
    </>
  )
}

export default App
