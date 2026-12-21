# What does this do?

This lists all roblox places within a roblox universe (a universe contains the game's places, along with the main place which is what is shown on the game's page).
This allows you to join and view places which are hidden to normal users.

# Warning:

To use this script, you **_must_** get your roblox cookie. This is open-source of course, so you can
check for yourself if it's malware or not.

The roblox web api requests that are used in this program require cookie authentication.

**I would strongly recommend using the `RSPLACE_AUTH` variable instead of the command line argument so that your cookie doesn't show up in your command line history, just in case. See authentication help below.**

# How to get your roblox cookie:

To get your roblox cookie, you must open the roblox home page, (https://www.roblox.com).
Press `F12` or right click and click `inspect` to open devtools.

![step 1](./assets/readme/cookie-tutorial/step1.gif)

Then go to the `network` tab.

![step 2](./assets/readme/cookie-tutorial/step2.gif)

Type in `users` in the search/filter box.

![step 3](./assets/readme/cookie-tutorial/step3.gif)

In most cases, the results will be empty. To get the results we want, refresh the page.

The results should look like this:

![step 4](./assets/readme/cookie-tutorial/step4.gif)

Click on the item labeled `users`. Scroll down in the right panel that opened until you see `Cookie`.

Right click on the value and click `Copy value`.

That's it!

![step 5](./assets/readme/cookie-tutorial/step5.gif)

**I want to make this very clear, do NOT share this cookie anywhere, this gives people access to your account.**

# Downloading a prebuilt binary

Check the `releases` page in the repository for runnable binaries.

You can also use `pnpm add -g https://github.com/bob448/rsplace.git` to install the latest binary
with pnpm instead which will also automatically update.

# Building the project

To build the project, you need to install [node and pnpm](https://nodejs.org/en/download).

Run `pnpm build`.

To get a runnable executable, just type `pnpm compile` instead.

# Extra help:

Type `rsplace --help` for all available command line options.

# Authentication help:

Instead of using the [auth] argument in the command line, use the `RSPLACE_AUTH` environment variable for more security.

Make a file named something like `auth.txt` with your cookie inside.

To set the environment variable to the file, do the following for your shell:

Bash: `export RSPLACE_AUTH=$(cat auth.txt)`
Powershell: `$env:RSPLACE_AUTH = $(cat auth.txt)`
