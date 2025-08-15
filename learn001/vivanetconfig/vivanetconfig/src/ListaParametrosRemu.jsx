import { useState, useEffect } from 'react'
import {anios} from  './Utils.jsx';


function ListaParametrosRemu({datosApi, cambioAnio}) {
 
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
    // alert("Temporalmente omitido por dev...")    
    cambioAnio(event.target.value);
    return;

    //setData(null);
    //fetchData(event.target.value);
  };


  useEffect(() => {
    setAnios(anios())
    //fetchData(); // Obtener datos al montar el componente    
    return;
  }, []);

  return (
    <>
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
        </div>

      </div>

      {/* {data == null ? <p>Cargando data del api...</p>       
      :  <><p>Data {data[0].fechaVigencia}</p> <ul>
        { data.map((item, key)=>
          { if(item.hasta != "99999999,0000"){
              return(
                <li key={key} >{item.desde} - {item.hasta}, {item.factor} {item.rebaja} :: Periodo {item.fechaVigencia}</li>          
              )}
            else{
              return (<li key={key}>..XXXX..</li>)
            }
          }
        )}
      </ul> 
        </>
      } */
      }

    {
    datosApi == null ? <p>Cargando data del api...</p> : 
        <>
            <p>Data {datosApi[0].fechaVigencia}</p>
            <hr></hr>
            <ul>
                {datosApi.map((item, key) => {
                    return <li key={key} >{item.desde} - {item.hasta}, {item.factor} {item.rebaja} :: Periodo {item.fechaVigencia}</li>

                    // if (item.hasta != "99999999,0000") {
                    //     return (
                    //         <li key={key} >{item.desde} - {item.hasta}, {item.factor} {item.rebaja} :: Periodo {item.fechaVigencia}</li>
                    //     )
                    // }
                    // else {
                    //     return (
                    //         <>
                    //             <li key={key} >{item.desde} - {item.hasta}, {item.factor} {item.rebaja} :: Periodo {item.fechaVigencia}</li>
                    //             {/* <li key={key+1}>..XXXX..</li> */}
                    //         </>
                    //     )
                    // }
                }
                )}
            </ul>
        </>
    }

    </>
  )
}

export default ListaParametrosRemu
