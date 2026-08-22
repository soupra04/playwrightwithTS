import { Locator, Page } from "@playwright/test";
import { log } from "console";

export class TableClass {

    page: Page;
    table: Locator;
    rows: Locator;
    columns: Locator;


    constructor(page: Page) {
        this.page = page;
        this.table = page.locator('#memberBody');
        this.rows = page.locator("tbody#memberBody tr");
        this.columns = page.locator("table thead tr th");
    }

    async printTableValue() {

        const rowCount = await this.rows.count();
        console.log("rows count is " + rowCount);
        const colmCount = await this.columns.count();
        console.log("columns count is " + colmCount);

        for (let i = 0; i < rowCount; i++) {
            const row = await this.rows.nth(i);
            const cells = row.locator("td");
            for (let k = 1; k < colmCount; k++) {
                const cellText = await cells.nth(k).innerText();
                console.log(cellText);
            }
        }
    }

    async  getTheCellValue(row : number , col : number) {


        
        const rowCount = await this.rows.count();
        console.log("rows count is " + rowCount);
        const colmCount = await this.columns.count();
        console.log("columns count is " + colmCount);

        const trgRow =  this.rows.nth(row);
        const trgCell = (await trgRow.locator("td")).nth(col);
        const cellvalue= await trgCell.innerText();
        
        console.log(cellvalue + " " + "  this is the cell value of this row and col");

    }

    async printTheColumnValue(col : number) {
        const rowCount = await this.rows.count();
        console.log("rows count is " + rowCount);
        const colmCount = await this.columns.count();
        console.log("columns count is " + colmCount);

         const trgCell = (await this.rows.locator("td")).nth(col);
        const cellvalue= await trgCell.innerText();
                console.log(cellvalue + " " + "  this is the cell value of this row and col");


                for(let i=0;i<rowCount;i++) {
                    const row =  this.rows.nth(i);
                    const cell = row.locator("td").nth(col);
                    const cellText = await cell.innerText();

                    console.log("coloum value" +  cellText)
                    
                
                }


    }








}