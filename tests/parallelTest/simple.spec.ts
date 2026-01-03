import { test, expect } from '@playwright/test';
//test.describe.configure({mode: 'serial'}) //when using this to run in serial then only one worker will be assigned to excute test case
//this is test level configuration where paraller : true and worker:3 but still it will override


//parllel testing
test.describe.configure({mode: 'parallel'})
test.describe('Group1', async () => {

    test('Test1', async () => {
        console.log("This is test 1");
    })
    test('Test2', async () => {
        console.log("This is test 2");
    })

    
    test('Test3', async () => {
        console.log("This is test 3");
    })

    test('Test4', async () => {
        console.log("This is test 4");
    })
    test('Test5', async () => {
        console.log("This is test 5");
    })
    test('Test6', async () => {
        console.log("This is test 6");
    })

});


//running through serial , worker should be 1




