import { mkdirSync } from "node:fs";
import { randomUUID } from "node:crypto";
import path, { dirname, extname } from "node:path";
import { fileURLToPath } from "node:url";
import multer from "multer";

export const uploadsDirectory = path.resolve(
    dirname(fileURLToPath(import.meta.url)),
    "../uploads"
);

mkdirSync(uploadsDirectory, { recursive: true });

const storage = multer.diskStorage({
    destination: uploadsDirectory,
    filename: (req, file, callback) => {
        callback(null, `${randomUUID()}${extname(file.originalname).toLowerCase()}`);
    },
});

const fileFilter = (req, file, callback) => {
    const allowedFileTypes = [".jpeg", ".jpg", ".png", ".gif"];
    if (allowedFileTypes.includes(extname(file.originalname).toLowerCase())) {
        callback(null, true);
    } else {
        const error = new Error("Invalid File Type");
        error.statusCode = 400;
        callback(error, false);
    }
};

const upload = multer({
    storage,
    fileFilter,
    limits: { fileSize: 1024 * 1024 * 5 },
});

export default upload;