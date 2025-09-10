import React, { useState, useEffect } from "react"
import { Card, Divider } from "primereact"
import { ChartTotalBook,ChartCategory } from "./components"
import * as translater from "./components/translater"
import { BorrowModel, LogLoginModel, BookModel } from "../../models"
const borrow_model = new BorrowModel()
const book_model = new BookModel()
const log_login_model = new LogLoginModel()

const View = () => {
  const language = localStorage.getItem("language") || "th"
  const translate = translater.layout[0][language]
  const [state, setState] = useState({})
  const fetchData = async () => {
    const borrow = await borrow_model.getBorrowBy()
    const latest_login = await log_login_model.getLogLoginBy()
    console.log(latest_login);
    const book = await book_model.getBookBy()
    const not_return = borrow.data.filter((item) => item.status_borrow === "1")
    setState({ ...state, borrow: borrow.data, not_return: not_return.length, latest_login: latest_login.data, book: book.data.length })
  }

  useEffect(() => {
    fetchData()
  }, [])

  const convert_format = (date) => {
    const formattedDate = new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    })
    return formattedDate
  }

  return (
    <div>
      <div className="grid sm:grid-cols-5 grid-cols-1 gap-4">
        <div className="col-span-4">
          <Card className="bg-[#f8f8f9]">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 ">
              <Card className="bg-[#9dcccd] text-white">
                <p className="text-2xl font-bold">{translate.titleBorrow}</p>
                <div className="flex justify-between">
                  <p className="text-4xl mt-3">{state.borrow?.length || ""}</p>
                  <img src="/image/return.png" />
                </div>
                <p className="text-xl" style={{ whiteSpace: "pre-line" }}>
                  {translate.textBorrow}
                </p>
              </Card>
              <Card className="bg-[#e69e9e] text-white">
                <p className="text-2xl font-bold">{translate.titleNotReturn}</p>
                <div className="flex justify-between">
                  <p className="text-4xl mt-3">{state.not_return || "0"}</p>
                  <img src="/image/book.png" />
                </div>
                <p className="text-xl" style={{ whiteSpace: "pre-line" }}>
                  {translate.textNotReturn}
                </p>
              </Card>
              <Card className="bg-[#c0d7f7] text-white">
                <p className="text-2xl font-bold">{translate.titleLibrary}</p>
                <div className="flex justify-between">
                  <p className="text-4xl mt-3">{state.book}</p>
                  <img className="h-[4rem]" src="/image/home-open-w-book.png" />
                </div>
                <p className="text-xl" style={{ whiteSpace: "pre-line" }}>
                  {translate.textLibrary}
                </p>
              </Card>
            </div>
          </Card>
          <Card className="mt-8 bg-[#f8f8f9]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 ">
              <div className="rounded-md bg-white px-4 py-4 shadow-md">
                <p className="text-xl">{translate.categoryType}</p>
                <ChartCategory />
              </div>
              <div className="rounded-md bg-white px-4 py-4 shadow-md">
                <p className="text-xl">{translate.bookList}</p>
                <ChartTotalBook />
              </div>
            </div>
          </Card>
        </div>
        <div>
          <div className="bg-[#f8f8f9] p-2">
            <div className="flex bg-[#d2d8e3] pt-2 pb-2 2xl:pl-6 rounded-t-lg mb-3">
              <img src="/image/mail.png" />
              <p className="text-xl ml-3 mt-1">{translate.lastLogin}</p>
            </div>
            {state.latest_login?.map((item, idx) => {
              return (
                <div key={idx}>
                  <div className="grid grid-cols-3 mb-3">
                    <div className="col-span-2">
                      <p className="!text-left font-thin text-sm">{item.username}</p>
                      <p className="!text-left font-thin text-sm">{item.member_name}</p>
                    </div>
                    <div>
                      <p className="!text-left font-thin text-sm">{convert_format(item.date_time)}</p>
                    </div>
                  </div>
                  <Divider />
                </div>
              )
            })}
          </div>
          <hr className="mt-6" />
        </div>
      </div>
    </div>
  )
}

export default View
