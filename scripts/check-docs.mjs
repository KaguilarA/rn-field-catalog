import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import ts from 'typescript';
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
const missing = [];
for (const file of [...sources('src'), 'App.tsx']) {
  const text = fs.readFileSync(file, 'utf8'),
    sf = ts.createSourceFile(
      file,
      text,
      ts.ScriptTarget.Latest,
      true,
      file.endsWith('x') ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
    );
  for (const st of sf.statements) {
    if (!st.modifiers?.some((m) => m.kind === ts.SyntaxKind.ExportKeyword)) continue;
    if (
      !ts.isFunctionDeclaration(st) &&
      !ts.isInterfaceDeclaration(st) &&
      !ts.isTypeAliasDeclaration(st) &&
      !ts.isVariableStatement(st)
    )
      continue;
    if (!ts.getJSDocCommentsAndTags(st).length)
      missing.push(
        file + ': ' + (st.name?.text ?? st.declarationList?.declarations[0]?.name.getText(sf)),
      );
  }
}
assert.deepEqual(
  missing,
  [],
  'Document exported contracts and operations using English multiline TSDoc',
);
console.log('Public declaration documentation verified.');
