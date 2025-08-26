// src/mocks/browser.ts
import { setupWorker } from 'msw/browser';  // <-- v2 path
import { handlers } from './handlers';

export const worker = setupWorker(...handlers);

