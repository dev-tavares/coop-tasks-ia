import { readdir, readFile } from 'node:fs/promises'
import { dirname, extname, relative, resolve, sep } from 'node:path'

const sourceRoot = resolve('src')
const moduleRoot = resolve(sourceRoot, 'modules')
const sourceExtensions = new Set(['.ts', '.tsx', '.js', '.jsx'])
const entryNames = ['index.ts', 'index.tsx', 'index.js', 'index.jsx']
const files = []

async function visit(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = resolve(directory, entry.name)
    if (entry.isDirectory()) await visit(path)
    else if (sourceExtensions.has(extname(path))) files.push(path)
  }
}

await visit(sourceRoot)
const edges = new Map()
const errors = []

function resolveTarget(importer, specifier) {
  const base = resolve(dirname(importer), specifier)
  const candidates = [base, ...[...sourceExtensions].map((extension) => `${base}${extension}`), ...entryNames.map((name) => resolve(base, name))]
  return candidates.find((candidate) => files.includes(candidate)) ?? base
}

for (const file of files) {
  const relativeToModules = relative(moduleRoot, file)
  const importerInsideModule = !relativeToModules.startsWith(`..${sep}`) && relativeToModules !== '..'
  const sourceModule = importerInsideModule ? relativeToModules.split(sep)[0] : null
  const content = await readFile(file, 'utf8')
  const imports = [...content.matchAll(/(?:\bimport|\bexport)\s+(?:type\s+)?(?:[^'";]*?\s+from\s+)?['"]([^'"]+)['"]/g)]

  for (const [, specifier] of imports) {
    if (!specifier.startsWith('.')) continue
    const target = resolveTarget(file, specifier)
    const targetRelative = relative(moduleRoot, target)
    const targetInsideModule = !targetRelative.startsWith(`..${sep}`) && targetRelative !== '..'
    if (!targetInsideModule) continue
    const targetModule = targetRelative.split(sep)[0]
    if (!targetModule || targetModule === '..' || targetModule === sourceModule) continue

    const isModuleEntry = entryNames.some((name) => target === resolve(moduleRoot, targetModule, name))
      || target === resolve(moduleRoot, targetModule)
    if (!isModuleEntry) errors.push(`${relative(process.cwd(), file)} imports internal path ${specifier}; use ${targetModule}'s public index.`)
    if (sourceModule === 'shared') errors.push(`Shared cannot depend on domain module ${targetModule} (${relative(process.cwd(), file)}).`)
    if (sourceModule) {
      if (!edges.has(sourceModule)) edges.set(sourceModule, new Set())
      edges.get(sourceModule).add(targetModule)
    }
  }
}

const visiting = new Set()
const visited = new Set()
function visitModule(moduleName, path = []) {
  if (visiting.has(moduleName)) {
    errors.push(`Circular module dependency: ${[...path, moduleName].join(' -> ')}`)
    return
  }
  if (visited.has(moduleName)) return
  visiting.add(moduleName)
  for (const dependency of edges.get(moduleName) ?? []) visitModule(dependency, [...path, moduleName])
  visiting.delete(moduleName)
  visited.add(moduleName)
}

for (const moduleName of edges.keys()) visitModule(moduleName)

if (errors.length) {
  console.error(errors.map((error) => `- ${error}`).join('\n'))
  process.exitCode = 1
} else {
  console.log(`Module boundaries verified (${files.length} source files).`)
}
