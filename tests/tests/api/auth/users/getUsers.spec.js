import {test,expect} from '@playwright/test'

test('GET all users', async ({request}) => {
    const response = await request.get('/api/use/getAll');
    expect(response.status()).toBe(200);
    const data = await response.json();
    expect(data.message).toBe('Fetched all users successfully');
    expect(Array.isArray(data.users)).toBeTruthy();
})