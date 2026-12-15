import { fileURLToPath } from 'node:url';
import type { GamePlugin } from '@aigameassistant/sdk';

export const plugin: GamePlugin = {
  id: 'gi_helper',
  title: '原神',
  description: '原神 AI 助手正在开发中，敬请期待。',
  page: '/html/gi_helper.html',
  artwork: '/image/gi/logo.png',
  resourceRoot: fileURLToPath(new URL('../../../resources/', import.meta.url)),
  resources: ['/css/gi_helper.css', '/image/gi/sky.svg'],
  root: '/api/gi-helper',
  create() {
    // 当前只提供静态页面，预留的 API 前缀不处理任何操作。
    return {
      async handle() { return { statusCode: 404, headers: {}, body: '' }; },
      async stop() {},
    };
  },
};
