import { program } from "commander";

export interface ProgramOptions {
    placeIds: string[];
    universeIds: string[];
    auth: string | undefined;
}

export function getAuth(): string | undefined {
    let auth: string | undefined;

    if (process.env.RSPLACE_AUTH) auth = process.env.RSPLACE_AUTH;
    else if (program.processedArgs.length > 0) auth = program.processedArgs[0];

    return auth;
}

export function parseArgs() {
    program
        .option("-p, --placeids [ID...]", "The placeids to scan.", [])
        .option("-u, --universeids [ID...]", "The universeids to scan.", [])
        .argument(
            "[auth]",
            "The roblox cookie to use when making requests. \
You can also use the RSPLACE_AUTH environment variable which is highly recommended \
instead of using this argument.",
        );

    program.parse();
}

export function getProgramOpts(): ProgramOptions {
    parseArgs();

    const opts = program.opts();

    return {
        placeIds: opts.placeids,
        universeIds: opts.universeids,
        auth: getAuth(),
    };
}
