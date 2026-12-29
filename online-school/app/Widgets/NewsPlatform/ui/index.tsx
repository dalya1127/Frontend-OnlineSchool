import NewsProps from "@/app/entities/news/model/NewsProps"
import News from "../../../entities/news/ui"
import styles from './index.module.css';
import { useState, useEffect } from "react";
import GetNews from "../api/service"

export default function NewsPlatform() {
    const [news, SetNews] = useState<NewsProps[]>([])

    useEffect(() => {
        async function GetData() {
            const result: NewsProps[] = await GetNews();
            SetNews(result);
        }
        GetData()
    }, [])

    return (

        <div className={styles.news}>
            {news.map(x =>
                <News key={x.id} id={x.id} text={x.text} linkImage={x.linkImage}
                    date={x.date}></News>
            )}
        </div>
    )
}