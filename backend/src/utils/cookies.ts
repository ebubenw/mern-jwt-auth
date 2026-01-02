import type { CookieOptions, Response } from "express";
import { fifteenMinutesFromNow, thirtyDaysFromNow } from "./date";

export const REFRESH_PATH = "/auth/refresh";
const secure = process.env.NODE_ENV !== "development";

const defaults: CookieOptions = {
    httpOnly: true,
    secure, 
    sameSite: "strict",
}

export const getAccessTokenCookieOptions = (): CookieOptions => ({
    ...defaults,
    expires: fifteenMinutesFromNow(),
})

export const getRefreshTokenCookieOptions = (): CookieOptions => ({
    ...defaults,
    expires: thirtyDaysFromNow(),
    path: REFRESH_PATH
})

type Params = {
    res: Response;
    accessToken: string;
    refreshToken: string;
}

export const setAuthCookies = ({res, accessToken, refreshToken}: Params): void => {
    res.cookie("accessToken", accessToken, getAccessTokenCookieOptions()).
    cookie("refreshToken", refreshToken, getRefreshTokenCookieOptions())
}

export const clearAuthCookies = (res: Response): Response =>
    res.clearCookie("accessToken").
    clearCookie("refreshToken", {
        path: REFRESH_PATH
    })