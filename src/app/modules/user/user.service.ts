import { Prisma } from "@prisma/client";

const createPatient = async (payload: Prisma.UserCreateInput) => {
    console.log(payload);

};

export const UserServices = {
    createPatient,
};
