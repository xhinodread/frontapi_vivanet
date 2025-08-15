import { useState, useEffect } from 'react'
import ListaParametrosRemu from './ListaParametrosRemu.jsx';

export default function Hoja2(){

    const [dataIU, setDataIU] = useState(null);

    useEffect(() => {
        fetchDataIU(); // Obtener datos al montar el componente    
        return;
    }, []);


    const fetchDataIU = async (anio = null) => {
        try {
            const var_anio = anio == null ? '' : '?anio=' + anio;
            const response = await fetch('https://localhost:7229/ParametrosRemu' + var_anio); // Reemplazar con tu endpoint
            const jsonData = await response.json();

            // console.log("jsonDataIU");
            // console.log(jsonData);

            setDataIU(jsonData);
        } catch (error) {
            console.error('Error fetching data:', error);
        }
    };

    return (
        <>
            <h1>General Impuesto Unico</h1>
            <ListaParametrosRemu datosApi={dataIU} cambioAnio={fetchDataIU} />
        </>
    )

}