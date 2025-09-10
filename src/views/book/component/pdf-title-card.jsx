import React, { useState, useEffect } from "react";
import jsPDF from "jspdf";
import "jspdf-autotable";
import "./font-normal";

const pdfTitleCard = (props) => {
  const { data } = props;
  const pdfPrint = async () => {
    const doc = new jsPDF({
      orientation: "l",
      unit: "mm",
      format: [76.2, 127],
      putOnlyUsedFonts: true,
    });

    doc.setFontSize(12);
    doc.setFont("THSARABUN_0", "normal");

    data.forEach((item, index) => {
      if (index > 0) {
        doc.addPage();
      }
      const startXFirstLine = 21;
      const startXOtherLines = 18;
      const x = 21;
      const y = 10;
      let startY = 15;

      doc.text(`${item.book_title}.`, 21, 10);
      const textWidth = doc.getTextWidth(`${item.book_title}.`);
      doc.line(x, y + 0.2, x + textWidth, y + 0.2);
      const bookIdParts = item.book_id.split(" ");
      bookIdParts.forEach((part, partIndex) => {
        doc.text(`${part}.`, 5, startY + partIndex * 5);
      });
      startY += bookIdParts.length * 5;
      doc.text(`${item.book_author}`, 18, 15);

      const bookInfo = `${item.book_name} / ${item.book_author}.--พิมพ์ครั้งที่ ${item.book_create}.--${item.printery}:${item.book_ref}, ${item.book_start}`;
      const wrappedText = doc.splitTextToSize(bookInfo, 102);

      wrappedText.forEach((line, lineIndex) => {
        const xPosition = lineIndex === 0 ? startXFirstLine : startXOtherLines;
        const yPosition = 20 + lineIndex * 5; // Add 5mm spacing between lines
        doc.text(line, xPosition, yPosition);
      });
      const lastWrappedLineY = 20 + wrappedText.length * 5;
      doc.text(`${item.book_page} หน้า`, 21, lastWrappedLineY);
      doc.text(`ISBN ${item.book_isbn}: ${item.book_price} บาท`, 21, lastWrappedLineY + 5);
      //   doc.text(`1. ${item.book_title}`, 21, 30);
      //   doc.ellipse(60.325,70,6.35,6.35)
      //   doc.ellipse(6.35,6.35,38.1,120.65)
    });

    doc.output("save", "บัตรหัวเรื่อง.pdf");
    // doc.output("dataurlnewwindow");
  };

  return pdfPrint();
};

export default pdfTitleCard;
