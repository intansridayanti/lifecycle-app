import { useEffect, useRef, useState } from 'react';

function PengajuanBeasiswa({ onLifecycle, onSave }) {
  const [nim, setNim] = useState('');
  const [jenis, setJenis] = useState('');
  const [alasan, setAlasan] = useState('');
  const [savedData, setSavedData] = useState(null);
  const firstRender = useRef(true);

  useEffect(() => {
    onLifecycle('Mounting: Form Beasiswa ditampilkan');
    return () => onLifecycle('Unmounting: Form Beasiswa dilepas');
  }, [onLifecycle]);

  useEffect(() => {
    const timer = setTimeout(() => {
      firstRender.current = false;
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!firstRender.current) {
      onLifecycle('Updating: Data Form Beasiswa berubah');
    }
  }, [nim, jenis, alasan, onLifecycle]);

  function resetForm() {
    setNim('');
    setJenis('');
    setAlasan('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSavedData({ nim, jenis, alasan });
    onSave('Pengajuan Beasiswa', `NIM: ${nim} | Jenis: ${jenis}`);
    resetForm();
  }

  return (
    <section className="content-card form-card">
      <p className="eyebrow">Dukungan pendidikan</p>
      <h2>Form Pengajuan Beasiswa</h2>
      <p>Lengkapi informasi pengajuan beasiswa.</p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="beasiswa-nim">NIM</label>
        <input
          id="beasiswa-nim"
          value={nim}
          onChange={(e) => setNim(e.target.value)}
          placeholder="Masukkan NIM"
          required
        />

        <label htmlFor="jenis-beasiswa">Jenis Beasiswa</label>
        <select
          id="jenis-beasiswa"
          value={jenis}
          onChange={(e) => setJenis(e.target.value)}
          required
        >
          <option value="">Pilih Beasiswa</option>
          <option value="Beasiswa Prestasi">Beasiswa Prestasi</option>
          <option value="Beasiswa KIP">Beasiswa KIP</option>
          <option value="Beasiswa Bantuan Pendidikan">Beasiswa Bantuan Pendidikan</option>
        </select>

        <label htmlFor="alasan-beasiswa">Alasan Pengajuan</label>
        <textarea
          id="alasan-beasiswa"
          value={alasan}
          onChange={(e) => setAlasan(e.target.value)}
          placeholder="Tuliskan alasan pengajuan"
          required
        />

        <div className="form-actions">
          <button type="submit">Kirim Pengajuan Beasiswa</button>
          <button type="button" className="reset-button" onClick={resetForm}>
            Reset
          </button>
        </div>
      </form>

      {savedData && (
        <div className="submitted-info">
          <h3>Pengajuan Beasiswa Berhasil Disimpan</h3>
          <p>NIM: {savedData.nim}</p>
          <p>Jenis Beasiswa: {savedData.jenis}</p>
          <p>Alasan: {savedData.alasan}</p>
        </div>
      )}
    </section>
  );
}

export default PengajuanBeasiswa;
