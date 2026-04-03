import express, { urlencoded, type NextFunction } from "express"
import { ApiError } from "./utils/ApiError"
import authRoutes from "./modules/auth/auth.router"
import userRoutes from "./modules/user/user.router"
import recordRoutes from "./modules/record/record.router"
import dashboardRoutes from "./modules/dashboard/dashboard.router"

const app = express() 

app.use(express.json())
app.use(urlencoded({extended: true}))


app.get("/", (req,res)=>{
    return res.send("Welcome to my server")
})


app.get("/health", (req, res) => {
    return res.status(200).json({status:"ok", timestamp: new Date()})
})

app.use("/api/auth", authRoutes)
app.use('/api/users', userRoutes)
app.use('/api/records', recordRoutes)
app.use("/api/dashboard", dashboardRoutes)

app.use((req, res, next) => {
    next(new ApiError(404, `Route ${req.originalUrl} not found`))
})


export default app