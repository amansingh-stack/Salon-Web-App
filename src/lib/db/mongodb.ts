import { Env } from "@/schemas/env.schema";
import { MongoClient } from "mongodb";

const uri = Env.DB_URL;

let client: MongoClient;

declare global {
    var _mongoClient: MongoClient | undefined;
}

if (Env.NODE_ENV === "development") {
    if (!global._mongoClient) {
        global._mongoClient = new MongoClient(uri);
    }
    client = global._mongoClient;
} else {
    client = new MongoClient(uri);
}

export default client;