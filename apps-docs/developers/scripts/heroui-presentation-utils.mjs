import { readFile } from 'node:fs/promises'
import vm from 'node:vm'
import ts from 'typescript'

export const readTypeScriptConstant = async (file, name) => {
  const source = ts.createSourceFile(
    file,
    await readFile(file, 'utf8'),
    ts.ScriptTarget.Latest,
    true
  )
  const declaration = source.statements
    .filter(ts.isVariableStatement)
    .flatMap(statement => [...statement.declarationList.declarations])
    .find(item => item.name.getText(source) === name)
  if (!declaration?.initializer) throw new Error(`Missing ${name} in ${file}`)
  const exports = {}
  vm.runInNewContext(
    ts.transpileModule(
      `export const value = ${declaration.initializer.getText(source)}`,
      { compilerOptions: { module: ts.ModuleKind.CommonJS } }
    ).outputText,
    { exports }
  )
  return exports.value
}

export const makeHeroUiGalleryGroups = (categoryOrder, components, platform) =>
  categoryOrder
    .filter(key => components[platform][key])
    .map(key => ({
      category: key
        .split('-')
        .map(word => word[0].toUpperCase() + word.slice(1))
        .join(' '),
      components: components[platform][key].map(name => `(${key})/${name}`)
    }))
