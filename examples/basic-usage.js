// 示例：发送 GET 请求
const HttpDebug = require('./src/index');

const debug = new HttpDebug();

// 示例1: 简单 GET 请求
debug.request({
  method: 'GET',
  url: 'https://httpbin.org/get',
  headers: [
    'Accept: application/json'
  ]
}).then(response => {
  console.log('✅ GET 请求成功');
  console.log('Status:', response.status);
  console.log('Headers:', response.headers);
  console.log('URL 参数:', response.data.args);
});

// 示例2: POST JSON 请求
debug.request({
  method: 'POST',
  url: 'https://httpbin.org/post',
  headers: [
    'Content-Type: application/json',
    'Accept: application/json'
  ],
  data: {
    name: 'HttpDebug',
    version: '1.0.0',
    features: ['verbose', 'retries', 'cookies']
  },
  json: true
}).then(response => {
  console.log('\n✅ POST JSON 请求成功');
  console.log('发送的数据:', response.data.json);
});

// 示例3: 表单数据
debug.request({
  method: 'POST',
  url: 'https://httpbin.org/post',
  headers: [
    'Content-Type: application/x-www-form-urlencoded'
  ],
  data: 'username=testuser&password=testpass&remember=true',
  form: true
}).then(response => {
  console.log('\n✅ 表单提交成功');
  console.log('表单数据:', response.data.form);
});