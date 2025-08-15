import { useState, useEffect } from 'react'
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

export default function ListaIuPeriodo(){

    const [selectedDate, setSelectedDate] = useState(new Date());
    const [dataIU, setDataIU] = useState(null);

    useEffect(() => {
        //console.log("llamada api " + crearDatePeriodo() )
        fetchDataIU(crearDatePeriodo()); // Obtener datos al montar el componente    
        return;
    }, [selectedDate]);


    const renderMonthContent = (month, shortMonth, longMonth, day) => {
        const fullYear = new Date(day).getFullYear();
        const tooltipText = `Sel ${longMonth} ${fullYear}`;
        // const tooltipText = `Tooltip for month: ${longMonth} ${fullYear}`;
        //console.log(tooltipText)
        return <span title={tooltipText}>{shortMonth}</span>;
    };

    const crearDatePeriodo = ()=>{
        let mes = (selectedDate.getMonth() <= 8 ? '0'+(selectedDate.getMonth() +1) : selectedDate.getMonth() +1)
        return `${mes}/${selectedDate.getFullYear()}`;
    }

    const fetchDataIU = async (periodo = null) => {
        try {
            setDataIU(null);
            const var_periodo = periodo == null ? '' : '?periodo=' + periodo;
            const response = await fetch('https://localhost:7229/ParametrosRemu/GetByPeriodo' + var_periodo); // Reemplazar con tu endpoint
            const jsonData = await response.json();

            // console.log("json Data IU");
            // console.log(jsonData);

            setDataIU(jsonData);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };


    return (
        <>
            <div>
                <label htmlFor="mes_anio">Choose a Periodo: </label>
                <DatePicker
                    id="mes_anio"
                    selected={selectedDate}
                    // selected={new Date()}
                    onChange={(date) => setSelectedDate(date)}
                    renderMonthContent={renderMonthContent}
                    showMonthYearPicker
                    dateFormat="MM/yyyy"
                />
                {/* <p>sele {selectedDate.getMonth() +1}/{selectedDate.getFullYear()}</p> */}
                <p>periodo seleccionado {crearDatePeriodo()}</p>
                <hr></hr>
                <ListaImpuestoUnico dataIU={dataIU} />
            </div>
            {/* <button>Traer nuevos datos</button> */}

        </>
    )
}

const ListaImpuestoUnico =({dataIU})=>{

    // console.log("lista iu");
    // console.log(dataIU);

    return (
        <>
            { dataIU == null ? <p>Cargando data del api...</p> :
                <>
                    {/* <p>Data {dataIU[0].fechaVigencia}</p> */}
                    <ul>
                        {dataIU.map((item, key) => {
                            return <li key={key} >{item.desde} - {item.hasta}, {item.factor} {item.rebaja} :: Periodo {item.fechaVigencia}</li>
                        })}
                    </ul>
                </>
            }
        </>
    )
}