import { SplitFactory } from '@splitsoftware/splitio';

const SDK_KEY = import.meta.env.VITE_SPLIT_SDK_KEY || '';
if (!SDK_KEY) {
  console.error('VITE_SPLIT_SDK_KEY is not set');
}

let _client = null;

export function getSplitClient(userKey = 'anonymous', attributes?: Record<string, any>) {
  if (_client) {
    if (attributes) _client.setAttributes(attributes);
    return _client;
  }

  const factory = SplitFactory({
    core: {
      authorizationKey: SDK_KEY,
      key: userKey,
    },
    streamingEnabled: true,
    debug: true,
  });

  _client = factory.client();

  if (attributes) {
    _client.setAttributes(attributes);
  }

  return _client;
}

