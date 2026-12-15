/** 打包服务端入口，插件在安装后仍从入口文件旁定位静态资源。 */
const { buildSync } = require('esbuild');
const { main, aigameassistant } = require('../package.json');

buildSync({
  absWorkingDir: require('node:path').resolve(__dirname, '..'),
  entryPoints: [aigameassistant.source], outfile: main,
  bundle: true, platform: 'node', target: 'node26', format: 'cjs', packages: 'external',
  define: { 'import.meta.url': 'pluginUrl' },
  banner: { js: "const pluginUrl = require('node:url').pathToFileURL(__filename).href;" },
});
