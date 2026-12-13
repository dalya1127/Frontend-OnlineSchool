import styles from "./index.module.css"
import InputUserData from "@/app/entities/InputUserData/ui";
import { useState } from "react";
export default function FormUserData(){
    const [Name,SetName]=useState<string>("");
    const [SecondName,SetSecondName]=useState<string>("");
    const [Email,SetEmail]=useState<string>("");
    const [Login,SetLogin]=useState<string>("");
    const [Password,SetPassword]=useState<string>("");
    return(
        <div className={styles.main}>
            <InputUserData value = {Name} placeHolder={"Введите ваше имя"} updateValue={(v:string)=>{SetName(v)}}></InputUserData>
            <InputUserData value = {SecondName} placeHolder={"Введите вашу фамилию"} updateValue={(v:string)=>{SetSecondName(v)}}></InputUserData>
            <InputUserData value = {Email} placeHolder={"Введите вашу почту"} updateValue={(v:string)=>{SetEmail(v)}}></InputUserData>
            <InputUserData value = {Login} placeHolder={"Введите ваш логин"} updateValue={(v:string)=>{SetLogin(v)}}></InputUserData>
            <InputUserData value = {Password} placeHolder={"Введите ваш пароль"} updateValue={(v:string)=>{SetPassword(v)}}></InputUserData>

        </div>
    )
}