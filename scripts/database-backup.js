#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

require('dotenv').config();

const databaseHost = process.env.POSTGRES_HOST || 'localhost';
const databaseUser = process.env.POSTGRES_USERNAME || 'postgres';
const databaseName = process.env.POSTGRES_NAME || 'codebase';
const databasePassword = process.env.POSTGRES_PASSWORD || '112233';

const backupDir = 'backups';
const timestamp = new Date().toISOString().replace(/[:.]/g, '-').slice(0, 19);
const backupFilename = `${databaseName}_backup_${timestamp}.sql`;
const backupPath = path.join(backupDir, backupFilename);

try {
  if (!fs.existsSync(backupDir)) {
    fs.mkdirSync(backupDir, { recursive: true });
    console.info(`[SUCCESS] Created backup directory: ${backupDir}`);
  }

  process.env.PGPASSWORD = databasePassword;

  const command = `pg_dump -h ${databaseHost} -U ${databaseUser} -d ${databaseName} > ${backupPath}`;

  console.info('[RUNNING] Creating database backup...');
  console.info(`[RUNNING] Database: ${databaseName}`);
  console.info(`[RUNNING] Host: ${databaseHost}`);
  console.info(`[RUNNING] User: ${databaseUser}`);

  execSync(command, { stdio: 'inherit' });

  console.info('[SUCCESS] Backup created successfully!');
  console.info(`[SUCCESS] File: ${backupPath}`);
} catch (error) {
  console.error(`[FAILED] Backup failed: ${error.message}`);
  process.exit(1);
}
