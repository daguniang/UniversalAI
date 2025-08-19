import { workspace } from 'vscode';

const configState = {
  get proxyPort() {
    return getConfig('funnyai.proxyPort') as number;
  },
  get scale() {
    return getConfig('funnyai.scale') as number;
  },
};

function getConfig(key: string) {
  return workspace.getConfiguration().get(key);
}

export { configState };
