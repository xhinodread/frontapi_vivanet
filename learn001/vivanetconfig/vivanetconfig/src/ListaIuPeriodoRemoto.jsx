import { useState, useEffect } from 'react'
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";


export default function ListaIuPeriodoRemoto(){

    const [selectedDate, setSelectedDate] = useState(null);
    // const [selectedDate, setSelectedDate] = useState(new Date());
    const [dataIU, setDataIU] = useState(null);


    useEffect(() => {
        //console.log("llamada api " + crearDatePeriodo() )
        
        if(selectedDate != null){
            fetchDataIuRemoto(crearDatePeriodo()); // Obtener datos al montar el componente    
            // fetchDataIuRemoto(); // Obtener datos al montar el componente    
        }

        return;
    }, [selectedDate]);

    const crearDatePeriodo = () => {
        let mes = (selectedDate.getMonth() <= 8 ? '0' + (selectedDate.getMonth() + 1) : selectedDate.getMonth() + 1)
        return `${mes}/${selectedDate.getFullYear()}`;
    }

    const fetchDataIuRemoto = async (periodo = null) => {
        try {
            setDataIU(null);
            const var_periodo = periodo == null ? '' : '?periodo=' + periodo;
            console.log(periodo);

            const response = await fetch('https://chileregion.xyz/php/impuesto_unico.php' + var_periodo); // Reemplazar con tu endpoint
            const jsonData = await response.json();

            // console.log("json Data IU remoto");
            // console.log(jsonData);

            setDataIU(jsonData);
        } catch (error) {
            console.error('Error fetching data remoto:', error);
        }
    };

    return (
        <>
            <h5>Remoto</h5>
            <div>
                <label htmlFor="mes_anio">Choose a Periodo: </label>
                <DatePicker
                    id="mes_anio"
                    selected={selectedDate} 
                    onChange={(date) => setSelectedDate(date)}
                    // renderMonthContent={renderMonthContent}
                    showMonthYearPicker
                    dateFormat="MM/yyyy"
                />
                <hr></hr>
                <ListaImpuestoUnicoRemoto dataIU={dataIU} />
            </div>
        </>
    )

}

const ListaImpuestoUnicoRemoto =({dataIU})=>{

    return (
        <>
            { dataIU == null ? <p>...</p> :
                <>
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