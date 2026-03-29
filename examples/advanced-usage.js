const HttpDebug = require('../src/index');

// 高级功能演示
const debug = new HttpDebug({
  verbose: true
});

// 示例1: 带认证和 cookies
console.log('🔐 带认证和 cookies 的请求...');
debug.request({
  method: 'GET',
  url: 'https://httpbin.org/headers',
  auth: 'username:password',
  cookies: [
    'session_id=abc123',
    'user_pref=dark_mode'
  ],
  headers: [
    'Authorization: Bearer token123',
    'X-Custom-Header: MyValue'
  ]
}).then(response => {
  console.log('\n📋 发送的请求头:');
  console.log(JSON.stringify(response.data.headers, null, 2));
});

// 示例2: 重试机制
console.log('\n🔄 带重试机制的请求...');
debug.request({
  method: 'GET',
  url: 'https://httpbin.org/status/500',
  retries: 3,
  retryDelay: 1000
}).catch(error => {
  console.log('❌ 重试后仍然失败:', error.message);
});

// 示例3: 下载文件并保存
console.log('\n💾 下载文件...');
debug.request({
  method: 'GET',
  url: 'https://httpbin.org/json',
  output: 'response.json'
}).then(response => {
  console.log('✅ 文件保存完成');
});

// 示例4: 不同 HTTP 方法
const methods = ['GET', 'POST', 'PUT', 'DELETE'];
const urls = ['get', 'post', 'put', 'delete'];

methods.forEach((method, index) => {
  console.log(`\n🌐 ${method} 请求测试...`);
  debug.request({
    method: method,
    url: `https://httpbin.org/${urls[index]}`,
    headers: ['Content-Type: application/json'],
    data: method === 'POST' || method === 'PUT' ? 
      JSON.stringify({ test: 'data', method: method }) : undefined,
    json: method === 'POST' || method === 'PUT'
  }).then(response => {
    console.log(`✅ ${method} 请求成功，状态: ${response.status}`);
  });
});