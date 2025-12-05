// import dotenv from 'dotenv'
// import { Pool } from 'pg'



// // dotenv.config()
// if (!process.env.ENV) {
//   dotenv.config();
// } else {
//   dotenv.config({ override: false });
// }
// // Only load .env if ENV not already provided (e.g., by cross-env)
// if (!process.env.ENV) {
//   dotenv.config();
// } else {
//   dotenv.config({ override: false });
// }
// const {
//     POSTGRES_HOST,
//     POSTGRES_DB,
//     POSTGRES_USER,
//     POSTGRES_PASSWORD,
//     ENV,
//     POSTGRES_TEST_DB,
//     POSTGRES_PORT
// } = process.env 

// let client!: Pool; 

// console.log(ENV)
// if (ENV === 'dev') {
//  client = new Pool({
//     host: POSTGRES_HOST,
//     database: POSTGRES_DB,
//     user: POSTGRES_USER,
//     password: POSTGRES_PASSWORD,

// })
// }
// if (ENV === 'test') {
//     client = new Pool({
//         host: POSTGRES_HOST,
//         database: POSTGRES_TEST_DB,
//         user: POSTGRES_USER,
//         password: POSTGRES_PASSWORD,
//         port: POSTGRES_PORT as unknown as number
//         })
//     }
// export default client

import dotenv from 'dotenv';
import { Pool } from 'pg';

// Load .env once
dotenv.config();

const {
  POSTGRES_HOST,
  POSTGRES_DB,
  POSTGRES_USER,
  POSTGRES_PASSWORD,
  ENV,
  POSTGRES_TEST_DB,
  POSTGRES_PORT
} = process.env;

console.log("Running in environment:", ENV);

let client: Pool;

if (ENV === 'test') {
  client = new Pool({
    host: POSTGRES_HOST,
    database: POSTGRES_TEST_DB,
    user: POSTGRES_USER,
    password: POSTGRES_PASSWORD,
    port: Number(POSTGRES_PORT)
  });
} else {
  client = new Pool({
    host: POSTGRES_HOST,
    database: POSTGRES_DB,
    user: POSTGRES_USER,
    password: POSTGRES_PASSWORD,
    port: Number(POSTGRES_PORT)
  });
}

export default client;