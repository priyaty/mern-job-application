import React, { useState } from 'react'
import styles from './RadioSelectDropdown.module.scss';
import SvgIcon from '@/components/atoms/svg-icon';
import RadioButton from '../radio-button';

interface RadioSelectDropdownProps {
  options: string[];
  className?: string;
}

const RadioSelectDropdown: React.FC<RadioSelectDropdownProps> = ({ options }) => {
  const [selectedValues, setSelectedValues] = useState<string[]>([]);

  const toggleDropdown = () => {

  }

  const handleOnSelect = (value: string) => {
    let selectedItemsCopy = [...selectedValues];
    if(selectedItemsCopy.includes(value)){
      selectedItemsCopy = selectedItemsCopy.filter(item => item !== value);
    }else {
      selectedItemsCopy = [...selectedItemsCopy, value]
    }

    setSelectedValues(selectedItemsCopy)
  }

  return (
    <div className={styles.wrapper}>
      <div className={styles.header} onClick={toggleDropdown}>
        Select options
        <SvgIcon name='arrow-down' className={styles['arrow-icon']} />
      </div>
      <ul className={styles['dropdown-list']}>
        {
          options.map((item, index) => <li className={styles['dropdown-item']} key={item}>
            <RadioButton id={item} label={item} onChange={() => handleOnSelect(item)} name="seniority-level" />
          </li>)
        }
      </ul>
    </div>
  )
}

export default RadioSelectDropdown