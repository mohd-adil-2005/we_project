const { MongoMemoryServer } = require("mongodb-memory-server");

async function start() {
    const mongo = await MongoMemoryServer.create({
        instance: {
            port: 27017,
            dbName: "wanderLust",
        },
    });

    console.log("Using temporary in-memory MongoDB at mongodb://localhost:27017/wanderLust");
    require("./index.js");
}

start().catch((err) => {
    console.error("Failed to start the local MongoDB instance:", err);
    process.exitCode = 1;
});
