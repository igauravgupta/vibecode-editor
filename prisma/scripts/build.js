import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const modelsDir = path.join(__dirname, '../models');
const outputFile = path.join(__dirname, '../schema.prisma');

function generateSchema() {
    let schema = 'datasource db {\n  provider = "mongodb"\n}\n\ngenerator client {\n  provider = "prisma-client-js"\n}\n\n';

    const files = fs.readdirSync(modelsDir).filter(file => file.endsWith('.prisma'));

    files.forEach(file => {
        const filePath = path.join(modelsDir, file);
        const content = fs.readFileSync(filePath, 'utf-8');
        schema += content + '\n\n';
    });

    fs.writeFileSync(outputFile, schema);
    console.log(`Schema generated at ${outputFile}`);
}

generateSchema();