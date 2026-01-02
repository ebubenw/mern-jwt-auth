import type { ErrorRequestHandler, Response } from "express";
import { BAD_REQUEST, INTERNAL_SERVER_ERROR, OK } from "../constants/http.js";
import { z } from "zod";
import AppError from "../utils/appError.js";
import { clearAuthCookies, REFRESH_PATH } from "../utils/cookies.js";

const handleZodError = (error: z.ZodError, res: Response) => {
  const errors = error.issues.map((issue) => ({
    path: issue.path.join("."),
    message: issue.message
  }))
    return res.status(BAD_REQUEST).json({
        message: error.message,
        errors
    })
}

const handleAppError = (error: AppError, res: Response) => {
  return res.status(error.statusCode).json({
    message: error.message,
    appErrorCode: error.errorCode
  })
}

const errorHandler: ErrorRequestHandler = (error, req, res, next) => {
  console.log(`PATH: ${req.path}`, error);

  if(req.path === REFRESH_PATH){
    clearAuthCookies(res)
    return res.status(OK).json({
        message: "Refresh token expired"
    })
  }

  if(error instanceof z.ZodError){
    return handleZodError(error, res)
  }

  if(error instanceof AppError){
    return handleAppError(error, res)
  }

  return res.status(INTERNAL_SERVER_ERROR).send("Internal server error");
};

export default errorHandler;
