"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const OrganProcess_1 = require("./processes/OrganProcess");
/**
 * Create organ process , initialize it and start it
 */
async function main() {
    const organ = new OrganProcess_1.OrganProcess();
    await organ.init();
    organ.run();
}
main();
//# sourceMappingURL=index.js.map