import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const html=await readFile(new URL('./index.html',import.meta.url),'utf8');
const css=await readFile(new URL('./styles.css',import.meta.url),'utf8');
const js=await readFile(new URL('./app.js',import.meta.url),'utf8');

test('semantic page landmarks and skip link',()=>{
 assert.match(html,/<header\b/);assert.match(html,/<main\b/);assert.match(html,/<footer\b/);assert.match(html,/class="skip-link"/);
});
test('mobile navigation exposes state and control relationship',()=>{
 assert.match(html,/aria-expanded="false"/);assert.match(html,/aria-controls="primary-nav"/);assert.match(js,/classList\.toggle\('is-open'/);
});
test('care search labels inputs and announces demo boundary',()=>{
 assert.match(html,/id="specialty-select"/);assert.match(html,/aria-live="polite"/);assert.match(js,/No appointment or patient data is submitted/);
});
test('responsive and appearance styles are present',()=>{
 assert.match(css,/body\.dark/);assert.match(css,/@media\(max-width:720px\)/);assert.match(css,/@media\(max-width:420px\)/);assert.match(css,/prefers-reduced-motion:reduce/);
});
test('specialty cards preselect the matching search option',()=>{
 assert.match(html,/data-specialty="Cardiology"/);assert.match(js,/specialtySelect\.value=card\.dataset\.specialty/);
});
