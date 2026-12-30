import { describe, it, expect, beforeEach } from 'vitest';
import {
  getRecentVideos,
  saveRecentVideo,
  removeRecentVideo,
  clearRecentVideos,
} from '../src/utils/storage';

// Use a real localStorage mock via jsdom
beforeEach(() => {
  localStorage.clear();
});

describe('storage', () => {
  it('starts empty', () => {
    expect(getRecentVideos()).toEqual([]);
  });

  it('saves and retrieves a video', () => {
    const list = saveRecentVideo({
      videoId: 'abc12345678',
      title: 'Test Video',
      thumbnailUrl: 'https://example.com/t.jpg',
    });
    expect(list).toHaveLength(1);
    expect(list[0].videoId).toBe('abc12345678');
    expect(list[0].title).toBe('Test Video');
    expect(getRecentVideos()).toHaveLength(1);
  });

  it('deduplicates and moves to top', () => {
    saveRecentVideo({ videoId: 'aaa11111111', title: 'A', thumbnailUrl: '' });
    saveRecentVideo({ videoId: 'bbb22222222', title: 'B', thumbnailUrl: '' });
    const list = saveRecentVideo({ videoId: 'aaa11111111', title: 'A updated', thumbnailUrl: '' });
    expect(list).toHaveLength(2);
    expect(list[0].videoId).toBe('aaa11111111');
    expect(list[0].title).toBe('A updated');
  });

  it('enforces max 20 entries', () => {
    for (let i = 0; i < 25; i++) {
      const id = `id${i.toString().padStart(9, '0')}`;
      saveRecentVideo({ videoId: id, title: `V${i}`, thumbnailUrl: '' });
    }
    expect(getRecentVideos()).toHaveLength(20);
  });

  it('removes individual entries', () => {
    saveRecentVideo({ videoId: 'xxx11111111', title: 'X', thumbnailUrl: '' });
    saveRecentVideo({ videoId: 'yyy22222222', title: 'Y', thumbnailUrl: '' });
    const list = removeRecentVideo('xxx11111111');
    expect(list).toHaveLength(1);
    expect(list[0].videoId).toBe('yyy22222222');
  });

  it('clears all', () => {
    saveRecentVideo({ videoId: 'zzz33333333', title: 'Z', thumbnailUrl: '' });
    clearRecentVideos();
    expect(getRecentVideos()).toEqual([]);
  });
});
