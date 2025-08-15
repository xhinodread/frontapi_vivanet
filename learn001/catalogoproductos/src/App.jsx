//import React from 'react';
import { useState, useEffect } from 'react';
import { ProductCatalog } from './ProductCatalog.jsx';
import PopupCarrito from './PopupCarrito.jsx'
import './App.css'; // Estilos globales o de la aplicación

const url_image = "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Walnuts_-_whole_and_open_with_halved_kernel.jpg/960px-Walnuts_-_whole_and_open_with_halved_kernel.jpg?20210425113327";

export function App() {

  const products = [
    { id: 1, name: 'Almendras', price: '12.500 CLP/kg', image: url_image },
    { id: 2, name: 'Nueces', price: '10.000 CLP/kg', image: url_image },
    { id: 3, name: 'Maní Tostado', price: '7.800 CLP/kg', image: url_image },
    { id: 4, name: 'Pistachos', price: '18.200 CLP/kg', image: url_image },
    { id: 5, name: 'Castañas de Cajú', price: '15.000 CLP/kg', image: url_image },
    { id: 6, name: 'Pasas Morenas', price: '5.500 CLP/kg', image: url_image },
    { id: 7, name: 'Semillas de Girasol', price: '6.000 CLP/kg', image: url_image },
    { id: 8, name: 'Dátiles', price: '9.000 CLP/kg', image: url_image },
  ];

  const [data, setData] = useState(null);

  const fetchData = async () => {
    try {
      const response = await fetch('https://chileregion.xyz/app/catalogo_frutos.php'); // Reemplazar con tu endpoint
      const jsonData = await response.json();

      console.log(jsonData);

      setData(jsonData);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  };


  useEffect(() => {
    fetchData(); // Obtener datos al montar el componente
    //const intervalId = setInterval(fetchData, 60000); // Actualizar cada 60 segundos
    //return () => clearInterval(intervalId); // Limpiar el intervalo al desmontar el componente
    return;
  }, []);

  // console.log("data");
  // console.log(data);

  const vaciarCarrito =()=>{
    window.localStorage.clear();
  }

  return (
    < >
      <div className='decora_arriba' ></div>
      <h1>Nuestro Catálogo de Frutos Secos</h1>
      {/* <button className="floating-button" onClick={fetchData} >Enviar<br/>Cotizacion </button> */}
      <button className="button" onClick={vaciarCarrito} >Vaciar carrito 🛒</button>
      <PopupCarrito />
      <div id="popup-root" style={{overflowY:scroll}} />
      {data != null ? <ProductCatalog products={data} /> : <></>}
      <div className='decora_abajo' ></div>
      <div className='abajo'  ></div>

    </>
  );
}

// export default App;


