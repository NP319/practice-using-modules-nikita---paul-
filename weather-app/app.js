const yargs = require('yargs/yargs');
const { hideBin } = require('yargs/helpers');
const chalk = require('chalk');

// Parse command-line arguments
const argv = yargs(hideBin(process.argv)).option('city', {
  alias: 'c',
  type: 'string',
  description: 'City name to get weather for',
  demandOption: true
}).argv;

// Simulated weather data
const weatherData = {
  "New York": { temp: 25, condition: "Sunny" },
  "London": { temp: 18, condition: "Cloudy" },
  "Tokyo": { temp: 30, condition: "Hot" }
};

// Fetch weather for the city
const city = argv.city;
const data = weatherData[city];

if (data) {
  console.log(chalk.blue.bold(`Weather for ${city}:`));
  console.log(chalk.yellow(`Temperature: ${data.temp}°C`));
  console.log(chalk.green(`Condition: ${data.condition}`));
} else {
  console.log(chalk.red(`Weather data for "${city}" is not available.`));
}

/*
Assignment Notes: Dependency Management

1. Purpose of package.json:
   - The package.json file tracks all the dependencies your project requires to run.
   - It ensures that anyone who clones the project can install the exact same modules.
   - It also stores project metadata like name, version, scripts, and more.

2. Why node_modules should not be included in version control:
   - The node_modules folder contains all installed packages and their dependencies.
   - It can be very large and including it in GitHub is unnecessary.
   - Packages can always be reinstalled with npm install from package.json.
   - Including it can cause merge conflicts when collaborating with others.

3. How npm install reinstalls dependencies and its importance in collaborative projects:
   - Running `npm install` reads the dependencies listed in package.json and installs them into node_modules.
   - This ensures that every developer working on the project has the same packages and versions.
   - It allows projects to be easily shared and run consistently across different machines.
*/

