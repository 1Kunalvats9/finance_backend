import dotenv from "dotenv"
dotenv.config()
import app from "./app"
import { Logger } from "./utils/Logger"
import { env } from "./config/env"

const port = env.PORT

app.listen(port, ()=>{
    Logger.info(`Server is running on port: ${port}`)
})