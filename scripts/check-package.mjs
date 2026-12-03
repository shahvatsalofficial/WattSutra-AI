// Fails if the npm tarball would ship something unintended, or if a dependency was added.
import { execSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const files = JSON.parse(execSync('npm pack --dry-run --json', { encoding: 'utf8' }))[0].files.map(f => f.path);
const PRIVATE_PATH = /(?:^|\/)(?:\.env[^/]*|\.npmrc|id_rsa[^/]*|steering\/|tests\/|\.claude\/|\.github\/)/;
const PRIVATE_TYPE = /\.(?:pem|key|tgz)$/;
const unwanted = files.filter(f => PRIVATE_PATH.test(f) || PRIVATE_TYPE.test(f));
const missing = ['package.json', 'LICENSE', 'NOTICE', 'README.md', 'packages/cli/index.mjs', 'packages/core/engine.mjs', 'fixtures/baseline.json'].filter(f => !files.includes(f));
const pkg = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8'));
const deps = Object.keys({ ...pkg.dependencies, ...pkg.devDependencies, ...pkg.optionalDependencies, ...pkg.peerDependencies });
if (unwanted.length || missing.length || deps.length) {
  console.error({ unwanted, missing, dependencies: deps });
  process.exit(1);
}
console.log(`package ok: ${files.length} files, 0 dependencies`);
