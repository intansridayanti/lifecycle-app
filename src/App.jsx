import { useCallback, useEffect, useState } from 'react'
import './App.css'
import PendaftaranMahasiswa from './components/PendaftaranMahasiswa'
import PengajuanSurat from './components/PengajuanSurat'
import PengajuanBeasiswa from './components/PengajuanBeasiswa'
import PengajuanCuti from './components/PengajuanCuti'

const initialVisibility = {
  pendaftaran: true,
  surat: true,
  beasiswa: true,
  cuti: true,
}

function App() {
  const [visibleForms, setVisibleForms] = useState(initialVisibility)
  const [logs, setLogs] = useState([])
  const [dataPengajuan, setDataPengajuan] = useState([])
  const [notification, setNotification] = useState('')

  const addLog = useCallback((message) => {
    const waktu = new Date().toLocaleTimeString('id-ID', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    })

    setLogs((previous) => [
      ...previous,
      { id: `${Date.now()}-${Math.random()}`, waktu, message },
    ].slice(-10))
    console.log(message)
  }, [])

  useEffect(() => {
    if (!notification) return undefined
    const timerId = setTimeout(() => setNotification(''), 3000)
    return () => clearTimeout(timerId)
  }, [notification])

  const handleSave = useCallback((judul, detail) => {
    setDataPengajuan((previous) => [
      ...previous,
      { id: `${Date.now()}-${Math.random()}`, judul, detail, waktu: new Date() },
    ])
    setNotification(`${judul} berhasil dikirim!`)
  }, [])

  const toggleForm = (formName) => {
    setVisibleForms((previous) => ({ ...previous, [formName]: !previous[formName] }))
  }

  const formProps = { onLifecycle: addLog, onSave: handleSave }

  return (
    <>
      <main className="page-container">
        {notification && <div className="notification" role="status">{notification}</div>}

        <section className="forms-section">
          <div className="section-title">
            <h2>Layanan Administrasi Mahasiswa</h2>
            <p>Tampilkan atau sembunyikan form untuk menguji proses Mounting dan Unmounting.</p>
          </div>

          <div className="form-controls" aria-label="Kontrol tampilan form">
            <button type="button" onClick={() => toggleForm('pendaftaran')}>{visibleForms.pendaftaran ? 'Sembunyikan' : 'Tampilkan'} Pendaftaran</button>
            <button type="button" onClick={() => toggleForm('surat')}>{visibleForms.surat ? 'Sembunyikan' : 'Tampilkan'} Surat</button>
            <button type="button" onClick={() => toggleForm('beasiswa')}>{visibleForms.beasiswa ? 'Sembunyikan' : 'Tampilkan'} Beasiswa</button>
            <button type="button" onClick={() => toggleForm('cuti')}>{visibleForms.cuti ? 'Sembunyikan' : 'Tampilkan'} Cuti</button>
          </div>

          {visibleForms.pendaftaran && <PendaftaranMahasiswa {...formProps} />}
          {visibleForms.surat && <PengajuanSurat {...formProps} />}
          {visibleForms.beasiswa && <PengajuanBeasiswa {...formProps} />}
          {visibleForms.cuti && <PengajuanCuti {...formProps} />}
        </section>

        <section className="dashboard-card">
          <p className="section-label">Ringkasan</p>
          <h2>Dashboard</h2>
          <div className="summary"><strong>{dataPengajuan.length}</strong><span>Total pengajuan berhasil dikirim</span></div>
          <h3>Riwayat Pengajuan</h3>
          {dataPengajuan.length === 0 ? <p className="empty-text">Belum ada pengajuan.</p> : <div className="history-list">{dataPengajuan.map((item) => <div className="history-item" key={item.id}><strong>{item.judul}</strong><p>{item.detail}</p><small>{item.waktu.toLocaleString('id-ID')}</small></div>)}</div>}
        </section>

        <section className="monitor-card">
          <p className="section-label">Pemantauan React</p>
          <h2>Monitoring Component Lifecycle</h2>
          <p className="monitor-description">Aktivitas Mounting, Updating, dan Unmounting terbaru.</p>
          {logs.length === 0 ? <p className="empty-text">Belum ada aktivitas lifecycle.</p> : <div className="log-list">{logs.map((log) => <div className="log-item" key={log.id}><time>{log.waktu}</time><span>{log.message}</span></div>)}</div>}
        </section>
      </main>
    </>
  )
}

export default App
