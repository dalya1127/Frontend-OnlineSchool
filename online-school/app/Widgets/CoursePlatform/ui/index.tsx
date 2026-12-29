' use client'
import styles from './index.module.css';
import CourseForm from "@/app/entities/CourseForm/ui";
import CourseProps from "@/app/entities/CourseForm/model/CourseProps";
import { useEffect, useState } from "react";
import GetCourses from '../api/service';

export default function CoursePlatform() {

    const [courses, SetCourses] =  useState<CourseProps[]>([]) 

    useEffect(()=>{
        async function GetData() {
            const result : CourseProps[] = await GetCourses();
            SetCourses(result);
        }
        GetData()
    }, [])

    return (
        <div className={styles.courses}>
            {courses.map(x=>
                <CourseForm
                    id = {x.id}
                    key={x.id} 
                    name={x.name}
                    isPurchased={x.isPurchased}
                    countLessonAll={x.countLessonAll}
                    countLessonCompleted={x.countLessonCompleted}
                    progress={x.progress}
                    description={x.description}
                    >
                </CourseForm>
            )}
        </div>
    )
}