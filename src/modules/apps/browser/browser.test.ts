import { describe, expect, it } from 'vitest';
import { HOME, isOwnSite, isThisSite, normalize, onThisOrigin, searchHits, searchQuery } from './browser-url';

describe('navigator address bar', () => {
  it('normalizes what is typed', () => {
    expect(normalize('')).toBe(HOME);
    expect(normalize(undefined)).toBe(HOME);
    expect(normalize(' Старт ')).toBe(HOME);
    expect(normalize('ABOUT:Blank')).toBe('about:blank');
    expect(normalize('https://example.com/x')).toBe('https://example.com/x');
    expect(normalize('wax.donya.dev/a')).toBe('https://wax.donya.dev/a');
    expect(normalize('vue jobs')).toBe('about:search?q=vue%20jobs');
  });
  it('reads the query of a search address, even a malformed one', () => {
    expect(searchQuery(normalize('vue jobs'))).toBe('vue jobs');
    expect(searchQuery(normalize('c++ & 100%'))).toBe('c++ & 100%');
    expect(searchQuery('about:search?q=%')).toBe('%');
    expect(searchQuery('about:search?q=%E0%A4%A')).not.toBe('');
    expect(searchQuery('about:search?q=')).toBe('');
    expect(searchQuery('about:search')).toBe('');
    expect(searchQuery('about:search?x=1')).toBe('');
  });
  it('opens only my own sites inside', () => {
    expect(isOwnSite('https://donya.dev')).toBe(true);
    expect(isOwnSite('https://wax.donya.dev/?lang=ru')).toBe(true);
    expect(isOwnSite('http://donya.dev')).toBe(false);
    expect(isOwnSite('https://donya.dev.evil.com')).toBe(false);
    expect(isThisSite('https://donya.dev')).toBe(true);
    expect(isThisSite('https://www.donya.dev/#resume')).toBe(true);
    expect(isThisSite('https://wax.donya.dev/')).toBe(false);
    expect(isThisSite('https://donya.dev.evil.com')).toBe(false);
    // a project kept as a folder of the site is a page of its own, not the room
    expect(isThisSite('https://donya.dev/offgrid/')).toBe(false);
    expect(isThisSite('https://donya.dev/offgridx')).toBe(true);
    expect(isThisSite('https://donya.dev/resume')).toBe(true);
    expect(isOwnSite('https://donya.dev/offgrid/')).toBe(true);
    expect(onThisOrigin('https://donya.dev/offgrid/')).toBe('/offgrid/');
    expect(onThisOrigin('https://donya.dev')).toBe('/');
    expect(onThisOrigin('https://wax.donya.dev/?lang=en')).toBe('https://wax.donya.dev/?lang=en');
  });
  it('searches apps by alias and projects by name and stack', () => {
    expect(searchHits('mines')).toEqual(['minesweeper']);
    expect(searchHits('django')).toEqual(['project:verifikat', 'project:kompy']);
    expect(searchHits('three.js')).toEqual(['project:wax']);
    expect(searchHits('')).toEqual([]);
  });
});
