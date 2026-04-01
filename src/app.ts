import express, { urlencoded, type NextFunction } from "express"
import { ApiError } from "./utils/ApiError"

const app = express() 

app.use(express.json())
app.use(urlencoded({extended: true}))


app.get("/", (req,res)=>{
    return res.send("Welcome to my server")
})


app.get("/health", (req, res) => {
    return res.status(200).json({status:"ok", timestamp: new Date()})
})

//authroutes <-- will add later
//userRoutes <-- will add later

app.use((req, res, next) => {
    next(new ApiError(404, `Route ${req.originalUrl} not found`))
})


export default app