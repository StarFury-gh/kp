import { once } from "../utils";

interface ConfigObject {
  DATABASE_URL: string;
  JWT_SECRET_KEY: string;
}

function initConfig(): ConfigObject {
  const cfgObj: ConfigObject = {
    DATABASE_URL: process.env.DATABASE_URL || "",
    JWT_SECRET_KEY: process.env.JWT_SECRET_KEY || "",
  };
  return cfgObj;
}

const cfgObj = initConfig();
export default cfgObj;
