import express from "express";
import { pingHandler } from "../../controller/ping.controller";
const v2router=express.Router();
v2router.use("/",pingHandler);

export default v2router;
