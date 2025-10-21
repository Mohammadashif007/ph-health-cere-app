import express from "express";
import { UserControllers } from "./user.controller";

const router = express.Router();

router.post("/create-patient", UserControllers.createPatient);

export const UserRoutes = router;
