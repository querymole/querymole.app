// SPDX-License-Identifier: GPL-2.0-or-later
// The newest release of aurora/querymole, read when the site is built (no request from the visitor's browser). The
// site is rebuilt daily by .github/workflows/deploy.yml, so the download links name the current files within a day of
// a release.

const REPO = 'aurora/querymole';
const FALLBACK_VERSION = '1.0.0-beta.3';

export interface Download {
  label: string;
  detail: string;
  file: string;
  url: string;
}

export interface Release {
  version: string;
  tag: string;
  date: string | null;
  prerelease: boolean;
  pageUrl: string;
  windows: Download[];
  linux: Download[];
  checksums: string;
}

function build(version: string, date: string | null, prerelease: boolean): Release {
  const tag = `v${version}`;
  const base = `https://github.com/${REPO}/releases/download/${tag}`;
  const dl = (label: string, detail: string, file: string): Download => ({ label, detail, file, url: `${base}/${file}` });
  return {
    version,
    tag,
    date,
    prerelease,
    pageUrl: `https://github.com/${REPO}/releases/tag/${tag}`,
    windows: [
      dl('Installer', 'For the current user, no administrator rights; updates itself.', 'QueryMole-win-Setup.exe'),
      dl('Portable', 'Zip archive, unpack and run.', `QueryMole-${version}-win64.zip`),
    ],
    linux: [
      dl('AppImage', 'Updates itself. x86_64, glibc 2.34+.', 'QueryMole.AppImage'),
      dl('AppImage without updater', 'For package managers and locked-down machines.', `QueryMole-${version}-x86_64.AppImage`),
    ],
    checksums: `${base}/SHA256SUMS`,
  };
}

export async function latestRelease(): Promise<Release> {
  try {
    const headers: Record<string, string> = { Accept: 'application/vnd.github+json' };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const res = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=10`, { headers });
    if (!res.ok) throw new Error(`GitHub API: ${res.status}`);
    const list = (await res.json()) as Array<{ tag_name: string; draft: boolean; prerelease: boolean; published_at: string }>;
    const r = list.find((x) => !x.draft);
    if (!r) throw new Error('no release');
    return build(r.tag_name.replace(/^v/, ''), r.published_at, r.prerelease);
  } catch (err) {
    // offline build: fall back to the version known when this file was last edited
    console.warn(`release: ${err}; using ${FALLBACK_VERSION}`);
    return build(FALLBACK_VERSION, null, FALLBACK_VERSION.includes('-'));
  }
}
