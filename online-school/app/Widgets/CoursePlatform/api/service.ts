"use server"

import ResponseAPI from "@/globalProps/ResponseAPI"
const URL = "http://localhost:5156/api/course/"

export default async function GetCourses()
{
    const response = await fetch(
        URL ,
        {
            method: 'GET',
            headers: { 'Content-Type' : 'application/json' }
        }
    )

    if (!response.ok)
    {
        // Обработать ошибки
    }
    else
    {
        const responseApi : ResponseAPI = await response.json();

        if (!responseApi.status)
        {
            // обработать ошибки
        }

        else
        {
            if (responseApi.isBody)
            {
                return responseApi.body;
            }
            else
            {
                return [];
            }
        }
    }

}