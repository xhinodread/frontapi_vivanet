import React, { useState } from 'react';

import styles from './RadioButtons.module.css'

function RadioButtons() {
  const [selectedOption, setSelectedOption] = useState('kilo');

  const handleOptionChange = (changeEvent) => {
    setSelectedOption(changeEvent.target.value);
  };

  return (
    <div className={styles.seleccion} >
      <label>
        <input
          type="radio"
          value="Cuarto"
          checked={selectedOption === 'Cuarto'}
          onChange={handleOptionChange}
        />
        Cuarto
      </label>
      <label>
        <input
          type="radio"
          value="medio"
          checked={selectedOption === 'medio'}
          onChange={handleOptionChange}
        />
        Medio
      </label>
      <label>
        <input
          type="radio"
          value="kilo"
          checked={selectedOption === 'kilo'}
          onChange={handleOptionChange}
        />
        kilo
      </label>
      {/* <p>You have selected: {selectedOption}</p> */}
    </div>
  );
}

export default RadioButtons;