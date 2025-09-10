import React, { useState, useEffect } from "react";
import { Button, DataTable, Column } from "primereact";
import { UploadFile } from "../../components/customComponent";
import * as translater from "./translator";
import { UserModel } from "../../models";

const user_model = new UserModel();

const View = () => {
  const language = localStorage.getItem("language") || "th";
  const translate = translater.upload.view[language];
  const [state, setState] = useState({
    loading: true,
    dropdown: [
      { id: 0, name: 5 },
      { id: 1, name: 10 },
      { id: 2, name: 15 },
    ],
    dropdownParam: 1,
    globalFilter: "",
    role: [],
    role_id: "",
    params: {
      pagination: { current: 1, pageSize: 10 },
      filters: {},
      sorters: {},
    },
    total: 1,
    user: [], // เพิ่ม user state
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setState(prevState => ({ ...prevState, loading: true }));
        const user = await user_model.getUserBy(state.params);
        setState(prevState => ({
          ...prevState,
          user: user.data,
          total: user.total,
          loading: false,
        }));
      } catch (error) {
        console.error("Error fetching user data:", error);
        setState(prevState => ({ ...prevState, loading: false }));
      }
    };

    fetchData();
  },  [state.role_id, state.params]); // เพิ่ม dependency

  const resizeFile = (event) =>
    new Promise((resolve) => {
      const file = event.target.files[0];
      Resizer.imageFileResizer(
        file,
        300,
        300,
        "JPEG",
        100,
        0,
        (uri) => {
          setState({
            ...state,
            base64: uri,
          });
          resolve(uri);
        },
        "base64"
      );
    });

  return (
    <div>
      <div className="flex items-center">
        <img src="/image/member-b.png" className="w-14" alt="" />
        <label className="text-2xl pl-6"> {translate.title}</label>
      </div>
      <div>
        <div className="pt-4 ">
          <UploadFile onChange={resizeFile} />
          <DataTable
            className="border-[1px] border-t-0  mt-4"
            size="small"
            value={state.user} // ใช้ข้อมูล user จาก state
            responsiveLayout="stack"
            pt={{ header: { className: "p-0 bg-white" } }}
            paginator
            rows={10}
            loading={state.loading}
          >
            <Column
              header={translate.no}
              headerStyle={{ background: "#E2E8F0", color: "black" }}
              body={(row, options) => options.rowIndex + 1}
            />
            <Column
              header={translate.name}
              headerStyle={{ background: "#E2E8F0", color: "black" }}
              body={(row) => `${row.firstname} ${row.lastname}`}
            />
            <Column
              header={translate.class}
              headerStyle={{ background: "#E2E8F0", color: "black" }}
              field="class"
            />
          </DataTable>
        </div>
      </div>
    </div>
  );
};

export default View;