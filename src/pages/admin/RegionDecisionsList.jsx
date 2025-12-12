// src/pages/admin/RegionDecisionsList.jsx
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { putusanAPI } from "../../utils/api";

function RegionDecisionsList() {
  const [decisions, setDecisions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [pagination, setPagination] = useState({
    total: 0,
    pages: 1,
    limit: 10
  });

  // Fetch data putusan
  useEffect(() => {
    fetchDecisions();
  }, [currentPage]);

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (currentPage === 1) {
        fetchDecisions();
      } else {
        setCurrentPage(1);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  const fetchDecisions = async () => {
    try {
      setLoading(true);
      setError('');
      
      const response = await putusanAPI.getAll({
        page: currentPage,
        limit: 10,
        search: searchTerm
      });

      if (response.error) {
        setError(response.message || 'Gagal mengambil data');
        setDecisions([]);
        return;
      }

      setDecisions(response.data || []);
      setPagination(response.pagination || { total: 0, pages: 1, limit: 10 });
    } catch (err) {
      console.error('Error fetching decisions:', err);
      setError(err.message || 'Terjadi kesalahan saat mengambil data');
      setDecisions([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id, nomor) => {
    if (!confirm(`Apakah Anda yakin ingin menghapus putusan "${nomor}"?`)) {
      return;
    }

    try {
      const response = await putusanAPI.delete(id);
      
      if (response.error) {
        alert('Gagal menghapus putusan: ' + response.message);
        return;
      }

      alert('Putusan berhasil dihapus');
      fetchDecisions(); // Refresh data
    } catch (err) {
      alert('Gagal menghapus putusan: ' + err.message);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    const date = new Date(dateString);
    return date.toLocaleDateString('id-ID', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  return (
    <section className="space-y-4">
      {/* Header halaman */}
      <header className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-lg font-semibold text-slate-900">
            Kelola Data Putusan Pengadilan
          </h1>
        </div>

        <Link
          to="/admin/daerah/panel/putusan/baru"
          className="inline-flex items-center gap-2 rounded-lg bg-sky-600 px-3 py-2 text-xs font-semibold text-white shadow-sm hover:bg-sky-700"
        >
          Tambah Putusan Baru
        </Link>
      </header>

      {/* Filter sederhana */}
      <div className="flex flex-wrap gap-2 rounded-sm border bg-white px-4 py-3 text-xs shadow-sm">
        <div className="flex min-w-[200px] flex-1 items-center gap-2">
          <label className="text-[11px] text-slate-600 whitespace-nowrap">Cari:</label>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="flex-1 rounded-lg border border-slate-300 px-2 py-1.5 text-xs focus:border-sky-500 focus:outline-none focus:ring-1 focus:ring-sky-500"
            placeholder="Nomor putusan atau amar putusan..."
          />
        </div>
        <button
          onClick={() => fetchDecisions()}
          className="rounded-lg bg-sky-600 px-4 py-1.5 text-xs font-semibold text-white hover:bg-sky-700"
        >
          Refresh
        </button>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="text-center py-8">
          <div className="inline-block h-8 w-8 animate-spin rounded-full border-4 border-solid border-sky-600 border-r-transparent"></div>
          <p className="mt-2 text-sm text-slate-600">Memuat data...</p>
        </div>
      )}

      {/* Error State */}
      {error && !loading && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg">
          <p className="font-semibold">Error</p>
          <p className="text-sm mt-1">{error}</p>
        </div>
      )}

      {/* Tabel putusan */}
      {!loading && !error && (
        <div className="rounded-sm border bg-white shadow-sm">
          <div className="border-b px-4 py-3 flex items-center justify-between">
            <h2 className="text-sm font-semibold text-slate-800">
              Daftar Putusan
            </h2>
            <span className="text-xs text-slate-600">
              Total: {pagination.total} putusan
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200 text-xs">
              <thead className="bg-slate-50">
                <tr>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">
                    No
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">
                    Nomor Putusan
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">
                    Klasifikasi
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">
                    Tanggal Putusan
                  </th>
                  <th className="px-4 py-3 text-left font-semibold text-slate-700">
                    Tanggal Dibuat
                  </th>
                  <th className="px-4 py-3 text-center font-semibold text-slate-700">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 bg-white">
                {decisions.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-4 py-8 text-center text-slate-500">
                      {searchTerm ? 'Tidak ada putusan yang sesuai dengan pencarian' : 'Belum ada data putusan'}
                    </td>
                  </tr>
                ) : (
                  decisions.map((putusan, index) => (
                    <tr key={putusan.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-4 py-3 text-slate-600">
                        {(currentPage - 1) * pagination.limit + index + 1}
                      </td>
                      <td className="px-4 py-3">
                        <div className="font-semibold text-slate-900">
                          {putusan.nomor || '-'}
                        </div>
                        <div className="text-[10px] text-slate-500 mt-0.5">
                          {putusan.tingkat_proses || '-'}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-slate-700">
                        <span className="inline-flex items-center rounded-full bg-blue-50 px-2 py-1 text-[10px] font-medium text-blue-700">
                          {putusan.klasifikasi || '-'}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-slate-700">
                        {formatDate(putusan.tanggal_putusan)}
                      </td>
                      <td className="px-4 py-3 text-slate-700">
                        {formatDate(putusan.created_at)}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex items-center justify-center gap-2">
                          <Link
                            to={`/admin/daerah/panel/putusan/${putusan.id}/edit`}
                            className="rounded bg-sky-600 px-3 py-1.5 text-[10px] font-semibold text-white hover:bg-sky-700 transition-colors"
                            title="Edit putusan"
                          >
                            Edit
                          </Link>
                          <button
                            onClick={() => handleDelete(putusan.id, putusan.nomor)}
                            className="rounded bg-red-600 px-3 py-1.5 text-[10px] font-semibold text-white hover:bg-red-700 transition-colors"
                            title="Hapus putusan"
                          >
                            Hapus
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {pagination.pages > 1 && (
            <div className="border-t bg-slate-50 px-4 py-3 flex items-center justify-between">
              <div className="text-xs text-slate-600">
                Menampilkan {((currentPage - 1) * pagination.limit) + 1} - {Math.min(currentPage * pagination.limit, pagination.total)} dari {pagination.total} data
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="px-3 py-1.5 text-xs font-medium border rounded hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-slate-50 transition-colors"
                >
                  ← Sebelumnya
                </button>
                <div className="flex items-center gap-1">
                  {[...Array(Math.min(5, pagination.pages))].map((_, i) => {
                    let pageNum;
                    if (pagination.pages <= 5) {
                      pageNum = i + 1;
                    } else if (currentPage <= 3) {
                      pageNum = i + 1;
                    } else if (currentPage >= pagination.pages - 2) {
                      pageNum = pagination.pages - 4 + i;
                    } else {
                      pageNum = currentPage - 2 + i;
                    }
                    
                    return (
                      <button
                        key={pageNum}
                        onClick={() => setCurrentPage(pageNum)}
                        className={`px-3 py-1.5 text-xs font-medium border rounded transition-colors ${
                          currentPage === pageNum 
                            ? 'bg-sky-600 text-white border-sky-600' 
                            : 'hover:bg-white'
                        }`}
                      >
                        {pageNum}
                      </button>
                    );
                  })}
                </div>
                <button
                  onClick={() => setCurrentPage(p => Math.min(pagination.pages, p + 1))}
                  disabled={currentPage === pagination.pages}
                  className="px-3 py-1.5 text-xs font-medium border rounded hover:bg-white disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:bg-slate-50 transition-colors"
                >
                  Selanjutnya →
                </button>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

export default RegionDecisionsList;
