export default interface CourseProps{
    id: number,
    name: string,
    description: string,
    lincPic?: string,
    isPurchased: boolean,
    progress?: number,
    countLessonCompleted?: number,
    countLessonAll: number,
}