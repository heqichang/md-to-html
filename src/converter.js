const MarkdownIt = require('markdown-it');
const hljs = require('highlight.js');
const { getTheme } = require('./themes');

function createMarkdownParser() {
  const md = new MarkdownIt({
    html: true,
    linkify: true,
    typographer: true,
    breaks: false,
    highlight: function (str, lang) {
      if (lang && hljs.getLanguage(lang)) {
        try {
          return '<pre><code class="hljs language-' + lang + '">' +
                 hljs.highlight(str, { language: lang, ignoreIllegals: true }).value +
                 '</code></pre>';
        } catch (__) {}
      }
      return '<pre><code class="hljs">' + md.utils.escapeHtml(str) + '</code></pre>';
    }
  });

  md.use(require('markdown-it-sub'));
  md.use(require('markdown-it-task-lists'));

  const defaultRender = md.renderer.rules.image || function(tokens, idx, options, env, self) {
    return self.renderToken(tokens, idx, options);
  };

  md.renderer.rules.image = function(tokens, idx, options, env, self) {
    const token = tokens[idx];
    const alt = token.content || '';
    const src = token.attrGet('src') || '';
    const title = token.attrGet('title') || '';
    
    let imgTag = `<img src="${src}" alt="${alt}"`;
    if (title) {
      imgTag += ` title="${title}"`;
    }
    imgTag += ' loading="lazy">';
    
    return imgTag;
  };

  return md;
}

function buildHTML(content, title, theme) {
  const css = getTheme(theme);
  
  return `<!DOCTYPE html>
<html lang="zh-CN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${title}</title>
  <style>
${css}
  </style>
</head>
<body>
${content}
</body>
</html>`;
}

function extractTitle(markdown) {
  const lines = markdown.split('\n');
  for (const line of lines) {
    if (line.startsWith('# ')) {
      return line.substring(2).trim();
    }
  }
  return 'Markdown Document';
}

function convert(markdown, options = {}) {
  const theme = options.theme || 'light';
  
  if (theme !== 'light' && theme !== 'dark') {
    throw new Error(`Invalid theme '${theme}'. Must be 'light' or 'dark'.`);
  }

  const md = createMarkdownParser();
  const content = md.render(markdown);
  const title = extractTitle(markdown);
  
  return buildHTML(content, title, theme);
}

module.exports = { convert };
