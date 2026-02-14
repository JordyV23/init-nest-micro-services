import "dotenv/config";
import * as joi from "joi";

interface EnvVars {
  PORT: number;
}

// Validacion
const envsSchema = joi
  .object({
    PORT: joi.number().required(),
  })
  .unknown(true);

// Procesado de errores
const { error, value } = envsSchema.validate(process.env);


if (error) {
  throw new Error(`Config validation error ${error.message}`);
}

const envVars: EnvVars = value;

export const envs = {
  port: envVars.PORT,
};
