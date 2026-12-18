import {test,expect} from '@playwright/test'
import fs from 'node:fs';
import path from 'node:path';

const secrets = JSON.parse(
    fs.readFileSync(
        path.resolve(__dirname, '../../../secrets.json'),
        'utf-8'
    )
);