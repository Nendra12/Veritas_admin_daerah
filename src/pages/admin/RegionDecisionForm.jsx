// src/pages/admin/RegionDecisionForm.jsx
import { useParams, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { putusanAPI, hakimAPI, paniteraAPI, penuntutUmumAPI, kataKunciAPI } from "../../utils/api";

function RegionDecisionForm({ mode = "create" }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = mode === "edit";

  // Form state
  const [formData, setFormData] = useState({
    nomor: '',
    tingkat_proses: '',
    klasifikasi: '',
    id_kata_kunci: '',
    tanggal_putusan: '',
    tahun: new Date().getFullYear(),
    tanggal_musyawarah: '',
    id_hakim_ketua: '',
    id_panitera: '',
    id_penuntut_umum: '',
    tanggal_upload: new Date().toISOString().split('T')[0],
    amar_putusan: '',
    amar_lainya: '',
    catatan_amar: '',
    url_dokumen: '',
    lembaga_id: 'PNJBJN'
  });

  // Dropdown data
  const [hakimList, setHakimList] = useState([]);
  const [paniteraList, setPaniteraList] = useState([]);
  const [penuntutList, setPenuntutList] = useState([]);
  const [kataKunciList, setKataKunciList] = useState([]);

  // UI state
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');

  // Fetch dropdown data
  useEffect(() => {
    fetchDropdownData();
    if (isEdit && id) {
      fetchPutusanData();
    }
  }, [id, isEdit]);

  const fetchDropdownData = async () => {
    try {
      const [hakimRes, paniteraRes, penuntutRes, kataKunciRes] = await Promise.all([
        hakimAPI.getAll({ limit: 100 }),
        paniteraAPI.getAll({ limit: 100 }),
        penuntutUmumAPI.getAll({ limit: 100 }),
        kataKunciAPI.getAll({ limit: 100 })
      ]);

      setHakimList(hakimRes.data || []);
      setPaniteraList(paniteraRes.data || []);
      setPenuntutList(penuntutRes.data || []);
      setKataKunciList(kataKunciRes.data || []);
    } catch (err) {
      console.error('Error fetching dropdown data:', err);
    }
  };

  const fetchPutusanData = async () => {
    try {
      setLoading(true);
      const response = await putusanAPI.getById(id);
      
      if (response.error) {
        setError('Gagal mengambil data putusan');
        return;
      }

      const data = response.data;
      setFormData({
        nomor: data.nomor || '',
        tingkat_proses: data.tingkat_proses || '',
        klasifikasi: data.klasifikasi || '',
        id_kata_kunci: data.id_kata_kunci || '',
        tanggal_putusan: data.tanggal_putusan ? data.tanggal_putusan.split('T')[0] : '',
        tahun: data.tahun || new Date().getFullYear(),
        tanggal_musyawarah: data.tanggal_musyawarah ? data.tanggal_musyawarah.split('T')[0] : '',
        id_hakim_ketua: data.id_hakim_ketua || '',
        id_panitera: data.id_panitera || '',
        id_penuntut_umum: data.id_penuntut_umum || '',
        tanggal_upload: data.tanggal_upload ? data.tanggal_upload.split('T')[0] : '',
        amar_putusan: data.amar_putusan || '',
        amar_lainya: data.amar_lainya || '',
        catatan_amar: data.catatan_amar || '',
        url_dokumen: data.url_dokumen || '',
        lembaga_id: data.lembaga_id || 'PNJBJN'
      });
    } catch (err) {
      setError('Gagal mengambil data putusan: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Auto update tahun dari tanggal putusan
    if (name === 'tanggal_putusan' && value) {
      const year = new Date(value).getFullYear();
      setFormData(prev => ({
        ...prev,
        tahun: year
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setError('');

    try {
      let response;
      if (isEdit) {
        response = await putusanAPI.update(id, formData);
      } else {
        response = await putusanAPI.create(formData);
      }

      if (response.error) {
        setError(response.message || 'Gagal menyimpan putusan');
        setSubmitting(false);
        return;
      }

      alert(isEdit ? 'Putusan berhasil diupdate!' : 'Putusan berhasil dibuat!');
      navigate('/admin/daerah/panel/putusan');
    } catch (err) {
      setError(err.message || 'Terjadi kesalahan saat menyimpan');
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-12">
        <div className="text-center">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-sky-600 border-r-transparent"></div>
          <p className="mt-2 text-sm text-slate-600">Memuat data...</p>
        </div>
      </div>
    );
  }

  return (
    <section className="space-y-4">
      {/* Header */}
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold text-slate-900">
            {isEdit ? "Edit Putusan" : "Input Putusan Baru"}
          </h1>
          <p className="text-xs text-slate-600 mt-1">
            {isEdit ? `Mengubah data putusan: ${formData.nomor}` : 'Tambahkan putusan baru ke sistem'}
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate("/admin/daerah/panel/putusan")}
          className="rounded-lg border border-slate-300 px-3 py-1.5 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
        >
          ← Kembali
        </button>
      </header>

      {/* Error Message */}
      {error && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          <p className="font-semibold text-sm">Error</p>
          <p className="text-xs mt-1">{error}</p>
        </div>
      )}

      {/* Form utama */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Card: Informasi Dasar */}
        <div className="rounded-sm border bg-white p-4 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-800 mb-3 pb-2 border-b">
            Informasi Dasar Putusan
          </h2>
          
          <div className="space-y-3">
            {/* Nomor Putusan & Tingkat Proses */}
            <div className="grid gap-3 md:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">
                  Nomor Putusan <span className="text-red-500">*</span>
                </label>
                <input
                  type="text"
                  name="nomor"
                  value={formData.nomor}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                  placeholder="Contoh: 123/Pid.B/2024/PN Bjn"
                  required
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">
                  Tingkat Proses <span className="text-red-500">*</span>
                </label>
                <select
                  name="tingkat_proses"
                  value={formData.tingkat_proses}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                  required
                >
                  <option value="">Pilih Tingkat Proses</option>
                  <option value="Tingkat Pertama">Tingkat Pertama</option>
                  <option value="Tingkat Banding">Tingkat Banding</option>
                  <option value="Tingkat Kasasi">Tingkat Kasasi</option>
                  <option value="Peninjauan Kembali">Peninjauan Kembali</option>
                </select>
              </div>
            </div>

            {/* Klasifikasi & Kata Kunci */}
            <div className="grid gap-3 md:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">
                  Klasifikasi
                </label>
                <select
                  name="klasifikasi"
                  value={formData.klasifikasi}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                >
                  <option value="">Pilih Klasifikasi</option>
                  <option value="Pidana Umum">Pidana Umum</option>
                  <option value="Perdata">Perdata</option>
                  <option value="Tata Usaha Negara">Tata Usaha Negara</option>
                  <option value="Pidana Militer">Pidana Militer</option>
                  <option value="Pidana Khusus">Pidana Khusus</option>
                  <option value="Narkotika">Narkotika</option>
                  <option value="Korupsi">Korupsi</option>
                  <option value="Tipikor">Tipikor</option>
                </select>
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">
                  Kata Kunci <span className="text-red-500">*</span>
                </label>
                <select
                  name="id_kata_kunci"
                  value={formData.id_kata_kunci}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                  required
                >
                  <option value="">Pilih Kata Kunci</option>
                  {kataKunciList.map(kk => (
                    <option key={kk.id} value={kk.id}>{kk.nama}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Tanggal-tanggal */}
            <div className="grid gap-3 md:grid-cols-3">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">
                  Tanggal Putusan <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  name="tanggal_putusan"
                  value={formData.tanggal_putusan}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                  required
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">
                  Tanggal Musyawarah <span className="text-red-500">*</span>
                </label>
                <input
                  type="date"
                  name="tanggal_musyawarah"
                  value={formData.tanggal_musyawarah}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                  required
                />
              </div>

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">
                  Tanggal Upload
                </label>
                <input
                  type="date"
                  name="tanggal_upload"
                  value={formData.tanggal_upload}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                />
              </div>
            </div>

            {/* Tahun (auto from tanggal_putusan) */}
            <div className="grid gap-3 md:grid-cols-4">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-700">
                  Tahun <span className="text-red-500">*</span>
                </label>
                <input
                  type="number"
                  name="tahun"
                  value={formData.tahun}
                  onChange={handleChange}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500 bg-slate-50"
                  readOnly
                />
              </div>
            </div>
          </div>
        </div>

        {/* Card: Pejabat Terkait */}
        <div className="rounded-sm border bg-white p-4 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-800 mb-3 pb-2 border-b">
            Pejabat Terkait
          </h2>
          
          <div className="grid gap-3 md:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Hakim Ketua <span className="text-red-500">*</span>
              </label>
              <select
                name="id_hakim_ketua"
                value={formData.id_hakim_ketua}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                required
              >
                <option value="">Pilih Hakim Ketua</option>
                {hakimList.map(hakim => (
                  <option key={hakim.id} value={hakim.id}>{hakim.nama}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Panitera <span className="text-red-500">*</span>
              </label>
              <select
                name="id_panitera"
                value={formData.id_panitera}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                required
              >
                <option value="">Pilih Panitera</option>
                {paniteraList.map(panitera => (
                  <option key={panitera.id} value={panitera.id}>{panitera.nama}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Penuntut Umum <span className="text-red-500">*</span>
              </label>
              <select
                name="id_penuntut_umum"
                value={formData.id_penuntut_umum}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                required
              >
                <option value="">Pilih Penuntut Umum</option>
                {penuntutList.map(penuntut => (
                  <option key={penuntut.id} value={penuntut.id}>{penuntut.nama}</option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Card: Amar Putusan */}
        <div className="rounded-sm border bg-white p-4 shadow-sm">
          <h2 className="text-sm font-semibold text-slate-800 mb-3 pb-2 border-b">
            Amar Putusan
          </h2>
          
          <div className="space-y-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Amar Putusan
              </label>
              <textarea
                name="amar_putusan"
                value={formData.amar_putusan}
                onChange={handleChange}
                rows="4"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                placeholder="Masukkan amar putusan..."
              ></textarea>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Amar Lainnya
              </label>
              <textarea
                name="amar_lainya"
                value={formData.amar_lainya}
                onChange={handleChange}
                rows="3"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                placeholder="Masukkan amar lainnya..."
              ></textarea>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                Catatan Amar
              </label>
              <textarea
                name="catatan_amar"
                value={formData.catatan_amar}
                onChange={handleChange}
                rows="3"
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                placeholder="Masukkan catatan amar..."
              ></textarea>
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium text-slate-700">
                URL Dokumen
              </label>
              <input
                type="url"
                name="url_dokumen"
                value={formData.url_dokumen}
                onChange={handleChange}
                className="w-full rounded-lg border border-slate-300 px-3 py-2 text-xs focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
                placeholder="https://example.com/dokumen.pdf"
              />
            </div>
          </div>
        </div>

        {/* Submit Buttons */}
        <div className="flex items-center justify-end gap-3 rounded-sm border bg-white p-4 shadow-sm">
          <button
            type="button"
            onClick={() => navigate("/admin/daerah/panel/putusan")}
            className="rounded-lg border border-slate-300 px-4 py-2 text-xs font-medium text-slate-700 hover:bg-slate-50 transition-colors"
            disabled={submitting}
          >
            Batal
          </button>
          <button
            type="submit"
            className="rounded-lg bg-sky-600 px-4 py-2 text-xs font-semibold text-white hover:bg-sky-700 transition-colors disabled:bg-sky-400 disabled:cursor-not-allowed"
            disabled={submitting}
          >
            {submitting ? (
              <span className="flex items-center gap-2">
                <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                Menyimpan...
              </span>
            ) : (
              <span>{isEdit ? 'Update Putusan' : 'Simpan Putusan'}</span>
            )}
          </button>
        </div>
      </form>
    </section>
  );
}

export default RegionDecisionForm;