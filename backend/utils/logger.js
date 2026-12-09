import winston from "winston";
import path from "node:path";
import { fileURLToPath } from "node:url";

const logDirectory = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../logs");
const activityEvents = new Set([
    "student.added",
    "student.updated",
    "student.deleted"
]);

const activityOnly = winston.format((info) =>
    activityEvents.has(info.event) ? info : false
);

const logger = winston.createLogger({
    level: "info",
    format: winston.format.combine(
        winston.format.timestamp(),
        winston.format.json()
    ),
    transports: [
        new winston.transports.File({
            filename: path.join(logDirectory, "error.log"),
            level: "error"
        }),
        new winston.transports.File({
            filename: path.join(logDirectory, "activity.log"),
            format: activityOnly()
        })
    ]
});

export default logger;
