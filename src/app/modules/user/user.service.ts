import { Prisma } from "@prisma/client";
import { createPatientInput } from "./user.interface";
import bcrypt from "bcrypt";
import config from "../../../config";
import { prisma } from "../../shared/prisma";
import { Request } from "express";
import { fileUploader } from "../../helper/fileUpload";

const createPatient = async (payload: createPatientInput) => {
    console.log(payload);
};

export const UserServices = {
    createPatient,
};
