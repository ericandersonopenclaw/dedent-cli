#!/usr/bin/env bun
const input = await new Promise(r => {let d='';process.stdin.on('data',c=>d+=c).on('end',()=>r(d))});
const lines = input.split('\n');
const min = Math.min(...lines.filter(l => l).map(l => l.match(/^(\s*)/)[1].length));
console.log(lines.map(l => l.slice(min)).join('\n'));
