
const dns = require("node:dns");
dns.setServers(["8.8.8.8", "8.8.4.4"]);



require("dotenv").config();

const app = require("./app");
const connectDB = require("./config/db.js");

const PORT = process.env.PORT || 3000;

const startServer = async () => {
    try {
        await connectDB();

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });

    } catch (error) {
        console.log("Server Error:", error.message);
        process.exit(1);
    }
};

startServer();