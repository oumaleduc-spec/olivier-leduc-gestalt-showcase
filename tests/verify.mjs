import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';
import {fileURLToPath} from 'node:url';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const dst=path.join(root,'dist');
const pages=JSON.parse(fs.readFileSync(path.join(root,'content/pages.json'),'utf8'));
for(const p of pages){
 const dir=p.slug==='index'?dst:path.join(dst,p.slug);
 const html=fs.readFileSync(path.join(dir,'index.html'),'utf8');
 assert.match(html,/<meta name="robots" content="noindex,nofollow">/);
 assert.equal((html.match(/<h1>/g)||[]).length,1);
 assert.match(html,/<main id="main">/);
 assert.match(html,/aria-controls="navigation"/);
 assert.doesNotMatch(html,/<form\b|mailto:|tel:|https?:\/\//i);
 for(const [,url] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
  if(url.startsWith('#'))continue;
  const target=path.resolve(dir,decodeURIComponent(url));
  assert.ok(target===dst||target.startsWith(dst+path.sep),url);
  assert.ok(fs.existsSync(target),url+' missing');
  if(fs.statSync(target).isDirectory())assert.ok(fs.existsSync(path.join(target,'index.html')),url);
 }
}
console.log('Verified '+pages.length+' pages: internal links, assets, noindex, headings, navigation and no live contact actions.');
