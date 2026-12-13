import styles from "./index.module.css"
import Image from "next/image"
import { useState, useEffect } from "react";
const defaultImage = 'https://media.istockphoto.com/id/1337144146/ru/%D0%B2%D0%B5%D0%BA%D1%82%D0%BE%D1%80%D0%BD%D0%B0%D1%8F/%D0%B2%D0%B5%D0%BA%D1%82%D0%BE%D1%80-%D0%B7%D0%BD%D0%B0%D1%87%D0%BA%D0%B0-%D0%BF%D1%80%D0%BE%D1%84%D0%B8%D0%BB%D1%8F-%D0%B0%D0%B2%D0%B0%D1%82%D0%B0%D1%80%D0%B0-%D0%BF%D0%BE-%D1%83%D0%BC%D0%BE%D0%BB%D1%87%D0%B0%D0%BD%D0%B8%D1%8E.jpg?s=612x612&w=0&k=20&c=fHyhvKma_mzzlFxVsuAoB7juqZOWt-ZUO56PRvkAO_c='
export default function ImageUser() {
    const [isExistPhoto, SetIsExit] = useState<boolean>(true);
    const [linkPhoto, SetLinkPhoto] = useState<string>(defaultImage);
    useEffect(() => {
        const result = GetPhoto()
        if (result != undefined) {
            SetLinkPhoto(result)
            SetIsExit(true)
        }
    }, [])
    function GetPhoto(): string | undefined {
        return undefined
    }
    return (
        <div className={styles.main}>
            <Image
                src={linkPhoto}
                width={100} height={100}
                style={{ width: "100%", height: "auto" }}
                alt={"logo"}>
            </Image>
            <div className={styles.buttonPlace}>
                <button className={styles.buttons}>Загрузить</button>
                {isExistPhoto ? <button className={styles.buttons}>Сбросить</button> : <></>}
            </div>
        </div>
    )
}