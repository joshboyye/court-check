import { describe, it, afterEach } from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import React from 'react';
import { createRoot } from 'react-dom/client';
import { act } from 'react-dom/test-utils';
import App from '../.test-dist/App.js';

const dom = new JSDOM('<!doctype html><div id="root"></div>');
globalThis.window = dom.window;
globalThis.document = dom.window.document;
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
let root;
const button = text => [...document.querySelectorAll('button')].find(element => element.textContent.includes(text));
function mount() { root = createRoot(document.getElementById('root')); act(() => root.render(React.createElement(App))); }
function click(text) { act(() => button(text).click()); }
function share(label) { return document.querySelector(`[aria-label="${label} share"]`).getAttribute('aria-valuenow'); }
afterEach(() => { act(() => root.unmount()); });

describe('Court Check feedback', () => {
  it('starts empty and hides statistics until the first vote', () => {
    mount();
    assert.match(document.body.textContent, /No data collected yet/);
    assert.equal(document.querySelector('.metric-number'), null);
    assert.equal(button('Reset votes').disabled, true);
  });

  it('tracks all categories, percentages, average, ties, and reset', () => {
    mount();
    click('Love it'); click('Love it'); click('It’s okay'); click('Needs work');
    assert.doesNotMatch(document.body.textContent, /No data collected yet/);
    assert.equal(document.querySelector('.metric-number').textContent, '4');
    assert.equal(share('Love it'), '50');
    assert.equal(share('It’s okay'), '25');
    assert.equal(share('Needs work'), '25');
    assert.match(document.querySelector('.rating-strip').textContent, /2.25/);
    assert.match(document.querySelector('.court-verdict').textContent, /Love it/);
    click('Needs work');
    assert.match(document.querySelector('.court-verdict').textContent, /tied/);
    click('Reset votes');
    assert.match(document.body.textContent, /No data collected yet/);
    assert.equal(document.querySelector('.metric-number'), null);
    assert.equal(button('Reset votes').disabled, true);
  });

  it('uses the latest state during a rapid batch of clicks', () => {
    mount();
    act(() => { for (let i = 0; i < 12; i++) button('Love it').click(); });
    assert.equal(document.querySelector('.metric-number').textContent, '12');
    assert.equal(share('Love it'), '100');
    assert.match(document.querySelector('.rating-strip').textContent, /3.00/);
  });
});
