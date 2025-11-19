export default {
  HOST: "localhost",
  USER: "root",
  PASSWORD: "",
  PORT: "3306",
  DB: "crud_db",
  dialect: "mysql",
  pool: {
    max: 5,
    min: 5,
    acquire: 30000,
    idle: 10000,
  },
};
