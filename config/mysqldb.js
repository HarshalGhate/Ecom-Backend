import mysql from "mysql2";
export const dbConfig = {
    host: "localhost",
    user: "root",
    password: "Harshal@123",
    database: "Ecom_DB"
};

const mysqlDb = mysql.createConnection(dbConfig);
mysqlDb.connect((err) => {
    if (err) {
        console.error("Error connecting to MySQL database:", err.message);
        return;
    }
    console.log("Connected to MySQL database");
});

export default mysqlDb;