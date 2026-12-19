import { test as Teardown } from "@playwright/test";
import { rmSync } from "node:fs";

import { storageStatePath } from "../auth/storageState.ts";

Teardown("cleanup authentication", async () => {

    rmSync(storageStatePath, { force: true });

    console.log("Authentication storage state deleted successfully.");

});