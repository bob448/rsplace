import { program } from "commander";

export interface ProgramOptions {
    placeIds: string[];
    universeIds: string[];
    auth: string | undefined;
    outputOpts: {
        showDesc: boolean;
        showThumbs: boolean;
        verbose: boolean;
    };
}

export function getAuth(): string | undefined {
    let auth: string | undefined;

    if (process.env.RSPLACE_AUTH) auth = process.env.RSPLACE_AUTH;
    else if (program.processedArgs.length > 0) auth = program.processedArgs[0];

    return auth;
}

export function parseArgs() {
    program
        .name("rsplace")
        .option("-p, --placeids [ID...]", "The placeids to scan.", [])
        .option("-u, --universeids [ID...]", "The universeids to scan.", [])
        .option("-v, --verbose", "Enable extra messages", false)
        .option("-t, --show-thumbs", "Shows thumbnail URLs.", false)
        .option(
            "-d, --show-descs",
            "Shows descriptions of the found places. Disabled by default as it clutters results.",
            false,
        )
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
        outputOpts: {
            showDesc: opts.showDescs,
            verbose: opts.verbose,
            showThumbs: opts.showThumbs,
        },
    };
}
