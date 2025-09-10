import React, { useState, useEffect } from "react";
import { Button } from "primereact";
import ExcelJS from "exceljs";
import { saveAs } from "file-saver";
import { BookModel } from "../../../models";
import * as translater from "./translater";

const book_model = new BookModel();
const language = localStorage.getItem("language") || "th";
const translate = translater.view[0][language];

const TemplateExcel = () => {

  const exportExcel = async () => {
    const report = await book_model.getReportCardBy();
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Sheet1");

    //row1 header
    const headerRow = worksheet.addRow([
      "registration_number",
      "book_language",
      "book_id",
      "book_type",
      "book_name",
      "book_title",
      "category",
      "sub_category",
      "book_author",
      "pseudonym",
      "book_isbn",
      "book_ref",
      "printery",
      "book_create",
      "book_start",
      "book_page",
      "book_price",
      "acquirement",
      "book_date",
      "start_date",
      "keyword",
      "synopsis",
      "type_reference",
      "reference",
    ]);
    worksheet.getRow(headerRow.number).height = 35;
   

    worksheet.eachRow({ includeEmpty: true }, (row, rowNumber) => {
      row.eachCell({ includeEmpty: true }, (cell, colNumber) => {
        // if (rowNumber == 1) {
        //   cell.border = {
        //     top: { style: "thin" },
        //     left: { style: "thin" },
        //     bottom: { style: "thin" },
        //     right: { style: "thin" },
        //   };
        // }
        if (rowNumber === 1) {
          cell.font = { bold: true };
        }
        if (rowNumber >= 2) {
          cell.alignment = { horizontal: "left", vertical: "middle", wrapText: true };
        } else {
          cell.alignment = { horizontal: "center", vertical: "middle", wrapText: true };
        }
      });
    });

    worksheet.columns = [
      { width: 20 }, // A
      { width: 15 }, // B
      { width: 10 }, // C
      { width: 10 }, // D
      { width: 25 }, // E
      { width: 20 }, // F
      { width: 10 }, // G
      { width: 15 }, // H
      { width: 15 }, // I
      { width: 15 }, // J
      { width: 20 }, // K
      { width: 15 }, // L
      { width: 15 }, // M
      { width: 15 }, // N
      { width: 15 }, // O
      { width: 15 }, // P
      { width: 15 }, // Q
      { width: 15 }, // R
      { width: 15 }, // S
      { width: 15 }, // T
      { width: 30 }, // U
      { width: 30 }, // V
      { width: 15 }, // W
      { width: 20 }, // X
    ];

    worksheet.pageSetup.fitToPage = true; //ปรับให้พอดีหน้า

    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
    saveAs(blob, `template import book.xlsx`);
  };

  return (
    <Button icon="pi pi-download" label={translate.download} severity="success" className="text-xs h-2" onClick={() => exportExcel()}/>
  );
};

export default TemplateExcel;
