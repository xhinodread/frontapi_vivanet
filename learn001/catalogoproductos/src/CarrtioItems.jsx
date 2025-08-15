import styles from './PopupCarrito.module.css'; // Estilos globales o de la aplicación

const CarrtioItems = ({ nombre = "", precio = 0, cantidad = 0, url_image, evento }) => {
    
    const sacarItemCarrito = (itemCarrito) => {
        let getStore = JSON.parse(window.localStorage.getItem('pedido'));
        
        let eval_exist = getStore.some(item => item.nombre === itemCarrito);
        if (eval_exist) {           
            const newCarrito = getStore.filter(element => element.nombre !== itemCarrito);
            window.localStorage.clear();
            window.localStorage.setItem('pedido', JSON.stringify(newCarrito))
            evento();
        }
    }

    return (
        <>
            <li className={styles.cartItem}>
                <div className={styles.itemInfo}>
                    <div className={styles.itemImage}>
                        <img src={url_image}
                            alt={nombre} />
                    </div>
                    <div className={styles.itemDetails}>
                        <h3>{nombre}</h3>
                        <p>Price: ${"10.000"} el kilo</p>
                        <p>{cantidad}</p>
                    </div>
                    <div>
                        <button
                            className={styles.removeButton}
                            onClick={() => {
                                sacarItemCarrito(nombre)
                            }}
                        >
                            ❌
                        </button>
                    </div>
                </div>
            </li>
        </>
    )
};

export default CarrtioItems;