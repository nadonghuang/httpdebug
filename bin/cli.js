#!/usr/bin/env node

const { program } = require('commander');
const chalk = require('chalk');
const HttpDebug = require('../src/index');

program
  .version('1.0.0')
  .description('🚀 Powerful HTTP request debugging CLI tool')
  .argument('[method]', 'HTTP method (GET, POST, PUT, DELETE, etc.)')
  .argument('<url>', 'URL to request')
  .option('-H, --header <header>', 'Custom header (format: "Header: Value")', (value, previous) => {
    return [...previous, value];
  }, [])
  .option('-d, --data <data>', 'Request data (for POST/PUT)')
  .option('-j, --json', 'Send data as JSON')
  .option('-f, --form', 'Send data as form data')
  .option('-o, --output <file>', 'Save response to file')
  .option('-v, --verbose', 'Verbose output')
  .option('-i, --include', 'Include response headers in output')
  .option('-c, --cookie <cookie>', 'Cookie to send (format: "name=value")')
  .option('-a, --auth <auth>', 'Basic auth (format: "username:password")')
  .option('-t, --timeout <ms>', 'Request timeout in milliseconds', parseInt, 30000)
  .option('-r, --redirect', 'Follow redirects')
  .option('-s, --status-only', 'Only show response status')
  .option('-x, --proxy <proxy>', 'Proxy URL')
  .option('--insecure', 'Allow insecure SSL connections')
  .option('--user-agent <agent>', 'Custom User-Agent')
  .option('--retry <times>', 'Number of retries', parseInt, 0)
  .option('--delay <ms>', 'Delay between retries in milliseconds', parseInt, 1000);

program.parse();

const options = program.opts();
const [method = 'GET', url] = program.args;

if (!url) {
  console.error(chalk.red('❌ Error: URL is required'));
  process.exit(1);
}

const debug = new HttpDebug({
  verbose: options.verbose,
  timeout: options.timeout,
  insecure: options.insecure,
  proxy: options.proxy,
  userAgent: options.userAgent
});

debug.request({
  method: method.toUpperCase(),
  url,
  headers: options.header || {},
  data: options.data,
  json: options.json,
  form: options.form,
  cookies: options.cookie ? [options.cookie] : [],
  auth: options.auth,
  followRedirect: options.redirect,
  retries: options.retry,
  retryDelay: options.delay
})
.then(response => {
  if (options.statusOnly) {
    console.log(chalk.green(`✅ ${response.status}`));
  } else {
    debug.displayResponse(response, options.include, options.output);
  }
})
.catch(error => {
  console.error(chalk.red(`❌ Error: ${error.message}`));
  if (options.verbose) {
    console.error(chalk.gray(error.stack));
  }
  process.exit(1);
});