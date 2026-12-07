import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { SeasonProvider } from './context/SeasonContext'
import { QQModalProvider } from './context/QQModalContext'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { ScrollToTop } from './components/ScrollToTop'
import { SeasonalEffect } from './components/SeasonalEffect'
import { Home } from './pages/Home'
import { Links } from './pages/Links'
import { Donate } from './pages/Donate'
import { Thanks } from './pages/Thanks'
import { Faq } from './pages/Faq'

export function App() {
  return (
    <ThemeProvider>
      <SeasonProvider>
        <QQModalProvider>
          <BrowserRouter>
            <ScrollToTop />
            <SeasonalEffect />
            <div className="min-h-screen flex flex-col selection:bg-sky-400/30">
              <Navbar />
              <main className="flex-1">
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/links" element={<Links />} />
                  <Route path="/thanks" element={<Thanks />} />
                  <Route path="/faq" element={<Faq />} />
                  <Route path="/donate" element={<Donate />} />
                  <Route path="*" element={<Home />} />
                </Routes>
              </main>
              <Footer />
            </div>
          </BrowserRouter>
        </QQModalProvider>
      </SeasonProvider>
    </ThemeProvider>
  )
}

export default App
