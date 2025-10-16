// src/routes/api/run-script/+server.js
import { json } from '@sveltejs/kit';
import { exec } from 'child_process'; // part of node; pnpm add -D @types/node

export async function POST() {
    return new Promise((resolve) => {
        // the command is hardwired for safety reasons. No intrusions, please!
        // exec is the best method to use here - short execution time and small payload returned
        exec('interos authtoken -s wms -e prod', (error, stdout, stderr) => {
            if (error) {
                console.error(`exec error: ${error}`);
                resolve(json({ success: false, error: stderr }, { status: 500 }));
                return;
            }
            console.log(`stdout: ${stdout}`);
            console.error(`stderr: ${stderr}`);
            resolve(json({ success: true, output: stdout }));
        });
    });
}