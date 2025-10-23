import { Prisma } from "@prisma/client";
import { createPatientInput } from "./user.interface";
import bcrypt from "bcrypt";
import config from "../../../config";
import { prisma } from "../../shared/prisma";
import { Request } from "express";
import { fileUploader } from "../../helper/fileUpload";

const createPatient = async (req: Request) => {
    if (req.file) {
        console.log("file is exist :", req.file);
        const result = await fileUploader.uploadToCloudinary(req.file);
        req.body.patient.profilePhoto = result?.secure_url;
    }

    const hashedPassword = await bcrypt.hash(
        req.body.password,
        Number(config.bcrypt_salt_round)
    );

    const result = await prisma.$transaction(async (tx) => {
        await tx.user.create({
            data: {
                email: req.body.patient.email,
                password: hashedPassword,
            },
        });
        return await tx.patient.create({
            data: req.body.patient,
        });
    });
    return result;
};

export const UserServices = {
    createPatient,
};
