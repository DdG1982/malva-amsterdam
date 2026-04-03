import { execSync } from "child_process";
process.chdir("/Users/dannydegraaf/Desktop/Claude Code DdG/malva-website");
execSync("npx next dev --port 3000", { stdio: "inherit", env: { ...process.env, PATH: `/Users/dannydegraaf/.nvm/versions/node/v24.14.1/bin:${process.env.PATH}` } });
