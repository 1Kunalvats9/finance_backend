export class ApiResponse {
    statusCode: number 
    message: string 
    data: any

    constructor(statusCode: number, message: string, data?: any){
        this.statusCode = statusCode
        this.message = message
        this.data = data ?? null
    }

    get success(): boolean {
        return this.statusCode < 400
    }

}