import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';

const root = process.cwd();
function sources(dir) {
  return fs
    .readdirSync(dir, { withFileTypes: true })
    .flatMap((entry) =>
      entry.isDirectory()
        ? sources(path.join(dir, entry.name))
        : /\.tsx?$/.test(entry.name)
          ? [path.join(dir, entry.name)]
          : [],
    );
}
function parse(file) {
  return ts.createSourceFile(
    file,
    fs.readFileSync(file, 'utf8'),
    ts.ScriptTarget.Latest,
    true,
    file.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  );
}
function resolve(file, module) {
  const base = path.resolve(path.dirname(file), module);
  return [base, base + '.ts', base + '.tsx'].find(
    (p) => fs.existsSync(p) && fs.statSync(p).isFile(),
  );
}
const visited = new Set();
function initialGraph(file) {
  if (visited.has(file)) return;
  visited.add(file);
  const sf = parse(file);
  for (const statement of sf.statements) {
    if (
      !ts.isImportDeclaration(statement) ||
      !statement.moduleSpecifier.text.startsWith('.') ||
      statement.importClause?.isTypeOnly
    )
      continue;
    const bindings = statement.importClause?.namedBindings;
    if (
      bindings &&
      ts.isNamedImports(bindings) &&
      !statement.importClause.name &&
      bindings.elements.every((e) => e.isTypeOnly)
    )
      continue;
    const target = resolve(file, statement.moduleSpecifier.text);
    assert.ok(target, 'Missing local import ' + statement.moduleSpecifier.text);
    initialGraph(target);
  }
}
initialGraph(path.join(root, 'App.tsx'));
assert.ok(
  [...visited].every((file) => !file.includes(path.sep + 'screens' + path.sep)),
  'Screens must stay behind the module-level lazy boundary',
);
const app = fs.readFileSync('App.tsx', 'utf8');
assert.ok(
  app.split('\n').filter((line) => line.trim()).length <= 45,
  'App.tsx must remain composition-only',
);
assert.ok(
  !/useState|useEffect|AsyncStorage|fetch\(/.test(app),
  'App.tsx must not own feature state or I/O',
);
for (const file of sources(path.join(root, 'src'))) {
  const sf = parse(file),
    relative = path.relative(root, file).replaceAll('\\', '/');
  if (relative.startsWith('src/screens/'))
    assert.ok(
      sf.statements.some(
        (s) =>
          ts.isFunctionDeclaration(s) &&
          s.modifiers?.some((m) => m.kind === ts.SyntaxKind.DefaultKeyword),
      ),
      'Feature screens need their own default-exported module: ' + relative,
    );
  if (relative.startsWith('src/contracts/'))
    assert.ok(
      sf.statements.filter((s) => ts.isInterfaceDeclaration(s) || ts.isTypeAliasDeclaration(s))
        .length <= 1,
      'One named contract per file: ' + relative,
    );
  if (relative.startsWith('src/components/') || relative.startsWith('src/screens/')) {
    for (const statement of sf.statements)
      if (ts.isImportDeclaration(statement))
        assert.ok(
          !/@react-native-async-storage|services\/storage|\/api\//.test(
            statement.moduleSpecifier.text,
          ),
          'Presentation must not own external I/O: ' + relative,
        );
  }
  if (relative.startsWith('src/services/') && !relative.startsWith('src/services/storage/'))
    for (const statement of sf.statements)
      if (ts.isImportDeclaration(statement))
        assert.ok(
          statement.moduleSpecifier.text !== 'react-native',
          'Business services must stay independent of native rendering: ' + relative,
        );
}
console.log(
  'Architecture verified: deferred screen, feature owners, isolated I/O and individual contracts.',
);
