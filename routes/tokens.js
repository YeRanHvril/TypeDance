/**
 * TypeDance Token Management - Token CRUD API Routes
 * 令牌管理路由
 */

import express from 'express'
import { v4 as uuidv4 } from 'uuid'
import { readData, writeData, tokenCache, invalidateTokenCache } from '../server.js'
import { authenticateAdmin } from '../middleware/auth.js'

const router = express.Router()

/**
 * 生成随机令牌字符串
 * 格式：TD-XXXX-XXXX-XXXX（大写字母+数字）
 */
function generateTokenString() {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  const segments = []
  for (let s = 0; s < 3; s++) {
    let segment = ''
    for (let i = 0; i < 4; i++) {
      segment += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    segments.push(segment)
  }
  return 'TD-' + segments.join('-')
}

/**
 * 检查时间限制
 * @param {Object} timeRestrictions 时间限制配置
 * @returns {Object} { allowed: boolean, reason?: string }
 */
function checkTimeRestrictions(timeRestrictions) {
  if (!timeRestrictions || !timeRestrictions.enabled) {
    return { allowed: true }
  }

  const now = new Date()
  const currentDay = now.getDay() || 7 // 周日转为7
  const currentHour = now.getHours()
  const currentMinute = now.getMinutes()
  const currentTime = currentHour * 60 + currentMinute

  // 检查星期
  if (timeRestrictions.days && timeRestrictions.days.length > 0) {
    if (!timeRestrictions.days.includes(currentDay)) {
      const dayNames = ['', '周一', '周二', '周三', '周四', '周五', '周六', '周日']
      const allowedDays = timeRestrictions.days.map(d => dayNames[d]).join('、')
      return {
        allowed: false,
        reason: `此令牌仅限 ${allowedDays} 使用`
      }
    }
  }

  // 检查时间段
  if (timeRestrictions.startTime && timeRestrictions.endTime) {
    const [startHour, startMinute] = timeRestrictions.startTime.split(':').map(Number)
    const [endHour, endMinute] = timeRestrictions.endTime.split(':').map(Number)
    const startTime = startHour * 60 + startMinute
    const endTime = endHour * 60 + endMinute

    if (currentTime < startTime || currentTime > endTime) {
      return {
        allowed: false,
        reason: `此令牌仅限 ${timeRestrictions.startTime} - ${timeRestrictions.endTime} 使用`
      }
    }
  }

  return { allowed: true }
}

/**
 * GET /api/tokens
 * 获取所有令牌列表（管理员）
 */
router.get('/', authenticateAdmin, (req, res) => {
  try {
    const data = readData()
    const tokens = data.tokens || []

    // 按创建时间倒序排列
    const sortedTokens = tokens.sort((a, b) =>
      new Date(b.createdAt) - new Date(a.createdAt)
    )

    // 添加 expired 字段和 remainingSeconds 剩余秒数
    const now = new Date()
    const tokensWithStatus = sortedTokens.map(t => {
      let remainingSeconds = null
      if (t.expiresAt) {
        const expiry = new Date(t.expiresAt)
        const diff = expiry.getTime() - now.getTime()
        if (diff > 0) {
          remainingSeconds = Math.floor(diff / 1000)
        }
      }
      return {
        ...t,
        expired: t.expiresAt && new Date(t.expiresAt) < now,
        remainingSeconds
      }
    })

    res.json({
      success: true,
      data: tokensWithStatus,
      total: tokensWithStatus.length
    })
  } catch (error) {
    console.error('[获取令牌列表错误]', error)
    res.status(500).json({
      success: false,
      message: '服务器内部错误'
    })
  }
})

/**
 * POST /api/tokens
 * 创建新令牌（管理员）
 * Body: { name, expiresAt?, timeRestrictions? }
 */
router.post('/', authenticateAdmin, (req, res) => {
  try {
    const { name, expiresAt, timeRestrictions } = req.body

    if (!name || name.trim().length === 0) {
      return res.status(400).json({
        success: false,
        message: '请提供令牌名称'
      })
    }

    const data = readData()
    const tokens = data.tokens || []

    // 检查令牌名称是否已存在
    if (tokens.some(t => t.name === name.trim())) {
      return res.status(400).json({
        success: false,
        message: '令牌名称已存在，请使用其他名称'
      })
    }

    // 生成唯一令牌
    let tokenString = generateTokenString()
    let attempts = 0
    while (tokens.some(t => t.token === tokenString) && attempts < 10) {
      tokenString = generateTokenString()
      attempts++
    }

    const newToken = {
      id: uuidv4(),
      token: tokenString,
      name: name.trim(),
      enabled: true,
      createdAt: new Date().toISOString(),
      expiresAt: expiresAt || null,
      timeRestrictions: timeRestrictions || {
        enabled: false,
        startTime: '09:00',
        endTime: '18:00',
        days: [1, 2, 3, 4, 5]
      },
      lastUsed: null,
      useCount: 0
    }

    tokens.push(newToken)
    data.tokens = tokens
    writeData(data)

    // 更新缓存
    tokenCache.set(tokenString, {
      ...newToken,
      _cachedAt: Date.now()
    })

    res.status(201).json({
      success: true,
      message: '令牌创建成功',
      data: newToken
    })
  } catch (error) {
    console.error('[创建令牌错误]', error)
    res.status(500).json({
      success: false,
      message: '服务器内部错误'
    })
  }
})

/**
 * DELETE /api/tokens/:id
 * 删除令牌（管理员）
 */
router.delete('/:id', authenticateAdmin, (req, res) => {
  try {
    const { id } = req.params
    const data = readData()
    const tokens = data.tokens || []

    const tokenIndex = tokens.findIndex(t => t.id === id)
    if (tokenIndex === -1) {
      return res.status(404).json({
        success: false,
        message: '令牌不存在'
      })
    }

    const deletedToken = tokens[tokenIndex]
    tokens.splice(tokenIndex, 1)
    data.tokens = tokens
    writeData(data)

    // 从缓存中移除
    tokenCache.delete(deletedToken.token)

    res.json({
      success: true,
      message: '令牌删除成功'
    })
  } catch (error) {
    console.error('[删除令牌错误]', error)
    res.status(500).json({
      success: false,
      message: '服务器内部错误'
    })
  }
})

/**
 * PATCH /api/tokens/:id
 * 更新令牌（启用/禁用/时间限制）（管理员）
 * Body: { enabled?, timeRestrictions?, name?, expiresAt? }
 */
router.patch('/:id', authenticateAdmin, (req, res) => {
  try {
    const { id } = req.params
    const { enabled, timeRestrictions, name, expiresAt } = req.body

    const data = readData()
    const tokens = data.tokens || []

    const tokenIndex = tokens.findIndex(t => t.id === id)
    if (tokenIndex === -1) {
      return res.status(404).json({
        success: false,
        message: '令牌不存在'
      })
    }

    const token = tokens[tokenIndex]

    // 更新字段
    if (typeof enabled === 'boolean') {
      token.enabled = enabled
    }
    if (name !== undefined) {
      token.name = name.trim()
    }
    if (expiresAt !== undefined) {
      token.expiresAt = expiresAt || null
    }
    if (timeRestrictions !== undefined) {
      // 直接替换整个 timeRestrictions 对象，确保前端传入的完整配置生效
      token.timeRestrictions = {
        enabled: timeRestrictions.enabled !== undefined ? timeRestrictions.enabled : (token.timeRestrictions?.enabled ?? false),
        startTime: timeRestrictions.startTime !== undefined ? timeRestrictions.startTime : (token.timeRestrictions?.startTime ?? '09:00'),
        endTime: timeRestrictions.endTime !== undefined ? timeRestrictions.endTime : (token.timeRestrictions?.endTime ?? '18:00'),
        days: timeRestrictions.days !== undefined ? timeRestrictions.days : (token.timeRestrictions?.days ?? [1, 2, 3, 4, 5])
      }
    }

    tokens[tokenIndex] = token
    data.tokens = tokens
    writeData(data)

    // 更新缓存
    tokenCache.set(token.token, {
      ...token,
      _cachedAt: Date.now()
    })

    res.json({
      success: true,
      message: '令牌更新成功',
      data: token
    })
  } catch (error) {
    console.error('[更新令牌错误]', error)
    res.status(500).json({
      success: false,
      message: '服务器内部错误'
    })
  }
})

/**
 * POST /api/tokens/validate
 * 验证令牌（公开接口，前端使用）
 * Body: { token }
 */
router.post('/validate', (req, res) => {
  try {
    const { token: tokenString } = req.body

    if (!tokenString || tokenString.trim().length === 0) {
      return res.status(400).json({
        success: false,
        valid: false,
        message: '请提供令牌'
      })
    }

    const trimmedToken = tokenString.trim().toUpperCase()

    // 先检查缓存
    let tokenData = tokenCache.get(trimmedToken)

    // 缓存未命中或缓存过期（超过5分钟），从文件读取
    if (!tokenData || (Date.now() - tokenData._cachedAt > 5 * 60 * 1000)) {
      const data = readData()
      const tokens = data.tokens || []
      tokenData = tokens.find(t => t.token === trimmedToken)

      if (tokenData) {
        tokenCache.set(trimmedToken, {
          ...tokenData,
          _cachedAt: Date.now()
        })
      }
    }

    // 令牌不存在
    if (!tokenData) {
      return res.status(200).json({
        success: true,
        valid: false,
        message: '无效的令牌'
      })
    }

    // 令牌已禁用
    if (!tokenData.enabled) {
      return res.status(200).json({
        success: true,
        valid: false,
        message: '此令牌已被禁用'
      })
    }

    // 检查是否过期
    if (tokenData.expiresAt) {
      const now = new Date()
      const expiry = new Date(tokenData.expiresAt)
      if (now > expiry) {
        return res.status(200).json({
          success: true,
          valid: false,
          message: '令牌已过期'
        })
      }
    }

    // 检查时间限制
    const timeCheck = checkTimeRestrictions(tokenData.timeRestrictions)
    if (!timeCheck.allowed) {
      return res.status(200).json({
        success: true,
        valid: false,
        message: timeCheck.reason
      })
    }

    // 更新使用记录
    const data = readData()
    const tokens = data.tokens || []
    const tokenIndex = tokens.findIndex(t => t.token === trimmedToken)
    if (tokenIndex !== -1) {
      tokens[tokenIndex].lastUsed = new Date().toISOString()
      tokens[tokenIndex].useCount = (tokens[tokenIndex].useCount || 0) + 1
      data.tokens = tokens
      writeData(data)

      // 更新缓存
      tokenCache.set(trimmedToken, {
        ...tokens[tokenIndex],
        _cachedAt: Date.now()
      })
    }

    res.json({
      success: true,
      valid: true,
      message: '令牌验证通过',
      data: {
        name: tokenData.name,
        expiresAt: tokenData.expiresAt
      }
    })
  } catch (error) {
    console.error('[验证令牌错误]', error)
    res.status(500).json({
      success: false,
      valid: false,
      message: '服务器内部错误'
    })
  }
})

/**
 * GET /api/tokens/:id
 * 获取单个令牌详情（管理员）
 */
router.get('/:id', authenticateAdmin, (req, res) => {
  try {
    const { id } = req.params
    const data = readData()
    const tokens = data.tokens || []

    const token = tokens.find(t => t.id === id)
    if (!token) {
      return res.status(404).json({
        success: false,
        message: '令牌不存在'
      })
    }

    res.json({
      success: true,
      data: token
    })
  } catch (error) {
    console.error('[获取令牌详情错误]', error)
    res.status(500).json({
      success: false,
      message: '服务器内部错误'
    })
  }
})

export default router
export { checkTimeRestrictions }
