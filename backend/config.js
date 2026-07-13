import dotenv from "dotenv";

//Ejecutamos la libreria dot env
dotenv.config();

export const config = {
    server:{
        port:process.env.PORT || 4000,
    },
    db:{
        URI:process.env.DB_URI,
    },
    JWT:{
        secret:process.env.jwt_secret_key,
    },
    wompi:{
        grant_type:process.env.GRANT_TYPE,
        audience:process.env.AUDIENCE,
        client_id:process.env.CLIENT_ID,
        client_secret:process.env.CLIENT_SECRET,
    },
    security:{
        maxLoginAttemps:5,
        lockTimesMs: 5 * 60 *1000,
    },
};