import { useEffect, useMemo, useState } from 'react';
import { getSplitClient } from '../split';

type Result = {
  ready: boolean;
  treatment: string;
  config: Record<string, any> | null;
};

export function useSplitFlag(flagName: string) {
  const [ready, setReady] = useState(false);
  const [treatment, setTreatment] = useState('control');
  const [config, setConfig] = useState<Record<string, any> | null>(null);

  // Example: derive attributes from URL
  const attributes = useMemo(() => {
    const params = new URLSearchParams(window.location.search);
    return {
      product: params.get('product') || 'default_product',
      vertical: params.get('vertical') || 'default_vertical',
    };
  }, []);

  useEffect(() => {
    // Use a stable key (could be device id, user id, etc.)
    const key = 'dmartin-hydrogen';
    const client = getSplitClient(key, attributes);

    const update = () => {
      const res = client.getTreatmentWithConfig(flagName);
      setTreatment(res.treatment);
      try {
        setConfig(res.config ? JSON.parse(res.config) : null);
      } catch {
        setConfig(null);
      }
    };

    const onReady = () => {
      setReady(true);
      update();
    };
    const onUpdate = () => update();

    client.on(client.Event.SDK_READY, onReady);
    client.on(client.Event.SDK_UPDATE, onUpdate);

    // If it was already ready (e.g., hot reload), reflect immediately
    client.ready().then(onReady).catch(() => { /* noop */ });

    return () => {
      client.off(client.Event.SDK_READY, onReady);
      client.off(client.Event.SDK_UPDATE, onUpdate);
    };
  }, [flagName, attributes]);

  return { ready, treatment, config } as Result;
}

