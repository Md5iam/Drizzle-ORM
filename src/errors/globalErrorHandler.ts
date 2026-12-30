import type { NextFunction, Request, Response } from "express";
import { success } from "zod";

export const globalErrorHandler = (
    _err: unknown,
    _req: Request,
    res: Response,
    _next: NextFunction
) => {
    res.status(500).json({
        success: false,
        message: "Internal Server Error"
    })
}