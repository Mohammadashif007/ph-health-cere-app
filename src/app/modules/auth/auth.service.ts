import { UserStatus } from "@prisma/client";
import { prisma } from "../../shared/prisma";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { jwtHelper } from "../../helper/jwtHelper";

const loginUser = async (payload: { email: string; password: string }) => {
    const isUserExist = await prisma.user.findUniqueOrThrow({
        where: { email: payload.email, status: UserStatus.ACTIVE },
    });

    const isPasswordMatch = await bcrypt.compare(
        payload.password,
        isUserExist.password
    );
    if (!isPasswordMatch) {
        throw new Error("Password is incorrect");
    }

    const jwtPayload = {
        email: isUserExist.email,
        role: isUserExist.role,
    };

    const accessToken = await jwtHelper.generateToken(jwtPayload, "abcd", "1h");
    const refreshToken = await  jwtHelper.generateToken(jwtPayload, "abcd", "90d");
    return {accessToken, refreshToken}
};

export const AuthServices = {
    loginUser,
};
