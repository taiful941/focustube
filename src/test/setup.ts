
import { beforeEach, vi } from 'vitest';

const storage = new Map<string, string>();

const localStorageMock = {
  get length() {
    return storage.size;
  },
  clear: () => storage.clear(),
  getItem: (key: string) => storage.get(key) ?? null,
  setItem: (key: string, value: string) =>
    storage.set(String(key), String(value)),
  removeItem: (key: string) => storage.delete(key),
  key: (index: number) => Array.from(storage.keys())[index] ?? null,
};

vi.stubGlobal('localStorage', localStorageMock);

beforeEach(() => {
  localStorageMock.clear();
});
