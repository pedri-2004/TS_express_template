//all the configuration for the project is defined here
import dotenv from 'dotenv';

type ServerConfig ={
    PORT:number
}
function loadenv() {
dotenv.config()
}
loadenv();

export const serverConfig:ServerConfig = {
    PORT:Number(process.env.PORT)||3001
}

