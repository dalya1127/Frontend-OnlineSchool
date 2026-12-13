'use client'
import { useEffect, useState } from 'react';
import styles from './index.module.css';
import InputUserDataProps from '../model/InputUserDataProps';
export default function InputUserData(data:InputUserDataProps) {
    const [lastValue, SetLastValue] = useState<string>(data.value ?? "");
    const [isEdit, SetIsEdit] = useState<boolean>(false);
    const [value, SetValue]=useState<string>(data.value ?? "");
    useEffect(()=>{
        SetLastValue(data.value ?? "");
    },[data])
    function UpdateValue(newValue:string){
        SetIsEdit(true);
        SetValue(newValue);
    }
    function Cancel(){
        SetValue(lastValue);
        SetIsEdit(false);
    }
    function Save(){
        data.updateValue(value);
        SetIsEdit(false);
    }
    return (
        <div className={styles.main}>
            <input onChange={(e)=>UpdateValue(e.target.value)} type='text' className={`${styles.inputData} ${isEdit?styles.isEditMode:styles.general}`} placeholder={data.placeHolder} value={value}></input>
            {
                isEdit ?
                    <>
                        <div className={styles.buttonPlace}><button onClick={Save} className={styles.buttons}>✓</button></div>
                        <div className={styles.buttonPlace}><button onClick={Cancel} className={styles.buttons}>✘</button></div>
                    </>
                    :
                    <></>
            }
        </div>)
}
