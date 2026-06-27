/**
 * TypeDance Token Management - Admin Authentication Middleware
 * 管理员认证中间件
 */

import jwt from 'jsonwebtoken'

// JWT 密钥 - 生产环境应使用环境变量
const JWT_SECRET = process.env.JWT_SECRET || 'typedance-secret-key-2024'

/**
 * 验证管理员 JWT Token
 * 从请求头中提取 Bearer token 并验证
 */
export const authenticateAdmin = (req, res, next) => {
  const authHeader = req.headers.authorization

  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      success: false,
      message: '未提供认证令牌'
    })
  }

  const token = authHeader.substring(7)

  try {
    const decoded = jwt.verify(token, JWT_SECRET)

    // 验证是否为管理员令牌
    if (decoded.role !== 'admin') {
      return res.status(403).json({
        success: false,
        message: '权限不足，需要管理员权限'
      })
    }

    // 将管理员信息附加到请求对象
    req.admin = decoded
    next()
  } catch (error) {
    if (error.name === 'TokenExpiredError') {
      return res.status(401).json({
        success: false,
        message: '登录已过期，请重新登录'
      })
    }

    return res.status(401).json({
      success: false,
      message: '无效的认证令牌'
    })
  }
}

/**
 * 可选认证中间件
 * 用于某些需要识别用户但非强制的接口
 */
export const optionalAuth = (req, res, next) => {
  const authHeader = req.headers.authorization

  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.substring(7)
    try {
      const decoded = jwt.verify(token, JWT_SECRET)
      req.admin = decoded
    } catch {
      // 忽略验证错误，继续作为未认证请求处理
    }
  }

  next()
}

export { JWT_SECRET }
