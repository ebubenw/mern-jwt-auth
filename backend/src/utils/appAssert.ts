import assert from "node:assert";
import { AppError } from "./appError";
import type { HttpStatusCode } from "../constants/http";
import type AppErrorCode from "../constants/appErrorCode";

type AppAssert = (
    condition: any,
    httpStatusCode: HttpStatusCode,
    message: string,
    appErrorCode?: AppErrorCode
) => asserts condition;

/**
 * asserts a condition and throws in AppError if the condition is falsy
 */

const appAssert: AppAssert = (
    condition,
    httpStatusCode,
    message,
    appErrorCode
) => assert(condition, new AppError(message, httpStatusCode, appErrorCode))

export default appAssert