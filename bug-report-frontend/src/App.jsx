import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [bugStats, setBugStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [expandedDeveloper, setExpandedDeveloper] = useState(null)

  const API_URL = 'http://localhost:5000/api/bug-stats'

  useEffect(() => {
    fetchBugStats()
    // Her 30 saniyede bir otomatik yenileme
    const interval = setInterval(fetchBugStats, 30000)
    return () => clearInterval(interval)
  }, [])

  const fetchBugStats = async () => {
    try {
      setLoading(true)
      setError(null)
      const response = await axios.get(API_URL)
      setBugStats(response.data)
    } catch (err) {
      setError(err.response?.data?.detail || err.message || 'API bağlantı hatası')
    } finally {
      setLoading(false)
    }
  }

  const toggleDeveloperDetails = (developer) => {
    setExpandedDeveloper(expandedDeveloper === developer ? null : developer)
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    const date = new Date(dateString)
    return date.toLocaleString('tr-TR', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (loading && !bugStats) {
    return (
      <div className="app">
        <div className="container">
          <div className="loading">
            <div className="spinner"></div>
            <p>Veriler yükleniyor...</p>
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="app">
        <div className="container">
          <div className="error-card">
            <h2>❌ Hata Oluştu</h2>
            <p>{error}</p>
            <button onClick={fetchBugStats} className="btn-retry">
              Tekrar Dene
            </button>
            <div className="error-help">
              <h3>Yapılandırma Kontrolü:</h3>
              <ul>
                <li>BugReportAPI/appsettings.json dosyasında Azure DevOps ayarlarınızı kontrol edin</li>
                <li>OrganizationUrl: Azure DevOps organizasyon URL'niz</li>
                <li>PAT: Personal Access Token (Work Items - Read yetkisi gerekli)</li>
                <li>ProjectName: Proje adınız</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>🐛 Bug Çözüm Raporu</h1>
          <p className="subtitle">Son 3 Günlük Developer İstatistikleri</p>
        </header>

        {bugStats && (
          <>
            <div className="stats-summary">
              <div className="stat-card">
                <div className="stat-icon">📊</div>
                <div className="stat-info">
                  <div className="stat-value">{bugStats.totalBugs}</div>
                  <div className="stat-label">Toplam Çözülen Bug</div>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">👥</div>
                <div className="stat-info">
                  <div className="stat-value">{bugStats.developerStats?.length || 0}</div>
                  <div className="stat-label">Developer Sayısı</div>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">📅</div>
                <div className="stat-info">
                  <div className="stat-value">3 Gün</div>
                  <div className="stat-label">Tarih Aralığı</div>
                </div>
              </div>
            </div>

            <div className="date-range">
              <strong>Tarih Aralığı:</strong> {formatDate(bugStats.dateRange.from)} - {formatDate(bugStats.dateRange.to)}
            </div>

            <div className="refresh-info">
              <button onClick={fetchBugStats} className="btn-refresh" disabled={loading}>
                {loading ? '🔄 Yenileniyor...' : '🔄 Yenile'}
              </button>
              <span className="auto-refresh">Otomatik yenileme: 30 saniye</span>
            </div>

            {bugStats.developerStats && bugStats.developerStats.length > 0 ? (
              <div className="developer-list">
                {bugStats.developerStats.map((dev, index) => (
                  <div key={index} className="developer-card">
                    <div 
                      className="developer-header"
                      onClick={() => toggleDeveloperDetails(dev.Developer)}
                    >
                      <div className="developer-info">
                        <div className="developer-rank">#{index + 1}</div>
                        <div className="developer-details">
                          <h3 className="developer-name">{dev.Developer}</h3>
                          <div className="bug-badge">{dev.BugCount} Bug Çözüldü</div>
                        </div>
                      </div>
                      <div className="expand-icon">
                        {expandedDeveloper === dev.Developer ? '▼' : '▶'}
                      </div>
                    </div>
                    
                    {expandedDeveloper === dev.Developer && (
                      <div className="bug-list">
                        <h4>Çözülen Bug'lar:</h4>
                        {dev.Bugs.map((bug, bugIndex) => (
                          <div key={bugIndex} className="bug-item">
                            <div className="bug-id">#{bug.Id}</div>
                            <div className="bug-details">
                              <div className="bug-title">{bug.Title}</div>
                              <div className="bug-date">
                                Çözüm Tarihi: {formatDate(bug.ResolvedDate)}
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ) : (
              <div className="no-data">
                <p>📭 Son 3 günde çözülen bug bulunamadı.</p>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default App
