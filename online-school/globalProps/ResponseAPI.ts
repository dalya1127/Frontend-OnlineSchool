export default interface ResponseAPI {
    status: boolean,
    message: string,
    isBody: boolean,
    body?: any
}