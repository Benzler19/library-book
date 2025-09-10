import React, { useState, useEffect } from "react";
import { Card, Divider } from "primereact";
import { Calendar } from "primereact/calendar";
import { ChartTotalBook, ChartCategory, ChartImportBook } from "./components";
import * as translater from "./components/translater";
import { BookModel } from "../../models";
import { CalendarThai } from "../../components/customComponent";
const book_model = new BookModel();

const View = () => {
  CalendarThai();
  const current_month = `${new Date().getFullYear()}-${String(new Date().getMonth() + 1).padStart(2, "0")}`;
  const current_year = `${new Date().getFullYear()}`;
  const language = localStorage.getItem("language") || "th";
  const translate = translater.layout[0][language];
  const [state, setState] = useState({});

  const fetchData = async () => {
    const book = await book_model.getCountBookBy();
    const book_import = await book_model.getCountBookImportBy({ year_month: current_month });
    setState({ ...state, ...book.data[0], book_import: book_import.data[0].book_import, year_month: current_month, year: current_year });
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleMonthImport = async (date) => {
    let book_import = await book_model.getCountBookImportBy({ year_month: date });
    setState({ ...state, book_import: book_import.data[0].book_import, year_month: date });
  };

  return (
    // <div>
    //   <div className="grid max-sm:grid-cols-1 lg:grid-cols-8 gap-2 pb-3">
    //     <div className="col-span-5">
    // <Card pt={{ body: { className: "h-full" }, content: { className: "p-0 h-full" } }} className="bg-[#f8f8f9] h-full">
    //   <div className="grid grid-cols-1 lg:grid-cols-3 gap-2 content-center">
    //     <div>
    //       <Card pt={{ body: { className: "h-full" }, content: { className: "py-3 h-full" } }} className="bg-[#9dcccd] text-white h-full">
    //         <p className="text-2xl font-bold">{translate.allBooks}</p>
    //         <div className="flex justify-between">
    //           <p className="text-4xl mt-3">
    //             {state.book || ""} {translate.book}
    //           </p>
    //           <img src="/image/book-all.png" className="h-14" />
    //         </div>
    //       </Card>
    //     </div>
    //     <div className="lg:col-span-2">
    //       <Card pt={{ body: { className: "h-full" }, content: { className: "py-3 h-full" } }} className="bg-[#e69e9e] text-white h-full">
    //         <div className="flex items-center justify-between">
    //           <p className="text-2xl font-bold">{translate.newBook}</p>
    //           <Calendar
    //             locale={language == "th" ? "th" : "en"}
    //             value={state.year_month ? new Date(`${state.year_month}-01`) : new Date()}
    //             view="month"
    //             dateFormat="MM yy"
    //             readOnlyInput
    //             onChange={(e) => {
    //               const selectedDate = e.value;
    //               const formattedDate = `${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, "0")}`;
    //               handleMonthImport(formattedDate);
    //             }}
    //             pt={{
    //               input: {
    //                 root: ({}) => ({
    //                   className: "text-white bg-[#e69e9e] opacity-90 border-white rounded-lg h-7 w-[11rem] text-xl",
    //                 }),
    //               },
    //             }}
    //           ></Calendar>
    //         </div>
    //         <div className="flex justify-between mt-3">
    //           <label className="text-4xl">
    //             {state.book_import ? state.book_import : "0"} {translate.book}
    //           </label>
    //           <img src="/image/new-book.png" className="-mt-3 h-14" />
    //         </div>
    //       </Card>
    //     </div>
    //   </div>
    // </Card>
    //     </div>
    //     <div className="col-span-5 lg:col-span-3 ">
    // <Card pt={{ body: { className: "p-0 h-full" }, content: { className: "py-2 px-1 h-full" } }} className="bg-[#f8f8f9] h-full">
    //   <div className="flex flex-col rounded-md bg-white px-4 py-4 shadow-md h-full text-black justify-center text-lg max-lg:text-sm">
    //     <label className="underline decoration-solid max-lg:text-base font-bold text-center">{translate.numberCard}</label>
    //     <div className="flex flex-row justify-center items-center pt-2">
    //       <label className="basis-1/4">{translate.authorCard}</label>
    //       <label className="basis-1/4 text-right">
    //         {state.author_card || ""} {translate.card}
    //       </label>
    //     </div>
    //     <div className="flex flex-row justify-center items-center pt-2">
    //       <label className="basis-1/4">{translate.catalogCard}</label>
    //       <label className="basis-1/4 text-right">
    //         {state.catalog_card || ""} {translate.card}
    //       </label>
    //     </div>
    //     <div className="flex flex-row justify-center items-center pt-2">
    //       <label className="basis-1/4">{translate.titleCard}</label>
    //       <label className="basis-1/4 text-right">
    //         {state.title_card || ""} {translate.card}
    //       </label>
    //     </div>
    //   </div>
    // </Card>
    //     </div>
    //     <div className="col-span-5 lg:col-span-4">
    // <Card pt={{ body: { className: "p-0 h-full" }, content: { className: "py-2 px-1 h-full" } }} className="bg-[#f8f8f9] h-full">
    //   <div className="grid grid-cols-1 lg:grid-cols-1 md:grid-cols-2 gap-1 h-full">
    //     <div className="md:col-span-1 flex flex-col rounded-md bg-white px-4 py-4 shadow-md text-black h-full justify-center text-lg max-lg:text-sm">
    //       <label className="underline decoration-solid text-lg max-lg:text-base font-bold text-center">{translate.numberType}</label>
    //       <div className="flex flex-row justify-center items-center border-b-2 border-[#363636] py-4 ">
    //         <img src="/image/book-b.png" className="h-8" />
    //         <label className="basis-1/4 max-lg:basis-4/12 ml-10">{translate.typeBook}</label>
    //         <label className="basis-1/6 max-lg:ml-5 text-right">
    //           {state.type_book || ""} {translate.book}
    //         </label>
    //       </div>
    //       <div className="flex flex-row justify-center items-center border-b-2 border-[#363636] py-4">
    //         <img src="/image/magazine.png" className="h-8" />
    //         <label className="basis-1/4 max-lg:basis-4/12 ml-10">{translate.typeJournals}</label>
    //         <label className="basis-1/6 max-lg:ml-5 text-right">
    //           {state.type_journal || ""} {translate.book}
    //         </label>
    //       </div>
    //       <div className="flex flex-row justify-center items-center pt-4">
    //         <img src="/image/audiovisual.png" className="h-8" />
    //         <label className="basis-1/4 max-lg:basis-4/12 ml-10 ">{translate.typeAudiovisual}</label>
    //         <label className="basis-1/6 max-lg:ml-5 text-right">
    //           {state.type_av_materials || ""} {translate.book}
    //         </label>
    //       </div>
    //     </div>
    //     <div className="md:col-span-1 flex flex-col rounded-md bg-white px-4 py-4 shadow-md text-black justify-center text-lg max-lg:text-sm">
    //       <label className="underline decoration-solid text-lg max-lg:text-base font-bold text-center">{translate.numberLanguage}</label>
    //       <div className="flex flex-row justify-center items-center border-b-2 border-[#363636] py-4">
    //         <img src="/image/thailand.png" className="h-8" />
    //         <label className="basis-1/4 max-lg:basis-4/12 ml-10 ">{translate.thai}</label>
    //         <label className="basis-1/6 max-lg:ml-5 text-right">
    //           {state.book_th || ""} {translate.book}
    //         </label>
    //       </div>
    //       <div className="flex flex-row justify-center items-center pt-4">
    //         <img src="/image/internet.png" className="h-8" />
    //         <label className="basis-1/4 max-lg:basis-4/12 ml-10 ">{translate.foreign}</label>
    //         <label className="basis-1/6 max-lg:ml-5 text-right">
    //           {state.book_en || ""} {translate.book}
    //         </label>
    //       </div>
    //     </div>
    //   </div>
    // </Card>
    //     </div>
    //     <div className="col-span-5 lg:col-span-4">
    // <Card pt={{ body: { className: "p-0 h-full" }, content: { className: "py-2 px-1 h-full" } }} className="bg-[#f8f8f9] h-full">
    //   <div className="rounded-md bg-white px-4 py-4 shadow-md h-full text-black text-lg max-lg:text-base">
    //     <div className="flex flex-row justify-center">
    //       <label className="flex items-center font-bold underline decoration-solid">{translate.bookImport}</label>
    //       <label className="flex items-center ml-3 font-bold ">{translate.year}</label>

    //       <Calendar
    //         locale="th"
    //         value={state.year ? new Date(`${state.year}-01-01`) : new Date()}
    //         view="year"
    //         dateFormat="yy"
    //         readOnlyInput
    //         onChange={(e) => {
    //           const selectedDate = e.value;
    //           const formattedDate = `${selectedDate.getFullYear()}`;
    //           setState({ ...state, year: formattedDate });
    //         }}
    //         pt={{
    //           input: {
    //             root: ({}) => ({
    //               className: "text-black  opacity-90 border-black rounded-lg h-7 w-[4.5rem] text-lg max-lg:text-base ml-3",
    //             }),
    //           },
    //         }}
    //       ></Calendar>
    //     </div>
    //     <ChartImportBook year={state.year} />
    //   </div>
    // </Card>
    //     </div>
    //   </div>
    // </div>
    <div className="lg:fixed lg:h-[calc(100vh_-_90px)] lg:w-[calc(100vw_-_180px)] max-lg:pb-4">
      <div className="grid grid-cols-1 lg:grid-cols-8 lg:grid-rows-[30%_70%] gap-2 h-full">
        <div className="col-span-5">
          <Card pt={{root: { className: "bg-[#f8f8f9] h-full" }, body: { className: "h-full" }, content: { className: "p-0 h-full" } }}>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-2 h-full">
              <div>
                <Card pt={{ root: { className: "rounded-md bg-[#9dcccd] text-white shadow-md h-full"}, body: { className: "h-full p-2" }, content: { className: "p-1 grid content-center h-full" } }}>
                  <p className="text-2xl font-bold">{translate.allBooks}</p>
                  <div className="flex justify-between">
                    <p className="text-4xl mt-3">
                      {state.book || ""} {translate.book}
                    </p>
                    <img src="/image/book-all.png" className="h-14" />
                  </div>
                </Card>
              </div>
              <div className="lg:col-span-2">
                <Card pt={{ root: { className: "rounded-md bg-[#e69e9e] text-white shadow-md h-full"}, body: { className: "h-full p-2" }, content: { className: "p-1 grid content-center h-full" } }}>
                  <div className="flex justify-between max-sm:flex-col max-sm:justify-start">
                    <p className="text-2xl font-bold">{translate.newBook}</p>
                    <Calendar
                      locale={language == "th" ? "th" : "en"}
                      value={state.year_month ? new Date(`${state.year_month}-01`) : new Date()}
                      view="month"
                      dateFormat="MM yy"
                      readOnlyInput
                      onChange={(e) => {
                        const selectedDate = e.value;
                        const formattedDate = `${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, "0")}`;
                        handleMonthImport(formattedDate);
                      }}
                      pt={{
                        input: {
                          root: ({}) => ({
                            className: "text-white bg-[#e69e9e] opacity-90 border-white rounded-lg h-7 w-[11rem] text-xl",
                          }),
                        },
                      }}
                    ></Calendar>
                  </div>
                  <div className="flex justify-between mt-3">
                    <label className="text-4xl">
                      {state.book_import ? state.book_import : "0"} {translate.book}
                    </label>
                    <img src="/image/new-book.png" className="-mt-3 h-14" />
                  </div>
                </Card>
              </div>
            </div>
          </Card>
        </div>
        <div className="col-span-5 lg:col-span-3">
          <Card pt={{ body: { className: "p-0 h-full" }, content: { className: "py-2 px-1 h-full" } }} className="bg-[#f8f8f9] h-full">
            <div className="flex flex-col rounded-md bg-white px-4 py-4 shadow-md h-full text-black justify-center text-lg max-lg:text-sm">
              <label className="underline decoration-solid max-lg:text-base font-bold text-center">{translate.numberCard}</label>
              <div className="flex flex-row justify-center items-center pt-2">
                <label className="basis-1/4">{translate.authorCard}</label>
                <label className="basis-1/4 text-right">
                  {state.author_card || ""} {translate.card}
                </label>
              </div>
              <div className="flex flex-row justify-center items-center pt-2">
                <label className="basis-1/4">{translate.catalogCard}</label>
                <label className="basis-1/4 text-right">
                  {state.catalog_card || ""} {translate.card}
                </label>
              </div>
              <div className="flex flex-row justify-center items-center pt-2">
                <label className="basis-1/4">{translate.titleCard}</label>
                <label className="basis-1/4 text-right">
                  {state.title_card || ""} {translate.card}
                </label>
              </div>
            </div>
          </Card>
        </div>
        <div className="col-span-5 lg:col-span-4">
          <Card pt={{ body: { className: "p-0 h-full" }, content: { className: "py-2 px-1 h-full" } }} className="bg-[#f8f8f9] h-full">
            <div className="grid grid-cols-1 lg:grid-cols-1 md:grid-cols-2 gap-1 h-full">
              <div className="md:col-span-1 flex flex-col rounded-md bg-white px-4 py-4 shadow-md text-black h-full justify-center text-lg max-lg:text-sm">
                <label className="underline decoration-solid text-lg max-lg:text-base font-bold text-center">{translate.numberType}</label>
                <div className="flex flex-row justify-center items-center border-b-2 border-[#363636] py-4 ">
                  <img src="/image/book-b.png" className="h-8" />
                  <label className="basis-1/4 max-lg:basis-4/12 ml-10">{translate.typeBook}</label>
                  <label className="basis-1/6 max-lg:ml-5 text-right">
                    {state.type_book || ""} {translate.book}
                  </label>
                </div>
                <div className="flex flex-row justify-center items-center border-b-2 border-[#363636] py-4">
                  <img src="/image/magazine.png" className="h-8" />
                  <label className="basis-1/4 max-lg:basis-4/12 ml-10">{translate.typeJournals}</label>
                  <label className="basis-1/6 max-lg:ml-5 text-right">
                    {state.type_journal || ""} {translate.book}
                  </label>
                </div>
                <div className="flex flex-row justify-center items-center pt-4">
                  <img src="/image/audiovisual.png" className="h-8" />
                  <label className="basis-1/4 max-lg:basis-4/12 ml-10 ">{translate.typeAudiovisual}</label>
                  <label className="basis-1/6 max-lg:ml-5 text-right">
                    {state.type_av_materials || ""} {translate.book}
                  </label>
                </div>
              </div>
              <div className="md:col-span-1 flex flex-col rounded-md bg-white px-4 py-4 shadow-md text-black justify-center text-lg max-lg:text-sm">
                <label className="underline decoration-solid text-lg max-lg:text-base font-bold text-center">{translate.numberLanguage}</label>
                <div className="flex flex-row justify-center items-center border-b-2 border-[#363636] py-4">
                  <img src="/image/thailand.png" className="h-8" />
                  <label className="basis-1/4 max-lg:basis-4/12 ml-10 ">{translate.thai}</label>
                  <label className="basis-1/6 max-lg:ml-5 text-right">
                    {state.book_th || ""} {translate.book}
                  </label>
                </div>
                <div className="flex flex-row justify-center items-center pt-4">
                  <img src="/image/internet.png" className="h-8" />
                  <label className="basis-1/4 max-lg:basis-4/12 ml-10 ">{translate.foreign}</label>
                  <label className="basis-1/6 max-lg:ml-5 text-right">
                    {state.book_en || ""} {translate.book}
                  </label>
                </div>
              </div>
            </div>
          </Card>
        </div>
        <div className="col-span-5 lg:col-span-4">
          <Card pt={{ body: { className: "p-0 h-full" }, content: { className: "py-2 px-1 h-full" } }} className="bg-[#f8f8f9] h-full">
            <div className="rounded-md bg-white px-4 py-4 shadow-md h-full text-black text-lg max-lg:text-base">
              <div className="flex flex-row justify-center">
                <label className="flex items-center font-bold underline decoration-solid">{translate.bookImport}</label>
                <label className="flex items-center ml-3 font-bold ">{translate.year}</label>

                <Calendar
                  locale="th"
                  value={state.year ? new Date(`${state.year}-01-01`) : new Date()}
                  view="year"
                  dateFormat="yy"
                  readOnlyInput
                  onChange={(e) => {
                    const selectedDate = e.value;
                    const formattedDate = `${selectedDate.getFullYear()}`;
                    setState({ ...state, year: formattedDate });
                  }}
                  pt={{
                    input: {
                      root: ({}) => ({
                        className: "text-black  opacity-90 border-black rounded-lg h-7 w-[4.5rem] text-lg max-lg:text-base ml-3 z-50",
                      }),
                    },
                  }}
                ></Calendar>
              </div>
              <ChartImportBook year={state.year} />
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default View;
