import React, { useState, useEffect } from "react";
import { Button } from "primereact";
import ExcelJS from "exceljs";
import { saveAs } from "file-saver";
import { BookModel } from "../../../models";
import { translateBook } from "./translater";

const book_model = new BookModel();
const language = localStorage.getItem("language") || "th";
const translate = translateBook.view[language];

const ExcelReportCard = () => {

  const exportExcel = async () => {
    const report = await book_model.getReportCardBy();
    const workbook = new ExcelJS.Workbook();
    const worksheet = workbook.addWorksheet("Sheet1");
    //row1
    worksheet.mergeCells("A1:H1");
    worksheet.getCell("A1").value = `รายงานทะเบียนหนังสือ, บัตรผู้แต่ง, บัตรรายการ, บัตรหัวเรื่อง`;
    worksheet.getCell("A1").alignment = { horizontal: "center", vertical: "middle" };
    worksheet.getCell("A1").font = { bold: true };
    worksheet.getRow(1).height = 30;
    //row2
    worksheet.getRow(2).height = 20;
    //row3 header
    const headerRow = worksheet.addRow([
      "ลำดับ",
      "เลขเรียกหนังสือ",
      "ชื่อหนังสือ",
      "หัวเรื่อง",
      "ชื่อผู้แต่ง",
      // "นามปากกา",
      "พิมพ์บัตรรายการ (ใบ)",
      "พิมพ์บัตรผู้แต่ง (ใบ)",
      "พิมพ์บัตรหัวเรื่อง (ใบ)",
    ]);
    worksheet.getRow(headerRow.number).height = 35;
    //table
    report.data?.forEach((item, index) => {
      // let keyword = item.keyword ? JSON.parse(item.keyword) : "";
      worksheet.addRow([
        index + 1,
        item.book_id,
        item.book_name,
        item.book_title,
        item.book_author,
        // item.pseudonym,
        item.catalog_card,
        item.author_card,
        item.title_card,
      ]);
    });

    worksheet.eachRow({ includeEmpty: true }, (row, rowNumber) => {
      row.eachCell({ includeEmpty: true }, (cell, colNumber) => {
        if (rowNumber > 2) {
          cell.border = {
            top: { style: "thin" },
            left: { style: "thin" },
            bottom: { style: "thin" },
            right: { style: "thin" },
          };
        }
        if (rowNumber === 3) {
          cell.font = { bold: true };
        }
        if (colNumber >= 3 && colNumber <= 5 && rowNumber >= 4) {
          cell.alignment = { horizontal: "left", vertical: "middle", wrapText: true };
        } else {
          cell.alignment = { horizontal: "center", vertical: "middle", wrapText: true };
        }
      });
    });

    worksheet.columns = [
      { width: 8 }, // A
      { width: 15 }, // B
      { width: 30 }, // C
      { width: 30 }, // D
      { width: 20 }, // E
      { width: 18 }, // F
      { width: 18 }, // G
      { width: 18 }, // H
    ];

    worksheet.pageSetup.fitToPage = true; //ปรับให้พอดีหน้า

    const buffer = await workbook.xlsx.writeBuffer();
    const blob = new Blob([buffer], { type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet" });
    saveAs(blob, `รายงานทะเบียนหนังสือ, บัตรผู้แต่ง, บัตรรายการ, บัตรหัวเรื่อง.xlsx`);
  };

  return (
    <div className="mt-2 flex justify-center items-center">
    <Button
      label={translate.download}
      outlined
      onClick={() => exportExcel()}
      rounded
      className="hover:bg-[#AAEAAA] hover:text-white"
      pt={{ root: { className: "h-8 w-40" } }}
    >
      <img src="/image/excel.png" className="h-5"></img>
    </Button>
  </div>
  );
};

export default ExcelReportCard;
