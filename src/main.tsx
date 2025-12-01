import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

// MSW를 사용하려면 VITE_USE_MSW=true 환경 변수를 설정하세요
async function enableMocking() {
  if (import.meta.env.VITE_USE_MSW === 'true') {
    const { worker } = await import('./api/mock/browser')
    await worker.start({
      onUnhandledRequest: 'bypass',
    })
    console.log('[MSW] Mocking enabled')
  } else {
    console.log('[API] Using real backend at', import.meta.env.VITE_API_BASE_URL)
  }
}

enableMocking().then(() => {
  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
})
