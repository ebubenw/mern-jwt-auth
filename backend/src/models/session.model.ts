import mongoose from "mongoose";
import { de } from "zod/locales";
import { thirtyDaysFromNow } from "../utils/date";

export interface SessionDocument extends mongoose.Document {
    userId: mongoose.Types.ObjectId;
    userAgent?: string;
    expiresAt: Date;
    createdAt: Date;
}

const sessionSchema = new mongoose.Schema<SessionDocument>({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        index: true
    },
    userAgent: {
        type: String,
    },
    expiresAt: {
        type: Date,
        required: true,
        default: thirtyDaysFromNow
    },
    createdAt: {
        type: Date,
        required: true,
        default: Date.now
    }
})

const SessionModel = mongoose.model<SessionDocument>(
    "Session",
    sessionSchema,
)

export default SessionModel
