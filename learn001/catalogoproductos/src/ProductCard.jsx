import React, { useState } from 'react';
import styles from './ProductCard.module.css'; // Importa los estilos CSS Module

import RadioButtons from './components/RadioButtons.jsx';

export function ProductCard({ product }) {

  const [elProducto, setElProducto] = useState(product)
  const [datosStore, setDatosStore] = useState([])

  const saveToStorage = () => {
    // guardar aqui
    let getStore = JSON.parse(window.localStorage.getItem('pedido'));

    // console.log(elProducto)

    if (getStore == null) {
      getStore = [{ nombre: elProducto.name, cantidad: 1, url_image: elProducto.image }];
    } else {
      let eval_exist = getStore.some(item => item.nombre === elProducto.name);
      if (!eval_exist) {
        console.log("add")
        console.log(elProducto.name)
        getStore.push({ nombre: elProducto.name, cantidad: 1, url_image: elProducto.image });
      }
    }
    window.localStorage.setItem('pedido', JSON.stringify(getStore))
  }

  return (
    <div className={styles.productCard}>
      <img src={elProducto.image} alt={elProducto.name} className={styles.productImage} />
      <div>
        <h3 className={styles.productName}>{elProducto.name.toUpperCase()}</h3>
        <p className={styles.productDescription}>Simplemente el texto de relleno de las imprentas y archivos de texto. Lorem Ipsum ha sido el texto de relleno estándar de las industrias desde el año 1500</p>
        <p className={styles.productPrice}>{elProducto.price}</p>
      </div>
      <RadioButtons />
      <button className={styles.addToCartButton} onClick={saveToStorage} >Enviar al carrito</button>
    </div>
  );
};

// export default ProductCard;