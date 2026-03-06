import type { ZodObject, ZodPipe, ZodRawShape } from "zod"

interface EnvOptions {
    source?:NodeJS.ProcessEnv
    serviceName?:string
}


type SchemaOutput<TSchema extends ZodRawShape> = ZodObject<TSchema>["_output"];

export const createEnv = <TSchema extends ZodRawShape>(
    schema:ZodObject<TSchema>,
    options:EnvOptions= {}
): SchemaOutput<TSchema> => {
    const {source=process.env,serviceName="app"} = options
    const parsed =schema.safeParse(source)
    
    if(!parsed.success){
        const formattedErrors = parsed.error.format()
        console.error(`[${serviceName}] ❌ Invalid environment variables ${JSON.stringify(formattedErrors)}`)
    }

    return parsed.data

}

export type EnvSchema<Tshape extends ZodRawShape> = ZodObject<Tshape>; 