import { sign, verify } from "jsonwebtoken";

import cfgObj from "../config/config";

interface JWTFormat {
  id: string;
  email: string;
  role: string;
}

export class JWTService {
  encodeJWT(payload: JWTFormat): string {
    const token = sign(payload, cfgObj.JWT_SECRET_KEY, { algorithm: "HS256" });
    return token;
  }
  decodeJWT(jwt: string): JWTFormat {
    const payload = verify(jwt, cfgObj.JWT_SECRET_KEY);
    return payload as JWTFormat;
  }
}
