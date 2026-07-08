import express from "express";
import pingRouter from "./routers/v1router/ping.routers";
import v1router from "./routers/v1router/index.router";
import v2router from "./routers/v2router/index.router";
import { serverConfig } from './config';
const app=express();


app.use("/api/v1",v1router)
app.use("/api/v2",v2router)

app.listen(serverConfig.PORT,()=>{
    console.log(`The server is running on port ${serverConfig.PORT}`)
})
