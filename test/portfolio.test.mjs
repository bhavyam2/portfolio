import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, statSync } from 'node:fs';
import { runInNewContext, Script } from 'node:vm';

const read = path => readFileSync(path, 'utf8');
const html = read('dist/index.html');
const css = read('dist/styles.css');

test('Vercel serves the folder containing the homepage', () => {
  const config = JSON.parse(read('vercel.json'));
  assert.equal(config.outputDirectory, 'dist');
  assert.match(html, /<h1>/);
});

test('local resources and navigation targets resolve', () => {
  const ids = Array.from(html.matchAll(/\bid="([^"]+)"/g), m => m[1]);
  assert.equal(new Set(ids).size, ids.length);
  const paths = [
    ...Array.from(html.matchAll(/(?:src|href)="([^"]+)"/g), m => m[1]),
    ...Array.from(css.matchAll(/url\(["']?([^"')]+)["']?\)/g), m => m[1])
  ];
  for (const path of paths) {
    if (/^(https:|mailto:)/.test(path)) continue;
    if (path.startsWith('#')) assert.ok(ids.includes(path.slice(1)), path);
    else assert.ok(statSync('dist/' + path).isFile(), path);
  }
});

test('content loads before interactions and scripts parse', () => {
  assert.match(html, /src="content.js" defer[\s\S]+src="main.js" defer/);
  new Script(read('dist/content.js') + '\n' + read('dist/main.js'));
});

test('projects have unique names and complete write-ups', () => {
  const { projects, photos } = runInNewContext(
    read('dist/content.js') + '\n;({ projects, photos })', {}, { timeout: 1000 }
  );
  assert.ok(projects.length >= 4);
  assert.equal(new Set(projects.map(p => p.name)).size, projects.length);
  for (const p of projects) {
    assert.ok(p.name && p.short && p.details.length && p.tags.length);
    if (p.repo) assert.match(p.repo, /^[\w.-]+\/[\w.-]+$/);
    for (const url of [p.live, p.demo, p.submission]) {
      if (url !== undefined) assert.equal(new URL(url).protocol, 'https:');
    }
  }
  for (const photo of photos) {
    assert.ok(photo.alt.trim());
    assert.ok(statSync('dist/' + photo.src).isFile());
  }
});

test('the experience index points to every role in reading order', () => {
  const anchors = Array.from(html.matchAll(/href="#(job-[\w-]+)"/g), m => m[1]);
  const roles = Array.from(html.matchAll(/<details id="(job-[\w-]+)"/g), m => m[1]);
  assert.ok(roles.length > 1);
  assert.deepEqual(anchors, roles);
  assert.match(html, /class="return-top [^"]+" href="#top"/);
});
