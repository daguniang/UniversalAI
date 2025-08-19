import { workspace } from 'vscode';

const configState = {
  get proxyPort() {
    return getConfig('universalai.proxyPort') as number;
  },
  get scale() {
    return getConfig('universalai.scale') as number;
  },
};

function getConfig(key: string) {
  return workspace.getConfiguration().get(key);
}

export { configState };
