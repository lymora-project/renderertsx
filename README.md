# Remotion render via GitHub Actions

Upload file Remotion ke repo ini, GitHub merendernya jadi MP4 dengan Remotion asli.

## Setup pertama (bisa dari HP)
1. Buat repo baru di GitHub.
2. Add file > Upload files: pilih package.json, tsconfig.json, remotion.config.ts, index.ts, Root.tsx, KineticTypography.tsx. Commit.
3. Add file > Create new file. Nama file: `.github/workflows/render.yml` (garis miring membuat folder otomatis). Tempel isi render.yml. Commit.
4. Buka tab Actions > Render video. Tunggu centang hijau.
5. Ambil hasilnya di tab Releases (file .mp4 langsung) atau di bagian Artifacts pada halaman run.

## Render ulang
- Upload file dengan nama sama (menimpa) lalu commit. Render jalan otomatis.
- Komposisi lain: Actions > Render video > Run workflow > isi ID composition (id di Root.tsx).
- Proyek dengan folder src/: workflow memakai src/index.ts bila ada.
