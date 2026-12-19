import { useEffect, useRef, useState } from 'react';

function PendaftaranMahasiswa({ onLifecycle, onSave }) {
  const [nama, setNama] = useState('');
  const [nim, setNim] = useState('');
  const [email, setEmail] = useState('');
  const [prodi, setProdi] = useState('');
  const [savedData, setSavedData] = useState(null);
  const firstRender = useRef(true);

  useEffect(() => {
    onLifecycle('Mounting: Form Pendaftaran ditampilkan');
    return () => onLifecycle('Unmounting: Form Pendaftaran dilepas');
  }, [onLifecycle]);

  useEffect(() => {
    const timer = setTimeout(() => {
      firstRender.current = false;
    }, 0);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!firstRender.current) {
      onLifecycle('Updating: Data Pendaftaran berubah');
    }
  }, [nama, nim, email, prodi, onLifecycle]);

  function resetForm() {
    setNama('');
    setNim('');
    setEmail('');
    setProdi('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    setSavedData({ nama, nim, email, prodi });
    onSave('Pendaftaran Mahasiswa', `Nama: ${nama} | NIM: ${nim}`);
    resetForm();
  }

  return (
    <section className="content-card form-card">
      <p className="eyebrow">Administrasi mahasiswa</p>
      <h2>Form Pendaftaran Mahasiswa</h2>
      <p>Silakan masukkan data mahasiswa baru.</p>

      <form onSubmit={handleSubmit}>
        <label htmlFor="nama">Nama Mahasiswa</label>
        <input
          id="nama"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          placeholder="Masukkan nama"
          required
        />

        <label htmlFor="nim">NIM</label>
        <input
          id="nim"
          value={nim}
          onChange={(e) => setNim(e.target.value)}
          placeholder="Masukkan NIM"
          required
        />

        <label htmlFor="email">Email</label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="nama@kampus.ac.id"
          required
        />

        <label htmlFor="prodi">Program Studi</label>
        <select
          id="prodi"
          value={prodi}
          onChange={(e) => setProdi(e.target.value)}
          required
        >
          <option value="">Pilih Program Studi</option>
          <option value="Informatika">Informatika</option>
          <option value="Sistem Informasi">Sistem Informasi</option>
          <option value="Manajemen">Manajemen</option>
        </select>

        <div className="form-actions">
          <button type="submit">Daftarkan Mahasiswa</button>
          <button type="button" className="reset-button" onClick={resetForm}>
            Reset
          </button>
        </div>
      </form>

      {savedData && (
        <div className="submitted-info">
          <h3>Data Mahasiswa Berhasil Disimpan</h3>
          <p>Nama: {savedData.nama}</p>
          <p>NIM: {savedData.nim}</p>
          <p>Email: {savedData.email}</p>
          <p>Program Studi: {savedData.prodi}</p>
        </div>
      )}
    </section>
  );
}

export default PendaftaranMahasiswa;
