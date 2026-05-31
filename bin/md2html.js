#!/usr/bin/env node

const fs = require('fs');
const path = require('path');
const readline = require('readline');
const { Command } = require('commander');
const { convert } = require('../src/converter');

const program = new Command();

program
  .name('md2html')
  .description('Convert Markdown files to HTML with syntax highlighting')
  .version('1.0.0')
  .argument('<input>', 'input Markdown file path')
  .option('-o, --output <output>', 'output HTML file path')
  .option('--theme <theme>', 'theme: dark or light', 'light')
  .parse(process.argv);

const options = program.opts();
const inputPath = program.args[0];
const outputPath = options.output;
const theme = options.theme;

if (!fs.existsSync(inputPath)) {
  console.error(`Error: Input file '${inputPath}' does not exist.`);
  process.exit(1);
}

if (!fs.statSync(inputPath).isFile()) {
  console.error(`Error: '${inputPath}' is not a file.`);
  process.exit(1);
}

if (path.extname(inputPath).toLowerCase() !== '.md') {
  console.warn(`Warning: Input file '${inputPath}' does not have .md extension.`);
}

const finalOutputPath = outputPath || inputPath.replace(/\.md$/i, '.html');

async function checkOverwrite(filePath) {
  if (!fs.existsSync(filePath)) {
    return true;
  }

  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
  });

  return new Promise((resolve) => {
    rl.question(`Output file '${filePath}' already exists. Overwrite? (y/N): `, (answer) => {
      rl.close();
      resolve(answer.toLowerCase() === 'y' || answer.toLowerCase() === 'yes');
    });
  });
}

async function main() {
  const canWrite = await checkOverwrite(finalOutputPath);
  if (!canWrite) {
    console.log('Operation cancelled.');
    process.exit(0);
  }

  try {
    const markdown = fs.readFileSync(inputPath, 'utf-8');
    const html = convert(markdown, { theme });
    fs.writeFileSync(finalOutputPath, html, 'utf-8');
    console.log(`Successfully converted '${inputPath}' to '${finalOutputPath}'`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
}

main();
