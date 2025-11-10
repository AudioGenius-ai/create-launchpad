#!/usr/bin/env node

import { exec } from 'child_process';
import { promisify } from 'util';
import fs from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const execAsync = promisify(exec);
const __dirname = path.dirname(fileURLToPath(import.meta.url));

const TEMPLATE_REPO = 'https://github.com/AudioGenius-ai/launchpad.git';

async function run(command, cwd = process.cwd()) {
  const { stdout, stderr } = await execAsync(command, { cwd });
  if (stderr && !stderr.includes('warning')) {
    console.error(stderr);
  }
  return stdout;
}

async function setupProject(projectName) {
  console.log('\n🚀 Creating new LaunchPad project:', projectName);
  
  const targetDir = path.resolve(process.cwd(), projectName);
  
  console.log('\n📦 Cloning template repository...');
  await run(`git clone ${TEMPLATE_REPO} ${projectName}`);
  
  console.log('\n🧹 Cleaning up git history...');
  await fs.rm(path.join(targetDir, '.git'), { recursive: true, force: true });
  await run('git init -b main', targetDir);

  console.log('\n📝 Updating project configuration...');
  const packageJsonPath = path.join(targetDir, 'package.json');
  const packageJson = JSON.parse(await fs.readFile(packageJsonPath, 'utf-8'));
  packageJson.name = projectName;
  await fs.writeFile(packageJsonPath, JSON.stringify(packageJson, null, 2));
  
  console.log('\n📦 Installing dependencies...');
  await run('pnpm install', targetDir);
  
  console.log('\n🎉 Project created successfully!');
  console.log('\nNext steps:');
  console.log(`  cd ${projectName}`);
  console.log('  cp .env.example .env');
  console.log('  # Configure your .env file');
  console.log('  pnpm dev');
  console.log('\n✨ Happy coding!\n');
}

const projectName = process.argv[2];

if (!projectName) {
  console.error('\n❌ Error: Please provide a project name');
  console.log('Usage: npx create-launchpad <project-name>\n');
  process.exit(1);
}

setupProject(projectName).catch((error) => {
  console.error('\n❌ Error:', error.message);
  process.exit(1);
});
