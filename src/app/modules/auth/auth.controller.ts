import { Request, Response } from "express";
import catchAsync from "../../shared/catchAsync";
import { AuthServices } from "./auth.service";
import sendResponse from "../../shared/sendResponse";

const loginUser = catchAsync(async (req: Request, res: Response) => {
    const result = await AuthServices.loginUser(req.body);
    const { accessToken, refreshToken, needPasswordChange } = result;
    res.cookie(accessToken, {
        secure: true,
        httpOnly: true,
        sameSite: "none",
        maxAge: 1000 * 60 * 60,
    });
    res.cookie(refreshToken, {
        secure: true,
        httpOnly: true,
        sameSite: "none",
        maxAge: 1000 * 60 * 60 * 24 * 90,
    });
    sendResponse(res, {
        success: true,
        message: "Login successfully done",
        statusCode: 200,
        data: {
            needPasswordChange,
        },
    });
});

export const AuthControllers = {
    loginUser,
};
