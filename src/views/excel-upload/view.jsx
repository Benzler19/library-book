import React, { useState } from "react";
import { Button, DataTable, Column } from "primereact";
import ExcelReader from "./excel-reader";
import * as translater from "./components/translater";
import { BookModel } from "../../models";
import Swal from "sweetalert2";
import { Loading, Enum } from "../../components/customComponent";
import dayjs from "dayjs";
import TemplateExcel from "./components/template";

const book_model = new BookModel();
let user_data = localStorage.getItem("session-user");
const { firstname, lastname } = JSON.parse(user_data);
const View = () => {
  const language = localStorage.getItem("language") || "th";
  const translate = translater.view[0][language];
  const [state, setState] = useState({
    loading: false,
    globalFilter: "",
    enumCategory: Enum.category,
    enumSubCategory: Enum.sub_category,
    type_reference: Enum.type_reference,
    book_language: Enum.book_language,
    data: [], // State สำหรับเก็บข้อมูลที่อ่านได้จากไฟล์ Excel
  });
  function toChristianDate(data) {
    if (typeof data === "number") {
      const excelEpoch = new Date(1900, 0, 1);
      const actualDate = new Date(excelEpoch.getTime() + (data - 1) * 24 * 60 * 60 * 1000);
      const formattedDate = `${actualDate.getFullYear()}-${String(actualDate.getMonth() + 1).padStart(2, "0")}-${String(
        actualDate.getDate()
      ).padStart(2, "0")}`;
      return formattedDate;
    } else if (typeof data === "string" && data.includes("/")) {
      const [day, month, year] = data.split("/");
      const formattedString = `${year}-${month}-${day}`;
      const date = new Date(formattedString);
      const formattedDate = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
      return formattedDate;
    } else {
      return "Invalid date format";
    }
  }

  const insertExcelData = async (data) => {
    const registrationNumbers = new Set(); // To track unique registration_number values

    const checkSubmit = (item) => {
      if (!item.book_name) {
        Swal.fire({
          title: "กรุณาระบุชื่อหนังสือ",
          icon: "warning",
        });
        console.log("Missing book_name", item);
        return false;
      }
      if (!item.book_id) {
        Swal.fire({
          title: "กรุณาระบุรหัสหนังสือ",
          icon: "warning",
        });
        console.log("Missing book_id", item);
        return false;
      }
      return true;
    };

    const validData = data.filter((item) => {
      const isValid =
        item.book_name &&
        item.book_id &&
        item.book_author &&
        item.book_title &&
        item.acquirement &&
        item.book_create &&
        item.book_isbn &&
        item.book_language &&
        item.book_price &&
        item.book_ref &&
        item.book_page &&
        item.book_start &&
        item.category &&
        item.keyword &&
        item.printery &&
        item.pseudonym &&
        item.reference &&
        item.start_date &&
        item.sub_category &&
        item.synopsis &&
        item.book_date &&
        item.book_type &&
        item.registration_number &&
        item.type_reference;
      if (!isValid) {
        console.log("Invalid item", item); // Show incomplete items
      }
      return isValid;
    });

    if (validData.length !== data.length) {
      Swal.fire({
        title: translate.infoincomplete,
        text: translate.checksubmit,
        icon: "warning",
        confirmButtonColor: "#3085d6",
        confirmButtonText: translate.agree,
      });
      return;
    }

    try {
      for (let item of validData) {
        if (!checkSubmit(item)) {
          return; // เช็คค่าว่าง
        }

        // เช็คเลขทะเบียนหนังสือซ้ำ
        if (registrationNumbers.has(item.registration_number)) {
          Swal.fire({
            title: translate.swalTitle,
            text: translate.swalTitle + " " + `${item.registration_number}`,
            icon: "warning",
          });
          return;
        }

        registrationNumbers.add(item.registration_number);
        const value_data = {
          book_name: item.book_name,
          book_id: item.book_id,
          book_author: item.book_author,
          book_title: item.book_title,
          acquirement: item.acquirement,
          book_create: item.book_create,
          book_isbn: item.book_isbn,
          book_language: item.book_language,
          book_price: item.book_price,
          book_ref: item.book_ref,
          book_page: item.book_page,
          book_start: item.book_start,
          category: item.category,
          keyword: item.keyword,
          printery: item.printery,
          pseudonym: item.pseudonym,
          reference: item.reference,
          book_date: toChristianDate(item.book_date),
          book_type: item.book_type,
          registration_number: item.registration_number,
          start_date: toChristianDate(item.start_date),
          sub_category: item.sub_category,
          synopsis: item.synopsis,
          type_reference: item.type_reference,
          create_by: `${firstname} ${lastname}`,
        };

        const response = await book_model.insertExcelbook(value_data);
        if (!response.require) {
          throw new Error(translate.errordata);
        }
      }

      Swal.fire({
        title: "ข้อมูลถูกเพิ่มเรียบร้อยแล้ว!",
        text: "",
        icon: "success",
        showConfirmButton: false,
        timer: 2000,
      }).then(() => {
        location.reload();
      });
    } catch (error) {
      console.error(translate.errordata, error);
      Swal.fire(translate.errordata);
    }
  };

  // ฟังก์ชันที่เรียกเมื่อกดปุ่ม "เพิ่มข้อมูล"
  const handleAddData = () => {
    if (state.data.length > 0) {
      Swal.fire({
        title: translate.Areyousure,
        text: translate.Sureadd,
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#3085d6",
        cancelButtonColor: "#d33",
        confirmButtonText: translate.confirm,
        cancelButtonText: translate.cancel,
      }).then((result) => {
        if (result.isConfirmed) {
          insertExcelData(state.data);
        }
      });
    } else {
      Swal.fire({
        icon: "warning",
        title: translate.noinfodata,
        timer: 1000,
      });
    }
  };

  // ฟังก์ชันที่เรียกเมื่อกดปุ่ม "ยกเลิก"
  const handleCancel = () => {
    setState((prevState) => ({
      ...prevState,
      data: [], // รีเซ็ตข้อมูล
    }));
    // Reset the input after canceling
    document.getElementById("file").value = "";
  };

  const handleFinish = (result) => {
    setState((prevState) => ({
      ...prevState,
      data: result.data, // อัพเดท data ด้วยข้อมูลที่อ่านได้
    }));
  };
  const stCategory = (rowData) => {
    let nameCategory = "";
    state.enumCategory.forEach((e) => {
      if (rowData.category == e.id) {
        nameCategory = e.name;
      }
    });
    return nameCategory;
  };

  const stSubCategory = (rowData) => {
    let enumSubCategory = "";
    state.enumSubCategory.forEach((e) => {
      if (rowData.sub_category == e.id) {
        enumSubCategory = e.name;
      }
    });
    return enumSubCategory;
  };

  const sttype_reference = (rowData) => {
    let enumType_reference = "";
    state.type_reference.forEach((e) => {
      if (rowData.type_reference == e.id) {
        enumType_reference = e.name;
      }
    });
    return enumType_reference;
  };
  const stbook_language = (rowData) => {
    let enumbook_language = "";
    state.book_language.forEach((e) => {
      if (rowData.book_language == e.id) {
        enumbook_language = e.name;
      }
    });
    return enumbook_language;
  };
  return (
    <div>
      <div className="flex items-center">
        <img src="/image/upload-b.png" className="w-14" alt="" />
        <label className="text-2xl pl-6"> {translate.headertitle}</label>
      </div>
      <div>
        <div className="pt-4">
          <div className="flex items-center justify-between">
            <div className="flex">
              <ExcelReader onFinish={handleFinish} disable={state.loading} />
              <TemplateExcel />
            </div>
            <div className="flex">
              <Button icon="pi pi-plus" label={translate.Addinfo} severity="help" onClick={handleAddData} className="text-xs h-2" />
              <Button icon="pi pi-trash" label={translate.cancel} severity="danger" onClick={handleCancel} className="ml-3 text-xs h-2" />
            </div>
          </div>
          <DataTable
            className="border-[1px] border-t-0 mt-4"
            size="small"
            value={state.data}
            paginator
            rows={10}
            responsiveLayout="stack"
            globalFilter={state.globalFilter}
          >
            <Column header={translate.no} body={(rowData, { rowIndex }) => rowIndex + 1} headerStyle={{ fontSize: "0.7rem" }} />
            <Column field="book_author" header={translate.name} headerStyle={{ fontSize: "0.7rem" }} bodyStyle={{ fontSize: "0.7rem" }} />
            <Column field="pseudonym" header={translate.subName} headerStyle={{ fontSize: "0.7rem" }} bodyStyle={{ fontSize: "0.7rem" }} />
            <Column field="book_title" header={translate.title} headerStyle={{ fontSize: "0.7rem" }} bodyStyle={{ fontSize: "0.7rem" }} />
            <Column field="book_name" header={translate.bookname} headerStyle={{ fontSize: "0.7rem" }} bodyStyle={{ fontSize: "0.7rem" }} />
            <Column field="synopsis" header={translate.Synopsis} headerStyle={{ fontSize: "0.7rem" }} bodyStyle={{ fontSize: "0.7rem" }} />
            <Column field="reference" header={translate.reference} headerStyle={{ fontSize: "0.7rem" }} bodyStyle={{ fontSize: "0.7rem" }} />
            <Column field="printery" header={translate.printery} headerStyle={{ fontSize: "0.7rem" }} bodyStyle={{ fontSize: "0.7rem" }} />
            <Column field="keyword" header={translate.keyword} headerStyle={{ fontSize: "0.7rem" }} bodyStyle={{ fontSize: "0.7rem" }} />
            <Column field={stCategory} header={translate.Category} headerStyle={{ fontSize: "0.7rem" }} bodyStyle={{ fontSize: "0.7rem" }} />
            <Column field={stSubCategory} header={translate.SubCategory} headerStyle={{ fontSize: "0.7rem" }} bodyStyle={{ fontSize: "0.7rem" }} />
            <Column field="book_ref" header={translate.Bookref} headerStyle={{ fontSize: "0.7rem" }} bodyStyle={{ fontSize: "0.7rem" }} />
            <Column field="book_price" header={translate.bookprice} headerStyle={{ fontSize: "0.7rem" }} bodyStyle={{ fontSize: "0.7rem" }} />
            <Column field="book_page" header={translate.bookpage} headerStyle={{ fontSize: "0.7rem" }} bodyStyle={{ fontSize: "0.7rem" }} />
            <Column field={stbook_language} header={translate.booklanguage} headerStyle={{ fontSize: "0.7rem" }} bodyStyle={{ fontSize: "0.7rem" }} />
            <Column field="book_id" header={translate.bookid} headerStyle={{ fontSize: "0.7rem" }} bodyStyle={{ fontSize: "0.7rem" }} />
            <Column field="book_create" header={translate.bookcreate} headerStyle={{ fontSize: "0.7rem" }} bodyStyle={{ fontSize: "0.7rem" }} />
            <Column field="acquirement" header={translate.acquirement} headerStyle={{ fontSize: "0.7rem" }} bodyStyle={{ fontSize: "0.7rem" }} />
            <Column
              field="start_date"
              header={translate.start_date}
              headerStyle={{ fontSize: "0.7rem" }}
              bodyStyle={{ fontSize: "0.7rem" }}
              body={(rowData) => toChristianDate(rowData.start_date)} // Custom body to format the date
            />
            <Column
              field="book_date"
              header={translate.book_date}
              headerStyle={{ fontSize: "0.7rem" }}
              bodyStyle={{ fontSize: "0.7rem" }}
              body={(rowData) => toChristianDate(rowData.book_date)} // Custom body to format the date
            />
            <Column
              field="registration_number"
              header={translate.registration_number}
              headerStyle={{ fontSize: "0.7rem" }}
              bodyStyle={{ fontSize: "0.7rem" }}
            />
            <Column
              field={sttype_reference}
              header={translate.type_reference}
              headerStyle={{ fontSize: "0.7rem" }}
              bodyStyle={{ fontSize: "0.7rem" }}
            />
          </DataTable>
        </div>
      </div>
    </div>
  );
};

export default View;
