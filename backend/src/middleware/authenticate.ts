import type { RequestHandler } from "express"
import appAssert from "../utils/appAssert"
import { UNAUTHORISED } from "../constants/http"
import AppErrorCode from "../constants/appErrorCode"
import { verifyToken } from "../utils/jwt"

const authenticate: RequestHandler = (req, res, next) => {
    const accessToken = req.cookies.accessToken as string 
    appAssert(accessToken, UNAUTHORISED, "Not authorised", AppErrorCode.InvalidAccessToken)

    const {error, payload} = verifyToken(accessToken)
    appAssert(
        payload,
        UNAUTHORISED,
        error === "jwt expired" ? "Token expired" : "Invalid token",
        AppErrorCode.InvalidAccessToken
    )

    req.userId = payload.userId
    req.sessionId = payload.sessionId
    next()
}

export default authenticate