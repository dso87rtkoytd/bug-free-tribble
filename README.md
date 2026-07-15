# AIEDU 注册登录小助手

项目使用 React、TypeScript、Vite 和 Tailwind CSS。右下角的白色小球会打开“注册登录小助手”，帮助用户理解注册、登录、找回密码和验证码问题。

## 本地运行

1. 复制 `.env.example` 为 `.env`，只在 `DEEPSEEK_API_KEY` 中填入服务端测试密钥。
2. 运行 `npm run dev`。
3. 打开页面右下角的白色小球。

Vite 开发服务器会在本地处理 `/api/auth-assistant`，密钥不会被打进浏览器代码。不要使用 `VITE_DEEPSEEK_API_KEY`，也不要将 `.env` 提交到仓库。

## 生产部署

`api/auth-assistant.js` 是一个 Serverless API 处理器，可用于支持 Node Serverless Function 的平台（例如 Vercel）。生产环境中为该服务配置 `DEEPSEEK_API_KEY` 和可选的 `DEEPSEEK_MODEL=deepseek-chat`，并确保前端与 API 使用同一域名或由网关把 `/api/auth-assistant` 转发到该函数。

该接口含有：请求长度限制、单 IP 基础频率限制、固定的账号安全提示词，以及对上游错误的安全处理。频率限制为单实例内存实现；高并发生产环境应改用 Redis 或网关限流。
