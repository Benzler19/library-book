import React, { useState, useEffect, useRef } from "react";
import { DataTable, Card, InputText, Column, Button, Menu, Dropdown } from "primereact";
import { Calendar } from "primereact/calendar";
import { BookModel } from "../../models";
import { Loading, Enum } from "../../components/customComponent";
import { useHistory } from "react-router-dom/";
import { translateBook } from "./component/translater";
import ExcelCategory from "./component/excel-category";
import ExcelImportBook from "./component/excel-import-book";
import ExcelReport from "./component/excel-report";
import ExcelReportCard from "./component/excel-report-card";

const language = localStorage.getItem("language") || "th";
const translate = translateBook.view[language];

const book_model = new BookModel();
const View = (props) => {
  const [state, setState] = useState({ loading: true });
  const history = useHistory();
  const _fetchData = () => {
    setState({ ...state, loading: false, enumCategory: Enum.category, enumSubCategory: Enum.sub_category });
  };

  useEffect(() => {
    _fetchData();
  }, []);

  const { permission_view, permission_manage } = props.PERMISSION;

  return (
    <div>
      <Loading show={state.loading} />
      {/* <label className="text-2xl">{translate.datatableList}</label> */}
      <label className="text-2xl">{translate.printReport}</label>
      <div className="grid grid-cols-1 lg:grid-cols-2 max-lg:grid-rows-[1fr_1fr_1fr_1fr] lg:grid-rows-[1fr_1fr] bg-slate-50 mt-4 shadow-lg ">
        <div className="flex justify-center items-center  text-slate-600 p-6 border-r-2 border-b-2">
          <div className="flex flex-col gap-1">
            <label>{translate.totalCategory}</label>
            <ExcelCategory category={state.enumCategory} />
          </div>
        </div>
        <div className="flex justify-center items-center text-slate-600 p-6 border-b-2">
          <div className="flex flex-col gap-1">
            <label className="flex justify-center items-center">{translate.bookImport}</label>
            <ExcelImportBook category={state.enumCategory} sub_category={state.enumSubCategory} />
          </div>
        </div>
        <div className="flex justify-center items-center text-slate-600 p-6 border-r-2 max-lg:border-b-2 ">
          <div className="flex flex-col gap-1">
            <label>{translate.report}</label>
            <ExcelReport />
          </div>
        </div>
        <div className="flex justify-center items-center text-slate-600 p-6">
          <div className="flex flex-col gap-1">
            <label>{translate.reportCard}</label>
            <ExcelReportCard />
          </div>
        </div>
      </div>
    </div>
  );
};

export default View;
