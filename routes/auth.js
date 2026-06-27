/**
 * TypeDance Token Management - Authentication Routes
 * 管理员登录/登出路由
 */

import express from 'express'
import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import { readData, writeData } from '../server.js'
import { JWT_SECRET } from '../middleware/auth.js'

const router = express.Router()

// JWT 有效期：24小时
const JWT_EXPIRES_IN = '24h'

/**
 * POST /api/auth/login
 * 管理员登录
 * Body: { username, password }
 */
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body

    // 参数验证
    if (!username || !password) {
      return res.status(400).json({
        success: false,
        message: '请提供用户名和密码'
      })
    }

    // 读取管理员数据
    const data = readData()
    const admin = data.admin

    // 验证用户名
    if (username !== admin.username) {
      return res.status(401).json({
        success: false,
        message: '用户名或密码错误'
      })
    }

    // 验证密码
    const isPasswordValid = await bcrypt.compare(password, admin.passwordHash)
    if (!isPasswordValid) {
      return res.status(401).json({
        success: false,
        message: '用户名或密码错误'
      })
    }

    // 生成 JWT Token
    const token = jwt.sign(
      {
        username: admin.username,
        role: 'admin',
        iat: Math.floor(Date.now() / 1000)
      },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    )

    // 记录登录时间（可选）
    const loginTime = new Date().toISOString()

    res.json({
      success: true,
      message: '登录成功',
      data: {
        token,
        username: admin.username,
        role: 'admin',
        loginTime,
        expiresIn: JWT_EXPIRES_IN
      }
    })
  } catch (error) {
    console.error('[登录错误]', error)
    res.status(500).json({
      success: false,
      message: '服务器内部错误'
    })
  }
})

/**
 * POST /api/auth/logout
 * 管理员登出（客户端清除token即可，服务端记录登出日志）
 */
router.post('/logout', (req, res) => {
  // 实际登出由客户端清除 localStorage 中的 token 完成
  // 服务端可以在此进行日志记录等操作
  res.json({
    success: true,
    message: '登出成功'
  })
})

/**
 * GET /api/auth/me
 * 获取当前登录管理员信息
 */
router.get('/me', (req, res) => {
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: '未登录'
    })
  }

  const token = authHeader.substring(7)

  try {
    const decoded = jwt.verify(token, JWT_SECRET)
    res.json({
      success: true,
      data: {
        username: decoded.username,
        role: decoded.role
      }
    })
  } catch (error) {
    res.status(401).json({
      success: false,
      message: '登录已过期'
    })
  }
})

export default router
