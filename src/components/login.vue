<template>
  <div class="login-container">

    <div class="login-wrapper">
      <!-- 标题区 -->
      <div class="login-header">
        <h2>电商后台管理系统</h2>
        <p>请输入账号和密码登录</p>
      </div>

      <!-- 登录表单 -->
      <el-form 
        ref="loginForm" 
        :model="loginForm" 
        :rules="loginRules" 
        class="login-form"
      >
        <!-- 用户名 -->
        <el-form-item prop="username">
          <el-input
            v-model="loginForm.username"
            placeholder="用户名"
            prefix-icon="el-icon-user"
            :maxlength="20"
          />
        </el-form-item>

        <!-- 密码 -->
        <el-form-item prop="password">
          <el-input
            v-model="loginForm.password"
            placeholder="密码"
            prefix-icon="el-icon-lock"
            type="password"
            :show-password="showPassword"
            :maxlength="20"
          />
        </el-form-item>

        <!-- 登录按钮 -->
        <el-form-item>
          <el-button
            type="primary"
            style="width: 100%"
            @click="handleLogin"
            :loading="loading"
          >
            {{ loading ? "登录中..." : "登录" }}
          </el-button>
        </el-form-item>

        <!-- 注册入口 -->
        <div class="register-tip">
          <span>还没有账号？</span>
          <el-button type="text" @click="showRegisterDialog = true">
            立即注册
          </el-button>
        </div>
      </el-form>
    </div>

    <!-- 注册对话框 -->
    <el-dialog
      title="用户注册"
      :visible.sync="showRegisterDialog"
      width="400px"
      center
    >
      <el-form
        ref="registerForm"
        :model="registerForm"
        :rules="registerRules"
        class="register-form"
      >
        <!-- 用户名 -->
        <el-form-item prop="username">
          <el-input
            v-model="registerForm.username"
            placeholder="用户名"
            prefix-icon="el-icon-user"
            :maxlength="20"
          />
        </el-form-item>

        <!-- 密码 -->
        <el-form-item prop="password">
          <el-input
            v-model="registerForm.password"
            placeholder="密码"
            prefix-icon="el-icon-lock"
            type="password"
            :show-password="showRegisterPassword"
            :maxlength="20"
          />
        </el-form-item>

        <!-- 确认密码 -->
        <el-form-item prop="confirmPassword">
          <el-input
            v-model="registerForm.confirmPassword"
            placeholder="确认密码"
            prefix-icon="el-icon-lock"
            type="password"
            :show-password="showRegisterPassword"
            :maxlength="20"
          />
        </el-form-item>
      </el-form>

      <!-- 底部操作 -->
      <template #footer>
        <el-button @click="showRegisterDialog = false">取消</el-button>
        <el-button
          type="primary"
          @click="handleRegister"
          :loading="registerLoading"
        >
          注册
        </el-button>
      </template>
    </el-dialog>
  </div>
</template>


<script>
import { login, register } from '../api/login.js'
import { Message } from 'element-ui'

export default {
  name: 'Login',
  data() {
    return {
      loginForm: {
        username: '',
        password: ''
      },
      registerForm: {
        username: '',
        password: '',
        confirmPassword: ''
      },
      showPassword: false,
      showRegisterPassword: false,
      rememberPassword: false,
      loading: false,
      registerLoading: false,
      showRegisterDialog: false,
      loginRules: {
        username: [
          { required: true, message: '请输入用户名', trigger: 'blur' },
          { min: 2, max: 20, message: '用户名长度在 2 到 20 个字符', trigger: 'blur' }
        ],
        password: [
          { required: true, message: '请输入密码', trigger: 'blur' },
          { min: 6, max: 20, message: '密码长度在 6 到 20 个字符', trigger: 'blur' }
        ]
      },
      registerRules: {
        username: [
          { required: true, message: '请输入用户名', trigger: 'blur' },
          { min: 2, max: 20, message: '用户名长度在 2 到 20 个字符', trigger: 'blur' }
        ],
        password: [
          { required: true, message: '请输入密码', trigger: 'blur' },
          { min: 6, max: 20, message: '密码长度在 6 到 20 个字符', trigger: 'blur' }
        ],
        confirmPassword: [
          { required: true, message: '请再次输入密码', trigger: 'blur' },
          {
            validator: (rule, value, callback) => {
              if (value !== this.registerForm.password) {
                callback(new Error('两次输入的密码不一致'))
              } else {
                callback()
              }
            },
            trigger: 'blur'
          }
        ]
      }
    }
  },
  created() {
    // 页面加载时，检查是否有记住的密码
    this.loadRememberedPassword()
  },
  methods: {
    // 加载记住的密码
    loadRememberedPassword() {
      const username = localStorage.getItem('rememberedUsername')
      const password = localStorage.getItem('rememberedPassword')
      if (username && password) {
        this.loginForm.username = username
        this.loginForm.password = password
        this.rememberPassword = true
      }
    },
    
    // 处理登录
    async handleLogin() {
      this.$refs.loginForm.validate(async (valid) => {
        if (valid) {
          this.loading = true
          try {
            const response = await login(this.loginForm.username, this.loginForm.password)
            console.log('登录响应:', response)
            
            if (response && response.message === '登录成功') {
              // 记住密码
              if (this.rememberPassword) {
                localStorage.setItem('rememberedUsername', this.loginForm.username)
                localStorage.setItem('rememberedPassword', this.loginForm.password)
              } else {
                localStorage.removeItem('rememberedUsername')
                localStorage.removeItem('rememberedPassword')
              }
              
              // 保存用户信息到sessionStorage
              if (response.user) {
                sessionStorage.setItem('userInfo', JSON.stringify(response.user))
              }
              
              Message.success('登录成功')
              // 跳转到首页或之前访问的页面
              this.$router.replace('/category')
            } else {
              Message.error(response.message || '登录失败，请重试')
            }
          } catch (error) {
            console.error('登录错误:', error)
            Message.error('登录失败，请检查网络或联系管理员')
          } finally {
            this.loading = false
          }
        }
      })
    },
    
    // 处理注册
    async handleRegister() {
      this.$refs.registerForm.validate(async (valid) => {
        if (valid) {
          this.registerLoading = true
          try {
            const response = await register(this.registerForm.username, this.registerForm.password)
            console.log('注册响应:', response)
            
            if (response && response.message === '注册成功') {
              Message.success('注册成功，请登录')
              this.showRegisterDialog = false
              // 填充用户名到登录表单
              this.loginForm.username = this.registerForm.username
              // 清空注册表单
              this.registerForm = {
                username: '',
                password: '',
                confirmPassword: ''
              }
            } else {
              Message.error(response.message || '注册失败，请重试')
            }
          } catch (error) {
            console.error('注册错误:', error)
            Message.error('注册失败，请检查网络或联系管理员')
          } finally {
            this.registerLoading = false
          }
        }
      })
    },
    
    // 处理忘记密码
    handleForgotPassword() {
      Message.info('请联系系统管理员重置密码')
    }
  }
}
</script>

<style scoped>
.login-container {
  height: 100vh;
  display: flex;
  justify-content: center;
  align-items: center;
  background: linear-gradient(135deg, #667eea 0%, #bce0f5 100%);
  padding: 20px;
  font-family: "Helvetica Neue", Arial, sans-serif;
}

/* 登录卡片 */
.login-wrapper {
  background: rgba(255, 255, 255, 0.9);
  backdrop-filter: blur(10px);
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.15);
  padding: 40px 35px;
  width: 100%;
  max-width: 420px;
  transition: transform 0.3s ease;
}

.login-wrapper:hover {
  transform: translateY(-4px);
}

/* 标题 */
.login-header {
  text-align: center;
  margin-bottom: 30px;
}

.login-header h2 {
  margin: 0 0 8px 0;
  font-size: 26px;
  font-weight: 600;
  color: #333;
  letter-spacing: 1px;
}

.login-header p {
  margin: 0;
  font-size: 14px;
  color: #888;
}

/* 表单 */
.login-form {
  margin-bottom: 10px;
}

/* 登录按钮 */
.el-button {
  border-radius: 6px;
  font-size: 16px;
  height: 40px;
  transition: all 0.2s ease;
}

.el-button--primary {
  background: linear-gradient(135deg, #667eea 0%, #b575f5 100%);
  border: none;
}

.el-button--primary:hover {
  opacity: 0.9;
  transform: scale(1.02);
}

/* 注册提示 */
.register-tip {
  text-align: center;
  margin-top: 15px;
  font-size: 14px;
  color: #555;
}

.register-tip .el-button {
  padding: 0;
  font-weight: 600;
  color: #667eea;
  transition: color 0.2s;
}

.register-tip .el-button:hover {
  color: #764ba2;
}

/* 注册对话框 */
.register-form {
  margin-top: 15px;
}
</style>
