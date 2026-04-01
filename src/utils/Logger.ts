import winston from "winston";
import { env } from "../config/env";

class Logger {
    private static logger = winston.createLogger({
        level: env.NODE_ENV === "development" ? "debug": "warn",
        format: winston.format.combine(
            winston.format.timestamp(),
            winston.format.colorize(),
            winston.format.printf(({timestamp, level, message}) => {
                return `[${timestamp}] ${level}: ${message}`
            })
        ),
        transports: [
            new winston.transports.Console()
        ]
    })

    static info(message: string) {
        Logger.logger.info(message)
    }

    static warn(message: string) {
        Logger.logger.warn(message)
    }

    static debug(message: string) {
        Logger.logger.debug(message)
    }

    static error(message: string) {
        Logger.logger.error(message)
    }
}


export {Logger}