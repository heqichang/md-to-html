const fs = require('fs');
const path = require('path');

const lightTheme = `
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;
  line-height: 1.7;
  color: #24292e;
  background-color: #ffffff;
  max-width: 900px;
  margin: 0 auto;
  padding: 40px 20px;
}

h1, h2, h3, h4, h5, h6 {
  margin-top: 24px;
  margin-bottom: 16px;
  font-weight: 600;
  line-height: 1.25;
}

h1 {
  font-size: 2em;
  padding-bottom: 10px;
  border-bottom: 1px solid #eaecef;
}

h2 {
  font-size: 1.5em;
  padding-bottom: 6px;
  border-bottom: 1px solid #eaecef;
}

h3 {
  font-size: 1.25em;
}

h4 {
  font-size: 1em;
}

h5 {
  font-size: 0.875em;
}

h6 {
  font-size: 0.85em;
  color: #6a737d;
}

p {
  margin-top: 16px;
  margin-bottom: 16px;
}

strong {
  font-weight: 600;
}

em {
  font-style: italic;
}

del {
  color: #6a737d;
  text-decoration: line-through;
}

a {
  color: #0366d6;
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
}

img {
  max-width: 100%;
  height: auto;
  display: block;
  margin: 16px 0;
  border-radius: 4px;
}

hr {
  height: 1px;
  padding: 0;
  margin: 24px 0;
  background-color: #e1e4e8;
  border: 0;
}

ul, ol {
  margin-top: 16px;
  margin-bottom: 16px;
  padding-left: 2em;
}

ul ul, ul ol, ol ul, ol ol {
  margin-top: 8px;
  margin-bottom: 8px;
}

li {
  margin-top: 4px;
}

li > p {
  margin-top: 8px;
  margin-bottom: 8px;
}

blockquote {
  margin: 16px 0;
  padding: 0 1em;
  color: #6a737d;
  border-left: 4px solid #dfe2e5;
  background-color: #f6f8fa;
  padding: 12px 16px;
  border-radius: 0 4px 4px 0;
}

blockquote p {
  margin: 0;
}

code {
  font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace;
  font-size: 85%;
  background-color: rgba(27, 31, 35, 0.05);
  padding: 2px 6px;
  border-radius: 3px;
}

pre {
  margin: 16px 0;
  background-color: #f6f8fa;
  border-radius: 6px;
  padding: 16px;
  overflow-x: auto;
}

pre code {
  background-color: transparent;
  padding: 0;
  font-size: 85%;
  line-height: 1.5;
}

table {
  border-collapse: collapse;
  width: 100%;
  margin: 16px 0;
  display: block;
  overflow-x: auto;
}

table th,
table td {
  padding: 8px 16px;
  border: 1px solid #dfe2e5;
}

table th {
  background-color: #f6f8fa;
  font-weight: 600;
}

table tr:nth-child(2n) {
  background-color: #f6f8fa;
}

.hljs {
  background: #f6f8fa !important;
  padding: 0 !important;
}
`;

const darkTheme = `
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;
  line-height: 1.7;
  color: #c9d1d9;
  background-color: #0d1117;
  max-width: 900px;
  margin: 0 auto;
  padding: 40px 20px;
}

h1, h2, h3, h4, h5, h6 {
  margin-top: 24px;
  margin-bottom: 16px;
  font-weight: 600;
  line-height: 1.25;
  color: #f0f6fc;
}

h1 {
  font-size: 2em;
  padding-bottom: 10px;
  border-bottom: 1px solid #30363d;
}

h2 {
  font-size: 1.5em;
  padding-bottom: 6px;
  border-bottom: 1px solid #30363d;
}

h3 {
  font-size: 1.25em;
}

h4 {
  font-size: 1em;
}

h5 {
  font-size: 0.875em;
}

h6 {
  font-size: 0.85em;
  color: #8b949e;
}

p {
  margin-top: 16px;
  margin-bottom: 16px;
}

strong {
  font-weight: 600;
  color: #f0f6fc;
}

em {
  font-style: italic;
}

del {
  color: #8b949e;
  text-decoration: line-through;
}

a {
  color: #58a6ff;
  text-decoration: none;
}

a:hover {
  text-decoration: underline;
}

img {
  max-width: 100%;
  height: auto;
  display: block;
  margin: 16px 0;
  border-radius: 4px;
}

hr {
  height: 1px;
  padding: 0;
  margin: 24px 0;
  background-color: #30363d;
  border: 0;
}

ul, ol {
  margin-top: 16px;
  margin-bottom: 16px;
  padding-left: 2em;
}

ul ul, ul ol, ol ul, ol ol {
  margin-top: 8px;
  margin-bottom: 8px;
}

li {
  margin-top: 4px;
}

li > p {
  margin-top: 8px;
  margin-bottom: 8px;
}

blockquote {
  margin: 16px 0;
  padding: 0 1em;
  color: #8b949e;
  border-left: 4px solid #30363d;
  background-color: #161b22;
  padding: 12px 16px;
  border-radius: 0 4px 4px 0;
}

blockquote p {
  margin: 0;
}

code {
  font-family: 'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, monospace;
  font-size: 85%;
  background-color: rgba(110, 118, 129, 0.4);
  padding: 2px 6px;
  border-radius: 3px;
  color: #f0f6fc;
}

pre {
  margin: 16px 0;
  background-color: #161b22;
  border-radius: 6px;
  padding: 16px;
  overflow-x: auto;
}

pre code {
  background-color: transparent;
  padding: 0;
  font-size: 85%;
  line-height: 1.5;
  color: #c9d1d9;
}

table {
  border-collapse: collapse;
  width: 100%;
  margin: 16px 0;
  display: block;
  overflow-x: auto;
}

table th,
table td {
  padding: 8px 16px;
  border: 1px solid #30363d;
}

table th {
  background-color: #161b22;
  font-weight: 600;
  color: #f0f6fc;
}

table tr:nth-child(2n) {
  background-color: #161b22;
}

.hljs {
  background: #161b22 !important;
  padding: 0 !important;
}
`;

function getHighlightCSS(theme) {
  const stylesDir = path.join(__dirname, '..', 'node_modules', 'highlight.js', 'styles');
  const cssFile = theme === 'dark' ? 'github-dark.css' : 'github.css';
  const cssPath = path.join(stylesDir, cssFile);
  return fs.readFileSync(cssPath, 'utf-8');
}

function getTheme(theme) {
  if (theme === 'dark') {
    return darkTheme + getHighlightCSS('dark');
  }
  return lightTheme + getHighlightCSS('light');
}

module.exports = { getTheme };
