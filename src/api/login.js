import service from '../network/request.js'

/**
 * 用户登录API
 * @param {string} username - 用户名
 * @param {string} password - 密码
 * @returns {Promise} - 返回登录结果的Promise对象
 */
export function login(username, password) {
  return service({
    url: '/api/auth/login',
    method: 'POST',
    params: {
      username: username,
      password: password
    }
  })
}

/**
 * 用户注册API
 * @param {string} username - 用户名
 * @param {string} password - 密码
 * @returns {Promise} - 返回注册结果的Promise对象
 */
export function register(username, password) {
  return service({
    url: '/api/auth/register',
    method: 'POST',
    params: {
      username: username,
      password: password
    }
  })
}

/**
 * 用户注销API
 * @returns {Promise} - 返回注销结果的Promise对象
 */
export function logout() {
  return service({
    url: '/api/auth/logout',
    method: 'POST'
  })
}

/**
 * 检查登录状态API
 * @returns {Promise} - 返回登录状态的Promise对象
 */
export function checkLoginStatus() {
  return service({
    url: '/api/auth/checkLogin',
    method: 'GET'
  })
}