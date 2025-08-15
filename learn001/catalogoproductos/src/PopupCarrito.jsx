import Popup from 'reactjs-popup';
import styles from './PopupCarrito.module.css'; // Estilos globales o de la aplicación
import { useEffect, useState } from 'react';
import CarrtioItems from './CarrtioItems.jsx'

// const url_image = "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b2/Walnuts_-_whole_and_open_with_halved_kernel.jpg/960px-Walnuts_-_whole_and_open_with_halved_kernel.jpg?20210425113327";

const contentStyle = { background: '#000' };
const overlayStyle = { background: 'rgba(0,0,0,0.5)' };
const arrowStyle = { color: '#000' }; // style for an svg element

const PopupCarrito = () => {

    const [datosPedido, setDatosPedido] = useState([]);

    const cargarDatosLocales = () => {
        let datos = window.localStorage.getItem('pedido')
        setDatosPedido(JSON.parse(datos))
    }

    const viewItemSW = (nombre, descrip) => {
        console.log(datosPedido)

        let listado = datosPedido.map((itemMap)=>{
           return itemMap.nombre
        });

        //console.log(listado)
        //return;

        // const handleWsp = () => {
        const mensaje = `Hola! ${nombre} solicita despacho de los siguientes productos: \r ${JSON.stringify(listado) }`;
        const url = `https://api.whatsapp.com/send/?phone=+56991648937&text=${encodeURIComponent(mensaje)}&type=phone_number&app_absent=0`;
        window.open(url, '_blank');
        // }
    }

    useEffect(() => { setDatosPedido([]) }, [])

    // <Popup trigger={<button> Trigger</button>} position="right center">
    return <Popup trigger={<button className='floating-button ' >🛒<br />Carrito </button>}
        position="center top"
        //   {...{  contentStyle, overlayStyle, arrowStyle }}
        modal
        onOpen={cargarDatosLocales}
    >
        {close => (
            <div className={styles.popupContent} >
                <div className={styles.header}>🛒 Carrito de compras 🛒</div>
                <div className={[styles.content, styles.divPop]} >
                    <ul className={styles.ul}>
                        {
                            datosPedido && datosPedido.map((item) => (
                                <CarrtioItems
                                    key={item.nombre}
                                    nombre={item.nombre}
                                    cantidad={item.cantidad}
                                    url_image={item.url_image}
                                    evento={cargarDatosLocales}
                                />
                            ))
                        }
                    </ul>
                </div>
                {datosPedido && datosPedido.length > 0 ?
                    <div className={styles.actions}>
                        <button
                            className={styles.button}
                            onClick={() => {
                                let userName = prompt("Please enter your name:");
                                console.log('enviar pedido ');
                                if (userName) {
                                    //alert("Hello, " + userName + "!");
                                    viewItemSW(userName, ['uno', 'dos'])
                                } else {
                                    alert("You didn't enter a name.");
                                }
                            }}
                        >
                            Enviar pedido
                        </button>
                        <button
                            className={styles.button}
                            onClick={() => {
                                console.log('modal closed ');
                                close();
                            }}
                        >
                            Cerrar
                        </button>
                    </div>
                    : <div className={[styles.carritoVacio]} >Carrito Vacio</div>
                }
            </div>
        )}
    </Popup>
};

export default PopupCarrito;