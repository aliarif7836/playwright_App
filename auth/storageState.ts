
import path from "node:path";

// Authentication folder location
export const authDirectory = path.resolve(
    process.cwd(),
    ".playwright",
    "auth"
);

// Authentication file location
export const storageStatePath = path.join(
    authDirectory,
    "user.json"
);
