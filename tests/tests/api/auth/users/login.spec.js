
import { test, expect } from '@playwright/test';
import fs from 'node:fs';
import path from 'node:path';

const secrets = JSON.parse(
    fs.readFileSync(
        path.resolve(__dirname, '../../../../secrets.json'),
        'utf-8'
    )
);

test('Login with valid credentials', async ({ request }) => {

    console.log(secrets.validUser.email);
    const response = await request.post('/api/auth/login', {
        data: {
            email: secrets.validUser.email,
            password: secrets.validUser.password
        }
    });

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.message).toBe('Login successful');
});
