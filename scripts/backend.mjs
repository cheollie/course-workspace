import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const root = fileURLToPath(new URL('../', import.meta.url));
const python = path.join(root, '.venv', process.platform === 'win32' ? 'Scripts/python.exe' : 'bin/python');
const args = process.argv[2] === 'test' ? ['-m','pytest','tests','-q'] : ['-m','uvicorn','app.main:app','--reload','--host','127.0.0.1','--port','8000'];
const child = spawn(python,args,{cwd:path.join(root,'backend'),stdio:'inherit'});
child.on('error', error => { console.error('Create the Python environment first. See README.',error.message);process.exit(1); });
child.on('exit', code => process.exit(code ?? 1));
