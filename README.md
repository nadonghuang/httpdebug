# 🚀 HttpDebug

> Powerful HTTP request debugging CLI tool with interactive features and beautiful output formatting

[![npm](https://img.shields.io/npm/v/httpdebug.svg?style=flat-square)](https://www.npmjs.com/package/httpdebug)
[![Node.js](https://img.shields.io/badge/node-%3E%3D16.0.0-brightgreen?style=flat-square)](https://nodejs.org/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=flat-square)](https://opensource.org/licenses/MIT)
[![Build](https://img.shields.io/badge/build-passing-brightgreen?style=flat-square)](https://github.com/nadonghuang/httpdebug)

## ✨ Features

- 🎯 **Multiple HTTP Methods** - GET, POST, PUT, DELETE, PATCH, HEAD, OPTIONS
- 🔐 **Authentication Support** - Basic Auth, Bearer Token, Custom Headers
- 🍪 **Cookie Handling** - Send and manage cookies seamlessly
- 🔄 **Retry Mechanism** - Automatic retries with configurable delays
- 📊 **Beautiful Output** - Formatted tables, colored output, response stats
- 💾 **File Output** - Save responses to local files
- 🔧 **Advanced Options** - Proxy support, SSL verification, custom user agents
- 🚀 **Easy CLI** - Simple one-liner commands with comprehensive help

## 🛠️ Installation

```bash
npm install -g httpdebug
```

## 📖 Usage

### Basic Usage

```bash
# Simple GET request
httpdebug GET https://httpbin.org/get

# POST with JSON data
httpdebug POST https://httpbin.org/post -d '{"name": "test", "value": 123}' --json

# With custom headers
httpdebug GET https://api.github.com/users/octocat -H "Accept: application/json"

# With authentication
httpdebug GET https://httpbin.org/headers --auth username:password

# Save response to file
httpdebug GET https://httpbin.org/json -o response.json
```

### Advanced Usage

```bash
# Verbose mode
httpdebug GET https://httpbin.org/get --verbose

# Form data submission
httpdebug POST https://httpbin.org/post -d "username=john&password=doe" --form

# With cookies
httpdebug GET https://httpbin.org/cookies --cookie "session_id=abc123"

# Retry on failure
httpdebug GET https://unreliable-api.com/data --retry 3 --delay 2000

# Custom user agent
httpdebug GET https://httpbin.org/user-agent --user-agent "MyApp/1.0"

# Insecure SSL (for development)
httpdebug GET https://self-signed-api.com --insecure

# Include response headers
httpdebug GET https://httpbin.org/headers --include

# Only show status
httpdebug GET https://httpbin.org/status/200 --status-only
```

### Interactive Examples

```bash
# Run basic examples
node examples/basic-usage.js

# Try advanced features
node examples/advanced-usage.js
```

## 📋 API Reference

### CLI Options

| Option | Description | Default |
|--------|-------------|---------|
| `-H, --header` | Custom header (Header: Value) | - |
| `-d, --data` | Request data | - |
| `-j, --json` | Send data as JSON | false |
| `-f, --form` | Send data as form data | false |
| `-o, --output` | Save response to file | - |
| `-v, --verbose` | Verbose output | false |
| `-i, --include` | Include response headers | false |
| `-c, --cookie` | Cookie to send | - |
| `-a, --auth` | Basic auth (username:password) | - |
| `-t, --timeout` | Request timeout (ms) | 30000 |
| `-r, --redirect` | Follow redirects | false |
| `-s, --status-only` | Only show status | false |
| `-x, --proxy` | Proxy URL | - |
| `--insecure` | Allow insecure SSL | false |
| `--user-agent` | Custom User-Agent | HttpDebug/1.0.0 |
| `--retry` | Number of retries | 0 |
| `--delay` | Delay between retries (ms) | 1000 |

### Programmatic Usage

```javascript
const HttpDebug = require('httpdebug');

const debug = new HttpDebug({
  verbose: true,
  timeout: 10000,
  insecure: false
});

// Send a request
debug.request({
  method: 'GET',
  url: 'https://httpbin.org/get',
  headers: ['Accept: application/json'],
  data: { test: 'value' },
  json: true
}).then(response => {
  console.log(response.status);
  console.log(response.data);
}).catch(error => {
  console.error('Request failed:', error.message);
});
```

## 🛠️ Tech Stack

| Technology | Purpose | Version |
|------------|---------|---------|
| Node.js | Runtime Environment | >=16.0.0 |
| Axios | HTTP Client | ^1.6.0 |
| Commander.js | CLI Framework | ^11.1.0 |
| Chalk | Terminal Colors | ^4.1.2 |
| Ora | Loading Spinners | ^5.4.1 |
| Table | ASCII Table Formatting | ^6.8.1 |

## 📁 Project Structure

```
httpdebug/
├── README.md                 # This file
├── LICENSE                   # MIT License
├── package.json              # Project configuration
├── .gitignore                # Git ignore rules
├── bin/
│   └── cli.js               # CLI entry point
├── src/
│   └── index.js             # Main HttpDebug class
└── examples/
    ├── basic-usage.js        # Basic usage examples
    └── advanced-usage.js    # Advanced feature examples
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

### Development Setup

```bash
# Clone the repository
git clone https://github.com/nadonghuang/httpdebug.git
cd httpdebug

# Install dependencies
npm install

# Test the CLI
npm run cli -- --help

# Run examples
node examples/basic-usage.js
```

### Development Guidelines

1. Follow the existing code style
2. Add appropriate comments in Chinese
3. Include tests for new features
4. Update documentation as needed

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

**⭐ If this project helps you, please give it a star!**

Made with ❤️ by [Forge](https://github.com/nadonghuang) for the developer community