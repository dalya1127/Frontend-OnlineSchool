'use client'
import Homework from '../entities/Homework/ui';
import styles from './page.module.css';
import Header from "../entities/Header/ui"
import Footer from "../entities/Footer/ui"
import NewsPlatform from '../Widgets/NewsPlatform/ui';
import CoursePlatform from '../Widgets/CoursePlatform/ui';
import { useState } from 'react';
import HomeworkPlatform from '../Widgets/HomeworkPlatform/ui';
import UserSettingPlatform from '../Widgets/UserSettingPlatform/ui';

export default function Lk() {
    const [state, SetState] = useState<Number>(1);

    return (
        <div className={styles.main}>
            <Header isRenderMenu = {true} handlerClick={SetState}></Header>
            {state == 1 ? <NewsPlatform></NewsPlatform> : <></>}
            {state == 2 ? <CoursePlatform></CoursePlatform> : <></>}
            {state == 3 ? <UserSettingPlatform></UserSettingPlatform> : <></>}
            {state == 4 ? <HomeworkPlatform></HomeworkPlatform> : <></>}
            <Footer></Footer>
        </div>
    )
}