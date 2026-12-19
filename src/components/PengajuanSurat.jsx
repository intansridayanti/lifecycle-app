import { useEffect, useRef, useState } from 'react';

function PengajuanSurat({ onLifecycle, onSave }) {
  const [nim, setNim] = useState('');
  const [jenis, setJenis] = useState('');
  const [keperluan, setKeperluan] = useState('');
  const [savedData, setSavedData] = useState(null);
  const firstRender = useRef(true);

  useEffect(() => {
    onLifecycle('Mounting: Form Pengajuan Surat ditampilkan');
    return () => onLifecycle('Unmounting: Form Pengajuan Surat dilepas');
  }, [onLifecycle]);

  useEffect(() => {
    const timer = setTimeout(() => {
      firstRender.current = false;
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!firstRender.current) {
      onLifecycle('Updating: Data Pengajuan Surat berubah');
    }
  }, [nim, jenis, keperluan, onLifecycle]);

  function resetForm() {
    setNim('');
    setJenis('');
    setKeperluan('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSavedData({ nim, jenis, keperluan });
    onSave('Pengajuan Surat', `NIM: ${nim} | Jenis: ${jenis}`);
    resetForm();
  }

  return (
    <section className="content-card form-card">
      <p className="eyebrow">Layanan surat</p>
      <h2>Form Pengajuan Surat</h2>
      <p>Ajukan surat administrasi mahasiswa.</p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="surat-nim">NIM</label>
        <input
          id="surat-nim"
          value={nim}
          onChange={(e) => setNim(e.target.value)}
          placeholder="Masukkan NIM"
          required
        />

        <label htmlFor="jenis-surat">Jenis Surat</label>
        <select
          id="jenis-surat"
          value={jenis}
          onChange={(e) => setJenis(e.target.value)}
          required
        >
          <option value="">Pilih Jenis Surat</option>
          <option value="Surat Aktif Kuliah">Surat Aktif Kuliah</option>
          <option value="Surat Keterangan Mahasiswa">Surat Keterangan Mahasiswa</option>
          <option value="Surat Pengantar Magang">Surat Pengantar Magang</option>
        </select>

        <label htmlFor="keperluan">Keperluan</label>
        <textarea
          id="keperluan"
          value={keperluan}
          onChange={(e) => setKeperluan(e.target.value)}
          placeholder="Jelaskan keperluan surat"
          required
        />

        <div className="form-actions">
          <button type="submit">Kirim Pengajuan Surat</button>
          <button type="button" className="reset-button" onClick={resetForm}>
            Reset
          </button>
        </div>
      </form>

      {savedData && (
        <div className="submitted-info">
          <h3>Pengajuan Surat Berhasil Disimpan</h3>
          <p>NIM: {savedData.nim}</p>
          <p>Jenis Surat: {savedData.jenis}</p>
          <p>Keperluan: {savedData.keperluan}</p>
        </div>
      )}
    </section>
  );
}

export default PengajuanSurat;
