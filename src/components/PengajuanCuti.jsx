import { useEffect, useRef, useState } from 'react';

function PengajuanCuti({ onLifecycle, onSave }) {
  const [nim, setNim] = useState('');
  const [semester, setSemester] = useState('');
  const [alasan, setAlasan] = useState('');
  const [savedData, setSavedData] = useState(null);
  const firstRender = useRef(true);

  useEffect(() => {
    onLifecycle('Mounting: Form Pengajuan Cuti ditampilkan');
    return () => onLifecycle('Unmounting: Form Pengajuan Cuti dilepas');
  }, [onLifecycle]);

  useEffect(() => {
    const timer = setTimeout(() => {
      firstRender.current = false;
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!firstRender.current) {
      onLifecycle('Updating: Data Pengajuan Cuti berubah');
    }
  }, [nim, semester, alasan, onLifecycle]);

  function resetForm() {
    setNim('');
    setSemester('');
    setAlasan('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSavedData({ nim, semester, alasan });
    onSave('Pengajuan Cuti', `NIM: ${nim} | Semester: ${semester}`);
    resetForm();
  }

  return (
    
    <section className="content-card form-card">
      <p className="eyebrow">Layanan akademik</p>
      <h2>Form Pengajuan Cuti</h2>
      <p>Ajukan cuti akademik dengan data yang lengkap.</p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="cuti-nim">NIM</label>
        <input
          id="cuti-nim"
          value={nim}
          onChange={(e) => setNim(e.target.value)}
          placeholder="Masukkan NIM"
          required
        />

        <label htmlFor="semester">Semester</label>
        <select
          id="semester"
          value={semester}
          onChange={(e) => setSemester(e.target.value)}
          required
        >
          <option value="">Pilih Semester</option>
          {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
            <option key={item} value={item}>
              Semester {item}
            </option>
          ))}
        </select>

        <label htmlFor="alasan-cuti">Alasan Cuti</label>
        <textarea
          id="alasan-cuti"
          value={alasan}
          onChange={(e) => setAlasan(e.target.value)}
          placeholder="Tuliskan alasan cuti"
          required
        />

        <div className="form-actions">
          <button type="submit">Kirim Pengajuan Cuti</button>
          <button type="button" className="reset-button" onClick={resetForm}>
            Reset
          </button>
        </div>
      </form>

      {savedData && (
        <div className="submitted-info">
          <h3>Pengajuan Cuti Berhasil Disimpan</h3>
          <p>NIM: {savedData.nim}</p>
          <p>Semester: {savedData.semester}</p>
          <p>Alasan Cuti: {savedData.alasan}</p>
        </div>
      )}
    </section>
  );
}

export default PengajuanCuti;

