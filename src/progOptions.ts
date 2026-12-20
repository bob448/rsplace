import { program } from "commander";

export interface ProgramOptions {
    placeIds: string[];
    universeIds: string[];
    auth: string;
}

export function parseArgs() {
    program
        .option("-p, --placeids [ID...]", "The placeids to scan.", [])
        .option("-u, --universeids [ID...]", "The universeids to scan.", [])
        .argument("<auth>", "The roblox cookie to use when making requests.");

    program.parse();
}

export function getProgramOpts(): ProgramOptions {
    parseArgs();

    const opts = program.opts();

    return {
        placeIds: opts.placeids,
        universeIds: opts.universeids,
        auth: program.processedArgs[0],
    };
}
