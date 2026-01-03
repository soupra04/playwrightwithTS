import { test, expect } from '@playwright/test';



test('Test1', { tag: ['@sanity'] }, async () => {
  console.log("This is test 1");
});

test('Test2', async () => {
    console.log("This is test 2");
})

test('Test3',{ tag: ['@sanity','@regression'] }, async () => {
    console.log("This is test 3");
})


test('Test4', async () => {
    console.log("This is test 4");
})