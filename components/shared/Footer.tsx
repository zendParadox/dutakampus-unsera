export default function Footer() {
  return (
    <footer className="bg-slate-900 py-12 text-slate-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid gap-8 md:grid-cols-3">
          <div>
            <h3 className="mb-4 font-serif text-lg font-bold text-amber-500">
              Duta Kampus UNSERA
            </h3>
            <p className="text-sm text-slate-400">
              Wadah pengembangan karakter dan prestasi mahasiswa Universitas Serang Raya.
              Menjadi inspirasi bagi sesama.
            </p>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-200">
              Tautan Cepat
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <a href="#" className="hover:text-amber-500">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-500">
                  Tentang Kami
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-amber-500">
                  Hubungi Kami
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-200">
              Kontak
            </h4>
            <p className="text-sm text-slate-400">
              Universitas Serang Raya
              <br />
              Jl. Raya Cilegon No.KM. 5
              <br />
              Kota Serang, Banten
            </p>
          </div>
        </div>
        <div className="mt-8 border-t border-slate-800 pt-8 text-center text-xs text-slate-500">
          &copy; {new Date().getFullYear()} Duta Kampus UNSERA. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
