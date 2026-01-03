import { test, expect } from '@playwright/test';

/*
only
skip
fail
fixme
slow

*/

//we can skip test case based on conditions as well

//slip
     test.skip('Test1', async () => {
        console.log("This is test 1");
    })
    test('Test2', async () => {
        console.log("This is test 2");
    })
    // test.only('Test2', async () => {
    //     console.log("This is test 2");
    // })
    test('Test3', async () => {
        test.slow();
        console.log("This is test 3");
    })
  //fail
    test.fail('Test4', async () => {
        console.log("This is test 4");
    })

