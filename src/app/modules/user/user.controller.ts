import { Request, Response } from "express";
import catchAsync from "../../shared/catchAsync";
import { UserServices } from "./user.service";
import sendResponse from "../../shared/sendResponse";
import httpStatus from "http-status";

const createPatient = catchAsync(async (req: Request, res: Response) => {
    // const result = await UserServices.createPatient(req.body);
    console.log(req.body);
    sendResponse(res, {
        statusCode: httpStatus.CREATED,
        success: true,
        message: "User created successfully",
        data: "result",
    });
});

export const UserControllers = {
    createPatient,
};
