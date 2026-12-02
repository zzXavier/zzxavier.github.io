import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';

const dist = new URL('../dist/', import.meta.url);
const projects = [
  'few-step-diffusion-distillation',
  'kontext-watercolor-studio',
  'pokebattle',
  'product-background-editing',
];
const pages = [
  '/',
  '/publications/',
  '/publication/mfilter-accv-2026/',
  '/projects/',
  '/awards/',
  '/cv/',
  '/sitemap/',
  ...projects.map((slug) => `/projects/${slug}/`),
];

function readPage(path) {
  const file = new URL(path.slice(1) + 'index.html', dist);
  assert.ok(existsSync(file), `Missing built page ${path}`);
  return readFileSync(file, 'utf8');
}

for (const path of pages) {
  const chinese = `/zh${path}`;
  for (const [current, alternate, language] of [
    [path, chinese, 'en'],
    [chinese, path, 'zh-CN'],
  ]) {
    const html = readPage(current);
    assert.ok(html.includes(`<html lang="${language}"`), `Wrong document language on ${current}`);

    const switchLink = html.match(/<a\b[^>]*\bdata-language-switch\b[^>]*>/)?.[0];
    assert.ok(switchLink?.includes(`href="${alternate}"`), `Wrong language link on ${current}`);

    for (const [, href] of html.matchAll(/\b(?:href|src)="(\/(?!\/)[^"]*)"/g)) {
      const path = href.split(/[?#]/, 1)[0];
      const file = path.slice(1) + (path.endsWith('/') ? 'index.html' : '');
      assert.ok(existsSync(new URL(file, dist)), `Broken local link ${href} on ${current}`);
    }
  }
}

for (const prefix of ['', 'zh/']) {
  const directory = new URL(`${prefix}projects/`, dist);
  const slugs = readdirSync(directory, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .sort();
  assert.deepEqual(slugs, projects, `Unexpected projects published under /${prefix}projects/`);

  const home = readPage(`/${prefix}`);
  const isChinese = prefix === 'zh/';
  const displayName = isChinese ? '张志雄' : 'Xavier Zhang';
  const paperUrl = 'https://arxiv.org/abs/2611.37076';
  assert.ok(home.includes(`<title>${displayName}</title>`));
  assert.ok(home.includes(isChinese ? '一个计算机本科生' : 'CST undergraduate'));
  for (const route of ['publications/', 'publication/mfilter-accv-2026/']) {
    assert.ok(readPage(`/${prefix}${route}`).includes(`href="${paperUrl}"`));
  }
  assert.ok(home.includes('ISTP'), `Missing homepage MBTI in /${prefix}`);
  const profile = home.indexOf('id="profile"');
  const introStart = home.indexOf('id="intro"');
  const selected = home.indexOf('id="selected-projects"');
  const updates = home.indexOf('id="recent-updates"');
  assert.ok(profile >= 0 && profile < introStart && introStart < selected && selected < updates);
  const intro = home.slice(introStart).split('</article>')[0];
  assert.ok(intro.includes(displayName));
  assert.ok(intro.includes(isChinese ? '北师香港浸会大学' : 'Beijing Normal-Hong Kong Baptist University'));
  assert.ok(intro.includes(isChinese ? '一步图像编辑' : 'one-step image editing'));
  assert.doesNotMatch(intro, /MFilter|ACCV|arXiv|共同一作|co-first author/i);
  const recent = home.slice(updates).split('</article>')[0];
  const dates = [...recent.matchAll(/<time\b[^>]*datetime="([\d-]+)"/g)].map((match) => match[1]);
  assert.equal(dates.length, 3, `Wrong number of homepage updates in /${prefix}`);
  assert.deepEqual(dates, dates.toSorted().reverse());
  if (dates.at(-1) <= '2026-11-27') {
    const paperUpdate = [...recent.matchAll(/<li\b[^>]*>([\s\S]*?)<\/li>/g)]
      .map((match) => match[1])
      .find((row) => row.includes(`href="${paperUrl}"`));
    assert.ok(paperUpdate?.includes('MFilter') && paperUpdate.includes('ACCV 2026') && paperUpdate.includes('2026-11-27'),
      'Recent updates must link the ACCV paper to its arXiv release');
  }
  const snapshot = JSON.parse(readFileSync(new URL('data/github-contributions.json', dist), 'utf8'));
  assert.equal(snapshot.login, 'zzXavier');
  const day = 86_400_000;
  const end = new Date(snapshot.syncedAt.slice(0, 10) + 'T00:00:00Z');
  const start = end.getTime() - (23 * 7 + end.getUTCDay()) * day;
  const cells = [...home.matchAll(/data-level="(\d)" data-date="([\d-]+)"[^>]*title="([^"]+)"/g)];
  assert.equal(cells.length, 162 + end.getUTCDay(), 'Wrong number of days in 24 calendar weeks');
  assert.equal(cells.length, snapshot.days.length);
  assert.ok(home.includes(`datetime="${snapshot.syncedAt}"`));
  cells.forEach(([, level, date, tooltip], i) => {
    assert.equal(date, new Date(start + i * day).toISOString().slice(0, 10));
    assert.deepEqual([date, Number(level)], [snapshot.days[i].date, snapshot.days[i].level]);
    assert.ok(tooltip.includes(` · ${snapshot.days[i].count} `));
  });

  const awardPages = ['awards/', 'cv/'].map((route) => readPage(`/${prefix}${route}`));
  for (const page of awardPages) {
    const groups = [...page.matchAll(/data-award-year="(\d{4})"[^>]*>([\s\S]*?)<\/section>/g)];
    assert.deepEqual(groups.map((group) => group[1]), ['2026', '2025', '2024']);
    assert.deepEqual(groups.map((group) => (group[2].match(/<li\b/g) ?? []).length), [3, 2, 3]);
    for (const [, year, entries] of groups) {
      assert.ok(entries.includes(`${year}–${Number(year) + 1}`));
      assert.equal((entries.match(/10,000(?:\s|&nbsp;)RMB/g) ?? []).length, 1);
    }
    assert.ok(groups[2][2].includes('GDCPC'));
    assert.ok(groups[2][2].includes(isChinese ? '数学建模大赛' : 'Mathematical Modeling Competition'));
  }
}

assert.ok(readPage('/awards/').includes('National Second Prize'));
assert.ok(readPage('/zh/awards/').includes('国赛二等奖'));
assert.ok(readPage('/zh/cv/').includes('研究经历'));
assert.ok(readPage('/zh/projects/product-background-editing/').includes('前景误差'));

for (const [alias, target] of [
  ['about/index.html', '/'],
  ['about.html', '/'],
  ['resume/index.html', '/cv/'],
  ['cv-json/index.html', '/cv/'],
  ['resume-json/index.html', '/cv/'],
]) {
  const file = new URL(alias, dist);
  assert.ok(existsSync(file), `Missing legacy alias ${alias}`);
  assert.ok(readFileSync(file, 'utf8').includes(`url=${target}"`), `Wrong target on ${alias}`);
}
assert.ok(existsSync(new URL('404.html', dist)), 'Missing GitHub Pages 404 page');
const sitemap = new URL('sitemap.xml', dist);
assert.ok(existsSync(sitemap), 'Missing legacy XML sitemap');
assert.match(readFileSync(sitemap, 'utf8'), /<loc>https:\/\/zzxavier\.github\.io\/sitemap-0\.xml<\/loc>/);
assert.ok(existsSync(new URL('sitemap-0.xml', dist)), 'Missing sitemap page list');

console.log(`Verified ${pages.length * 2} localized pages, project selection, legacy links, and homepage content.`);
