import { createRequire } from 'node:module';
import { mkdir } from 'node:fs/promises';
import { spawnSync } from 'node:child_process';
const require=createRequire(import.meta.url);const viteRequire=createRequire(require.resolve('vite/package.json'));const {build}=viteRequire('esbuild');
await mkdir('outputs',{recursive:true});await build({entryPoints:['tests/cms.test.ts'],bundle:true,platform:'node',format:'esm',outfile:'outputs/cms-tests.mjs'});
const r=spawnSync(process.execPath,['outputs/cms-tests.mjs'],{stdio:'inherit'});process.exit(r.status||0);
