import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // 加载环境变量
  // Fix: Property 'cwd' does not exist on type 'Process' - cast to any
  const env = loadEnv(mode, (process as any).cwd(), '');
  
  return {
    plugins: [react()],
    define: {
      // 这一步非常重要：将构建时的环境变量 process.env.API_KEY 的值“硬编码”到浏览器端的 JS 中
      // 这样前端代码里的 process.env.API_KEY 才能获取到值
      'process.env.API_KEY': JSON.stringify(env.API_KEY)
    },
    build: {
      outDir: 'dist',
      rollupOptions: {
        input: {
          main: 'index.html',
        }
      }
    },
    publicDir: 'public', 
  }
})