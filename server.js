/**
 * TypeDance Token Management Backend
 * 令牌管理后端服务
 *
 * 技术栈：Node.js + Express
 * 功能：管理员认证、令牌CRUD、令牌验证、时间限制控制
 */

import express from 'express'
import cors from 'cors'
import rateLimit from 'express-rate-limit'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

// 路由导入
import authRoutes from './routes/auth.js'
import tokenRoutes from './routes/tokens.js'

// 获取当前文件目录（ES Module 兼容）
const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// 数据文件路径
const DATA_FILE = path.join(__dirname, 'data', 'tokens.json')

// 内存令牌缓存：Map<tokenString, tokenData>
export const tokenCache = new Map()

/**
 * 读取数据文件
 * @returns {Object} 包含 tokens 和 admin 的数据对象
 */
export function readData() {
  try {
    if (!fs.existsSync(DATA_FILE)) {
      const defaultData = {
        tokens: [],
        admin: {
          username: 'typedance_admin',
          passwordHash: '$2a$10$oUiJh8W8K7AZ1iCm7KfdjujL5oEIhD.O2o1lHc33TmjqYtc8gtBxS'
        }
      }
      fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true })
      fs.writeFileSync(DATA_FILE, JSON.stringify(defaultData, null, 2), 'utf-8')
      return defaultData
    }
    const content = fs.readFileSync(DATA_FILE, 'utf-8')
    return JSON.parse(content)
  } catch (error) {
    console.error('[读取数据错误]', error)
    return { tokens: [], admin: {} }
  }
}

/**
 * 写入数据文件
 * @param {Object} data 要写入的数据
 */
export function writeData(data) {
  try {
    fs.mkdirSync(path.dirname(DATA_FILE), { recursive: true })
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf-8')
  } catch (error) {
    console.error('[写入数据错误]', error)
  }
}

/**
 * 初始化令牌缓存
 * 启动时将所有令牌加载到内存中
 */
function initTokenCache() {
  const data = readData()
  const tokens = data.tokens || []
  tokenCache.clear()
  tokens.forEach(token => {
    tokenCache.set(token.token, {
      ...token,
      _cachedAt: Date.now()
    })
  })
  console.log(`[缓存] 已加载 ${tokenCache.size} 个令牌到内存缓存`)
}

/**
 * 使令牌缓存失效（供外部调用）
 * @param {string} tokenString 要失效的令牌字符串
 */
export function invalidateTokenCache(tokenString) {
  if (tokenString) {
    tokenCache.delete(tokenString)
  }
}

// ==================== Express 应用配置 ====================

const app = express()
const PORT = process.env.PORT || 3000

// CORS 配置（合并部署：允许所有来源，兼容各种部署环境）
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization'],
  credentials: false
}))

// JSON 请求体解析
app.use(express.json())

// 静态文件服务（管理后台页面）
app.use(express.static(path.join(__dirname, 'public')))

// 请求日志中间件
app.use((req, res, next) => {
  const timestamp = new Date().toISOString()
  console.log(`[${timestamp}] ${req.method} ${req.path}`)
  next()
})

// 速率限制配置
// 通用限制：每IP 15分钟最多100个请求
const generalLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 100,
  message: {
    success: false,
    message: '请求过于频繁，请稍后再试'
  },
  standardHeaders: true,
  legacyHeaders: false
})

// 验证端点限制：每IP 1分钟最多10次验证请求
const validateLimiter = rateLimit({
  windowMs: 60 * 1000,
  max: 10,
  message: {
    success: false,
    valid: false,
    message: '验证请求过于频繁，请稍后再试'
  },
  standardHeaders: true,
  legacyHeaders: false
})

// 登录端点限制：每IP 15分钟最多5次登录尝试
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  message: {
    success: false,
    message: '登录尝试次数过多，请15分钟后再试'
  },
  standardHeaders: true,
  legacyHeaders: false
})

// 应用通用速率限制
app.use(generalLimiter)

// ==================== 路由配置 ====================

// 健康检查
app.get('/health', (req, res) => {
  res.json({
    success: true,
    message: 'TypeDance Token Management Backend 运行正常',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  })
})

// 认证路由（登录端点单独限制）
app.use('/api/auth/login', loginLimiter)
app.use('/api/auth', authRoutes)

// 令牌路由（验证端点单独限制）
app.use('/api/tokens/validate', validateLimiter)
app.use('/api/tokens', tokenRoutes)

// ==================== 错误处理 ====================

// SPA 回退：所有非 API 请求返回 index.html（支持 Vue Router history 模式）
app.get('*', (req, res) => {
  if (req.path.startsWith('/api/')) {
    return res.status(404).json({
      success: false,
      message: '请求的接口不存在'
    })
  }
  res.sendFile(path.join(__dirname, 'public', 'index.html'))
})

// 全局错误处理
app.use((err, req, res, next) => {
  console.error('[服务器错误]', err)
  res.status(500).json({
    success: false,
    message: '服务器内部错误'
  })
})

// ==================== 启动服务 ====================

app.listen(PORT, () => {
  console.log('='.repeat(56))
  console.log('TypeDance 打字训练平台 - 合并部署模式 - JTZJ')
  console.log('Designed by YeRanHvril(HAUITEUT)')
  console.log('='.repeat(56))
  console.log(`服务地址: http://localhost:${PORT}`)
  console.log(`前端页面: http://localhost:${PORT}/`)
  console.log(`管理后台: http://localhost:${PORT}/admin.html`)
  console.log(`API 接口: http://localhost:${PORT}/api/`)
  console.log(`数据文件: ${DATA_FILE}`)
  console.log(`默认管理员: typedance_admin`)
  console.log('密码由官方分发，请妥善保存')
  console.log('='.repeat(56))

  // 初始化令牌缓存
  initTokenCache()
})

export default app
