import FormUserData from "../../FormUserData/ui"
import styles from "./index.module.css"
import ImageUser from "@/app/entities/ImageUser/ui"
export default function UserSettingPlatform(){
    return(
        <div className={styles.main}>
            <FormUserData></FormUserData>
            <ImageUser></ImageUser>
        </div>
    )
}