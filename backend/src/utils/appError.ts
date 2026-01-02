import AppErrorCode from "../constants/appErrorCode";
import type { HttpStatusCode } from "../constants/http";


export class AppError extends Error {
    constructor(
        message: string,
        public statusCode: HttpStatusCode,
        public errorCode?: AppErrorCode
    ) {
        super(message);
    }
}

export default AppError