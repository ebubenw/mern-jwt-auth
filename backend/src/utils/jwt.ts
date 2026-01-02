import type { SignOptions, VerifyOptions } from "jsonwebtoken";
import type { SessionDocument } from "../models/session.model";
import type { UserDocument } from "../models/user.model";
import jwt from "jsonwebtoken";
import { JWT_REFRESH_SECRET, JWT_SECRET } from "../constants/env";

export type RefreshTokenPayload = {
    sessionId: SessionDocument["_id"];
}

export type AccessTokenPayload = {
    userId: UserDocument["_id"];
    sessionId: SessionDocument["_id"];
}

export type SignOptionsAndSecret = SignOptions & {
    secret: string;
}

const defaults: SignOptions = {
    audience: ["user"]
}

export const accessTokenSignOptions: SignOptionsAndSecret = {
    expiresIn: "15m",
    secret: JWT_SECRET
}

export const refreshTokenSignOptions: SignOptionsAndSecret = {
    expiresIn: "30d",
    secret: JWT_REFRESH_SECRET
}

export const signToken = (
    payload: AccessTokenPayload | RefreshTokenPayload,
    options?: SignOptionsAndSecret
) =>{
    const {secret, ...signOptions} = options || {};
    return jwt.sign(payload, secret || JWT_SECRET, {...defaults, ...signOptions})
}

export const verifyToken = <TPayload extends object = AccessTokenPayload>(
    token: string,
    options?: VerifyOptions & { secret: string }
): { payload: TPayload | null; error: string | null } => {
    const {secret = JWT_SECRET, ...verifyOptions} = options || {}

    try{
        const payload = jwt.verify(token, secret, {
            ...defaults,
            ...verifyOptions
        } as VerifyOptions) as TPayload;
        return {
            payload,
            error: null,
        }
    }catch(err: any){
        return {
            error: err.message,
            payload: null,
        }
    }
}