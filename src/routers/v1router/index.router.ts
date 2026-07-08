import express from "express";
import { pingHandler } from "../../controller/ping.controller";
const v1router=express.Router();
v1router.use("/",pingHandler);
v1router.get("/health",(req,res)=>{
res.status(200).send("ok")
})
export default v1router;