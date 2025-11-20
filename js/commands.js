var linkedin = "https://www.linkedin.com/in/pauldorney/";
var twitter = "https://twitter.com/jetrased";
const password = ""; // Remove hardcoded password
var github = "https://github.com/pdorney";
var email = 'mailto:pdorney@gmail.com';

whois = [
"<br>",
"Hi, I'm Paul! 🏴‍☠️",
"I'm a software developer, founder and startup advisor 🎲,",
"After graduating from UCC in computer science and spending a year in Galway (Highly recommend) - I moved to the US to continue my career.",
"After stops at the large corporations of Fidelity Investments & SAS Institute, I decided to take the plunge and found my own company in 2016.",
"Silbo was a two-sided marketplace for sports officials - think 'Uber Of Sports Officials'",
"We successfully exited in 2020 to Comcast/NBC after many ups, downs, and lots of learning.",
"The next adventure had me take over the technology team at PunchlistUSA (Rebranded to BOSSCAT).",
"During my 3 years as CTO - We revamped the entire company from top to bottom, raised a $39m series A,",
"won plenty of company awards, and skyrocketed revenue all while stabilizing the current technology stack and building an entirely new platform.",
"<br>"
];

whoami = [
  "<br>",
  "In the vast, indifferent cosmos, you're a remarkable, towel-carrying hitchhiker, ",
  "navigating the galaxy with a peculiar blend of optimism and a critical need for tea, all while knowing the importance of the number 42.",
  "<br>"
];

social = [
  "<br>",
  'linkedin       <a href="' + linkedin + '" target="_blank">linkedin/pauldorney' + "</a>",
  'twitter        <a href="' + twitter + '" target="_blank">twitter/jetrased' + '</a>',
  'github         <a href="' + github + '" target="_blank">github/pdorney' + "</a>",
  "<br>"
];

secret = [
  "<br>",
  '<span class="command">sudo</span>           Only use if you\'re admin',
  "<br>"
];

projects = [
  "<br>",
  "Still curating... most projects are offline, on GitHub, or confidential.",
  "<br>"
];

// Command help data structure
const commandHelp = {
  whois: {
    description: "Display information about Paul Dorney",
    details: "Shows a detailed biography including education, career history, and professional journey from Ireland to the US, including founding Silbo and serving as CTO at BOSSCAT.",
    usage: "whois",
    category: "Information"
  },
  whoami: {
    description: "Philosophical question about identity",
    details: "A playful reference to Douglas Adams' 'The Hitchhiker's Guide to the Galaxy' that prompts you to reflect on your own identity in the vast cosmos.",
    usage: "whoami",
    category: "Information"
  },
  social: {
    description: "Display social media links",
    details: "Shows clickable links to LinkedIn, Twitter, and GitHub profiles. You can also access these directly using the individual commands: linkedin, twitter, or github.",
    usage: "social",
    category: "Social"
  },
  secret: {
    description: "Access hidden features",
    details: "Prompts for a password to unlock secret commands. Use this to discover hidden functionality in the terminal.",
    usage: "secret",
    category: "Special"
  },
  projects: {
    description: "View coding projects",
    details: "Displays information about coding projects. Most projects are currently offline, on GitHub, or confidential.",
    usage: "projects",
    category: "Information"
  },
  history: {
    description: "View command history",
    details: "Displays all previously executed commands in chronological order. Useful for reviewing what you've tried or repeating commands.",
    usage: "history",
    category: "System"
  },
  list: {
    description: "List all available commands",
    details: "Shows a quick reference of all available commands with brief descriptions. For detailed help on a specific command, use 'help <command>'.",
    usage: "list",
    category: "System"
  },
  help: {
    description: "Display help information",
    details: "Shows detailed help for commands. Use 'help' to see all commands, or 'help <command>' to get detailed information about a specific command including description, usage, and category.",
    usage: "help [command]",
    category: "System"
  },
  email: {
    description: "Open email client",
    details: "Opens your default email client with a new message addressed to pdorney@gmail.com. Perfect for reaching out directly.",
    usage: "email",
    category: "Contact"
  },
  clear: {
    description: "Clear the terminal screen",
    details: "Removes all previous output from the terminal, giving you a fresh start. Your command history is preserved.",
    usage: "clear",
    category: "System"
  },
  banner: {
    description: "Display the welcome banner",
    details: "Shows the ASCII art banner and welcome message that appears when the terminal first loads.",
    usage: "banner",
    category: "System"
  },
  sudo: {
    description: "Execute command as administrator",
    details: "Attempts to execute a command with administrator privileges. Currently restricted - you're not an admin! (But it does something fun if you try it).",
    usage: "sudo",
    category: "Special"
  },
  twitter: {
    description: "Open Twitter profile",
    details: "Opens Paul's Twitter profile (@jetrased) in a new tab.",
    usage: "twitter",
    category: "Social"
  },
  linkedin: {
    description: "Open LinkedIn profile",
    details: "Opens Paul's LinkedIn profile in a new tab.",
    usage: "linkedin",
    category: "Social"
  },
  github: {
    description: "Open GitHub profile",
    details: "Opens Paul's GitHub profile in a new tab.",
    usage: "github",
    category: "Social"
  },
  password: {
    description: "Password command (easter egg)",
    details: "This command doesn't reveal the password, but it's part of the terminal's hidden features. Try exploring other commands to find clues.",
    usage: "password",
    category: "Special"
  }
};

list = [
  "<br>",
  '<span class="command">whois</span>          Who is Paul?',
  '<span class="command">whoami</span>         Who are you?',
  '<span class="command">social</span>         Display social networks',
  '<span class="command">secret</span>         Find the password',
  '<span class="command">projects</span>       View coding projects',
  '<span class="command">history</span>        View command history',
  '<span class="command">list</span>           List the commands',
  '<span class="command">help</span>           Show detailed help',
  '<span class="command">email</span>          Do not email me',
  '<span class="command">clear</span>          Clear terminal',
  '<span class="command">banner</span>         Display the header',
  "<br>",
  '<span class="color2">Type <span class="command">help [command]</span> for detailed information about any command.</span>',
  "<br>",
];

banner = [
  '<span class="index">Welcome to Jetrased.com - Paul Dorney.</span>',
  ".------..------..------..------.     .------..------..------..------..------..------.",
  "|P.--. ||A.--. ||U.--. ||L.--. |.-.  |D.--. ||O.--. ||R.--. ||N.--. ||E.--. ||Y.--. |",
  "| :/\: || (\/) || (\/) || :/\: ((5)) | :/\: || :/\: || :(): || :(): || (\/) || (\/) |",
  "| (__) || :\/: || :\/: || (__) |'-.-.| (__) || :\/: || ()() || ()() || :\/: || :\/: |",
  "| '--'P|| '--'A|| '--'U|| '--'L| ((1)) '--'D|| '--'O|| '--'R|| '--'N|| '--'E|| '--'Y|",
  "`------'`------'`------'`------'  '-'`------'`------'`------'`------'`------'`------'",

  
  "~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~",
  '<span class="color2">Welcome to the Terminal, use the commands to learn more.</span>',
  "<span class=\"color2\">For a list of available commands, type</span> <span class=\"command\">'list'</span><span class=\"color2\"> or</span> <span class=\"command\">'help'</span><span class=\"color2\"> for detailed information.</span>",
];



                                                                                                    
