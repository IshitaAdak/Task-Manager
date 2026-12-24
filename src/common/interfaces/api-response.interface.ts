export interface ApiResponse<T=null>{
    status: 'success'|'error',
    statusCode: number,
    message: string,
    data: T,
    errors?:string[]|null
}