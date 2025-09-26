import axios from 'axios'
import { Message } from 'element-ui'
import router from '../router'

//1.创建 axios 实例，并作基础配置。
const service = axios.create({
  baseURL: 'http://127.0.0.1:8090/mall-sys',
  timeout: 0
});

//2.添加请求拦截器
service.interceptors.request.use(
  req => {
    let token = window.sessionStorage.getItem('token');
    if (token) {
      req.headers['token'] = token;
    }
    // 添加调试日志
    // console.log('请求拦截器 - URL:', req.url);
    // console.log('请求拦截器 - baseURL:', req.baseURL);
    // console.log('请求拦截器 - 完整URL:', req.baseURL + req.url);
    // console.log('请求拦截器 - 参数:', req.data);
    return req; //切记一定要返回。
  },
  error => {
    console.error('请求拦截器错误:', error);
    return Promise.reject(error);
  }
);

//3.添加响应拦截器
service.interceptors.response.use(
  resp => {
    // console.log('响应拦截器 - 原始响应:', resp);
    // console.log('响应拦截器 - 响应数据:', resp.data);
    //1.后续测试时，讲解 data 是什么。
    return resp.data;
  },
  error => {
    console.error('响应拦截器错误:', error);
    console.error('错误详情:', JSON.stringify(error));
    let resp = error.response;
    //1.服务没有反馈过来(连接不上)
    if (!resp) {
      console.error('服务器无响应:', error.message);
      console.error('完整错误信息:', JSON.stringify(error));
      Message.error({ message: '服务器无响应。' });
      return Promise.reject(error);
    }
    //2.服务器有响应(但有错误返回)
    let status = resp.status;
    let url = resp.config ? resp.config.url : '未知URL';
    console.error('请求失败 - URL:', url);
    console.error('请求失败 - 完整URL:', resp.config.baseURL + url);
    console.error('请求失败 - 状态码:', status);
    console.error('请求失败 - 响应数据:', resp.data);
    console.error('请求失败 - 响应头:', resp.headers);
    
    // 只显示特定状态码的提示信息
    if (status === 404) {
      Message.error({ message: '找不到相关资源。' });
    } else if (status === 403) {
      Message.error({ message: '你没有访问此资源的权限。' });
    } else if (status === 401) {
      Message.error({ message: '你没有登录系统或登录已过期，请重新登录。' });
      // 清除登录状态
      sessionStorage.removeItem('token');
      sessionStorage.removeItem('userInfo');
      // 跳转到登录页面
      setTimeout(() => {
        router.push('/login');
      }, 1000);
    }
    // 对于其他状态码（如500）不显示通用提示，让具体业务组件处理
    return Promise.reject(error);
  }
);

//4.导出 service 对象
export default service;