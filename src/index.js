const axios = require('axios');
const chalk = require('chalk');
const ora = require('ora');
const table = require('table');

class HttpDebug {
  constructor(options = {}) {
    this.options = {
      verbose: false,
      timeout: 30000,
      insecure: false,
      proxy: null,
      userAgent: 'HttpDebug/1.0.0',
      ...options
    };
    
    this.setupAxios();
  }

  setupAxios() {
    this.axios = axios.create({
      timeout: this.options.timeout,
      proxy: this.options.proxy,
      headers: {
        'User-Agent': this.options.userAgent,
        'Accept': '*/*'
      }
    });

    // 允许不安全的SSL连接
    if (this.options.insecure) {
      this.axios.defaults.httpsAgent = new (require('https')).Agent({
        rejectUnauthorized: false
      });
    }
  }

  async request(config) {
    const spinner = this.options.verbose ? null : ora('🔄 Sending request...').start();
    
    try {
      const response = await this.sendRequest(config);
      
      if (spinner) {
        spinner.succeed('✅ Request completed');
      }
      
      return response;
    } catch (error) {
      if (spinner) {
        spinner.fail('❌ Request failed');
      }
      throw error;
    }
  }

  async sendRequest(config, retryCount = 0) {
    try {
      const axiosConfig = {
        method: config.method,
        url: config.url,
        headers: this.parseHeaders(config.headers || {}),
        timeout: this.options.timeout,
        maxRedirects: config.followRedirect ? 5 : 0,
        validateStatus: null // 接受所有状态码
      };

      // 处理请求体
      if (config.data) {
        if (config.json) {
          axiosConfig.data = config.data;
          axiosConfig.headers['Content-Type'] = 'application/json';
        } else if (config.form) {
          axiosConfig.data = this.parseFormData(config.data);
          axiosConfig.headers['Content-Type'] = 'application/x-www-form-urlencoded';
        } else {
          axiosConfig.data = config.data;
        }
      }

      // 处理认证
      if (config.auth) {
        const [username, password] = config.auth.split(':');
        axiosConfig.auth = { username, password };
      }

      // 处理 cookies
      if (config.cookies && config.cookies.length > 0) {
        axiosConfig.headers.Cookie = config.cookies.join('; ');
      }

      const response = await this.axios(axiosConfig);
      
      // 添加请求信息到响应对象
      response.requestInfo = {
        method: config.method,
        url: config.url,
        headers: axiosConfig.headers,
        timestamp: new Date().toISOString()
      };

      return response;
    } catch (error) {
      if (config.retries && retryCount < config.retries) {
        this.log(`🔄 Retry ${retryCount + 1}/${config.retries} in ${config.retryDelay}ms...`);
        await new Promise(resolve => setTimeout(resolve, config.retryDelay));
        return this.sendRequest(config, retryCount + 1);
      }
      throw error;
    }
  }

  parseHeaders(headersArray) {
    const headers = {};
    headersArray.forEach(header => {
      const [key, ...rest] = header.split(':');
      if (key && rest.length > 0) {
        headers[key.trim()] = rest.join(':').trim();
      }
    });
    return headers;
  }

  parseFormData(data) {
    if (typeof data === 'string') {
      return data;
    }
    
    // 将对象转换为查询字符串
    const params = new URLSearchParams();
    if (typeof data === 'object') {
      Object.entries(data).forEach(([key, value]) => {
        params.append(key, value);
      });
    }
    
    return params.toString();
  }

  displayResponse(response, includeHeaders = false, outputFile = null) {
    // 清理控制台
    process.stdout.write('\x1b[2J\x1b[0f');

    // 显示请求信息
    this.log('📡 Request Information');
    this.log('─'.repeat(50));
    
    const requestTable = [
      ['Method', response.requestInfo.method],
      ['URL', response.requestInfo.url],
      ['Status', `${response.status} ${this.getStatusMessage(response.status)}`]
    ];
    
    console.log(table.table(requestTable, {
      border: {
        topBody: '─',
        topJoin: '┬',
        topLeft: '┌',
        topRight: '┐',
        bottomBody: '─',
        bottomJoin: '┴',
        bottomLeft: '└',
        bottomRight: '┘',
        bodyLeft: '│',
        bodyRight: '│',
        bodyJoin: '┼'
      }
    }));

    // 显示响应头
    if (includeHeaders) {
      this.log('\n📋 Response Headers');
      this.log('─'.repeat(50));
      
      const headerTable = Object.entries(response.headers).map(([key, value]) => [
        chalk.blue(key),
        value
      ]);
      
      console.log(table.table(headerTable, {
        border: {
          topBody: '─',
          topJoin: '┬',
          topLeft: '┌',
          topRight: '┐',
          bottomBody: '─',
          bottomJoin: '┴',
          bottomLeft: '└',
          bottomRight: '┘',
          bodyLeft: '│',
          bodyRight: '│',
          bodyJoin: '┼'
        }
      }));
    }

    // 显示响应时间
    const responseTime = response.headers['x-response-time'] || 'N/A';
    this.log(`\n⏱️ Response Time: ${responseTime}`);

    // 显示响应大小
    const contentLength = response.headers['content-length'] || 'Unknown';
    this.log(`📦 Content Length: ${contentLength} bytes`);

    // 显示响应体
    this.log('\n📄 Response Body');
    this.log('─'.repeat(50));
    
    if (response.data) {
      if (typeof response.data === 'object') {
        // 尝试美化 JSON
        try {
          const prettyJson = JSON.stringify(response.data, null, 2);
          this.log(prettyJson);
        } catch {
          this.log(JSON.stringify(response.data));
        }
      } else {
        this.log(response.data);
      }
    }

    // 保存到文件
    if (outputFile) {
      require('fs').writeFileSync(outputFile, JSON.stringify(response.data, null, 2));
      this.log(`\n💾 Response saved to: ${outputFile}`);
    }
  }

  getStatusMessage(status) {
    const statusMessages = {
      200: 'OK',
      201: 'Created',
      202: 'Accepted',
      204: 'No Content',
      301: 'Moved Permanently',
      302: 'Found',
      304: 'Not Modified',
      400: 'Bad Request',
      401: 'Unauthorized',
      403: 'Forbidden',
      404: 'Not Found',
      405: 'Method Not Allowed',
      429: 'Too Many Requests',
      500: 'Internal Server Error',
      502: 'Bad Gateway',
      503: 'Service Unavailable'
    };
    
    return statusMessages[status] || 'Unknown Status';
  }

  log(message) {
    if (this.options.verbose) {
      console.log(chalk.gray(`[DEBUG] ${message}`));
    }
    console.log(message);
  }
}

module.exports = HttpDebug;