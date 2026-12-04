import {test,expect} from '@playwright/test'
import fs from 'node:fs';
import path from 'node:path';

const secrets = JSON.parse(
    fs.readFileSync(
        path.resolve(__dirname, '../../../secrets.json'),
        'utf-8'
    )
);

test('GET all users', async ({request}) => {

    await request.post('/api/auth/login', {
        data: {
          email: secrets.validUser.email,
          password: secrets.validUser.password
        },
    });

    const response = await request.get('/api/auth/allUsers');
    expect(response.status()).toBe(200);
    const data = await response.json();
    expect(data.message).toBe('Fetched all users successfully');
    expect(Array.isArray(data.users)).toBeTruthy();
})

test("GET current user", async ({request})=>{
    
})