export class ApiError extends Error{
    statusCode: number 
    errors: any[]
    constructor(statusCode: number, message: string, errors: any[] = []){
        super(message)
        this.statusCode = statusCode
        this.errors = errors
        this.name = this.constructor.name
    }


    static badRequest(message: string){
        return new ApiError(400, message)
    }

    static unauthorized(message: string) {
        return new ApiError(401, message)
    }
    
    static forbidden(message: string) {
        return new ApiError(403, message)
    }

    static notFound(message: string) {
        return new ApiError(404, message)
    }
    
    static internal(message: string) {
        return new ApiError(500, message)
    }
    
}