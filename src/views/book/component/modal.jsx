import React, { useState, useEffect, useRef } from "react";
import { Dialog, InputText, Toast, Button, Dropdown, Image, Chips, InputTextarea, RadioButton } from "primereact";
import { Calendar } from "primereact/calendar";
import Swal from "sweetalert2";
import "./swal.css";
import { UploadFile, Enum, CalendarThai } from "../../../components/customComponent";
import Resizer from "react-image-file-resizer";
import Image_null from "../../../assets/img_null.jpeg";
import { BookModel } from "../../../models";
import { translateBook } from "./translater";
const language = localStorage.getItem("language") || "th";
const translate = translateBook.modal[language];
const book_model = new BookModel();
let user_data = localStorage.getItem("session-user");
const { firstname, lastname } = JSON.parse(user_data);
const Modal = ({ onClose, show, id, regis_number }) => {
  CalendarThai();
  const initialState = {
    globalFilter: "",
    book: [],
    filter: [],
    enumCategory: Enum.category,
    enumSubCategory: Enum.sub_category,
    enumBookType: Enum.book_type,
    enumTypeRef: Enum.type_reference,
    enumBookLanguage: Enum.book_language,
    check_ins: 0,
    loading: true,
    submitted: false,
  };

  const toast = useRef(null);
  const [state, setState] = useState(initialState);

  const _fetchData = async () => {
    if (id) {
      let book = await book_model.getBookById({ book_table_uuid: id });
      setState({
        ...state,
        book: {
          ...book.data[0],
          update_by: firstname + " " + lastname,
          keyword: JSON.parse(book.data[0].keyword),
        },
        check_ins: book.data.length > 0 ? true : false,
      });
    } else {
      setState({
        ...state,
        book: {
          ...state.book,
          create_by: firstname + " " + lastname,
          book_language: "0",
        },
      });
    }
  };
  useEffect(() => {
    _fetchData();
  }, [show]);

  const handleClose = () => {
    setState(initialState);
    onClose();
  };

  const _onSubmit = async () => {
    if (_checkSubmit()) {
      if (!state.book.book_table_uuid && regis_number.includes(state.book.registration_number)) {
        Swal.fire({
          title: translate.modalSame,
          icon: "warning",
          showCancelButton: true,
        });
      } else {
        Swal.fire({
          title: translate.modalSure,
          icon: "warning",
          showCancelButton: true,
        }).then(async ({ value }) => {
          if (value) {
            state.book.keyword = !state.book.keyword ? "" : JSON.stringify(state.book.keyword);
            let res;
            state.check_ins == 0 ? (res = await book_model.insertBook(state.book)) : (res = await book_model.updateBookById(state.book));
            if (res.require) {
              Swal.fire({
                title: state.check_ins == 0 ? translate.modalAdd : translate.modalEdit,
                text: "",
                icon: "success",
                showConfirmButton: false,
                timer: 2000,
              }).then((v) => {
                location.reload();
              });
            } else {
              setState({ ...state, loading: false });
              Swal.fire({
                title: translate.modalProblem,
                text: translate.modalNot,
                icon: "error",
              });
            }
          }
        });
      }
    } else {
      toast.current.show({
        severity: "error",
        summary: "เพิ่มข้อมูลไม่ครบ",
        detail: "กรุณาเพิ่มข้อมูลให้ครบถ้วน",
        life: 3000,
      });
    }
  };

  const _checkSubmit = () => {
    setState({ ...state, submitted: true });
    return (
      state.book.book_name &&
      state.book.book_author &&
      state.book.book_page &&
      state.book.book_ref &&
      state.book.book_title &&
      state.book.book_create &&
      state.book.book_price &&
      state.book.book_start &&
      state.book.book_isbn &&
      state.book.book_id &&
      state.book.category &&
      state.book.sub_category &&
      state.book.book_date &&
      state.book.pseudonym &&
      state.book.keyword &&
      state.book.synopsis &&
      state.book.printery &&
      state.book.start_date &&
      state.book.acquirement &&
      state.book.type_reference &&
      state.book.reference &&
      state.book.registration_number &&
      state.book.book_type
    );
  };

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
            book: { ...state.book, base64: uri },
          });
          resolve(uri);
        },
        "base64"
      );
    });

  const filterSubCategories = (categoryId) => {
    const startId = (categoryId - 1) * 10 + 1;
    const endId = startId + 9;
    return Enum.sub_category.filter((subCat) => {
      const subCatId = parseInt(subCat.id);
      return subCatId >= startId && subCatId <= endId;
    });
  };

  const header = () => (
    <div className="p-1 flex justify-between items-center px-3 ">
      <label className="text-md font-light">{translate.modalData}</label>
    </div>
  );

  return (
    <div>
      <Toast ref={toast} />
      <Dialog
        className="z-auto"
        header={header}
        visible={show}
        style={{ width: "150vh", height: "90vh" }}
        onHide={handleClose}
        draggable={false}
        footer={() => (
          <>
            <Button severity="primary" className="m-1" label={translate.modalSubmit} onClick={_onSubmit} />
            <Button severity="danger" className="m-1" label={translate.modalCancel} onClick={handleClose} />
          </>
        )}
      >
        <div className="grid grid-cols-3 gap-1">
          <div className="max-sm:col-span-3">
            <label className="block mb-2">{translate.modalBookLanguage}</label>
            <div className="flex flex-wrap gap-4">
              {state.enumBookLanguage?.map((lang) => (
                <div className="flex items-center" key={lang.id}>
                  <RadioButton
                    inputId={lang.id}
                    name="bookLanguage"
                    value={lang.id}
                    onChange={(e) =>
                      setState({
                        ...state,
                        book: {
                          ...state.book,
                          book_language: e.target.value,
                        },
                      })
                    }
                    checked={state.book?.book_language === lang.id}
                  />
                  <label htmlFor={lang.id} className="ml-2">
                    {language == "th" ? lang.name : lang.en}
                  </label>
                </div>
              ))}
            </div>
          </div>
          <div className="mt-4 md:mt-0 max-sm:col-span-3">
            <label className="block ">{translate.modalRegistration}</label>
            <InputText
              className={`p-inputtext-sm w-full mt-1 mb-2 rounded-full ${state.submitted && !state.book?.registration_number ? "p-invalid" : ""}`}
              value={state.book?.registration_number || ""}
              onChange={(e) =>
                setState({
                  ...state,
                  book: {
                    ...state.book,
                    registration_number: e.target.value,
                  },
                })
              }
              placeholder={language == "th" ? "กรุณาระบุเลขทะเบียนหนังสือ" : "Please specify the book registration number."}
            />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-1">
          <div className="mt-2 col-span-1 max-sm:col-span-3">
            <label>{translate.modalId}</label>
            <InputText
              className={`p-inputtext-sm w-full mt-1 mb-2 rounded-full ${state.submitted && !state.book?.book_id ? "p-invalid" : ""}`}
              value={state.book?.book_id || ""}
              onChange={(e) =>
                setState({
                  ...state,
                  book: { ...state.book, book_id: e.target.value },
                })
              }
              placeholder={language == "th" ? "กรุณาระบุเลขเรียกหนังสือ" : "Please specify the call number."}
            />
          </div>
          <div className="mt-2 col-span-1 max-sm:col-span-3">
            <label>{translate.modalBookType}</label>
            <Dropdown
              className={`p-inputtext-sm col-12 p-0 w-full mt-1 mb-2 rounded-full ${state.submitted && !state.book?.book_type ? "p-invalid" : ""}`}
              value={state.book?.book_type || ""}
              options={state.enumBookType}
              onChange={(e) =>
                setState({
                  ...state,
                  book: { ...state.book, book_type: e.target.value },
                })
              }
              optionLabel={language == "th" ? "name" : "en"}
              optionValue="id"
              placeholder={language == "th" ? "กรุณาเลือกประเภทหนังสือ" : "Please select book type."}
              required
            />
          </div>
          <div className="mt-2 col-span-1 max-sm:col-span-3">
            <label>{translate.modalname}</label>
            <InputText
              value={state.book?.book_name || ""}
              onChange={(e) =>
                setState({
                  ...state,
                  book: { ...state.book, book_name: e.target.value },
                })
              }
              className={`p-inputtext-sm w-full mt-1 mb-2 rounded-full ${state.submitted && !state.book?.book_name ? "p-invalid" : ""}`}
              placeholder={language == "th" ? "กรุณาระบุชื่อหนังสือ" : "Please specify the book name."}
            />
          </div>
          <div className="col-span-1 max-sm:col-span-3">
            <label>{translate.modalTitle}</label>
            <InputText
              className={`p-inputtext-sm w-full mt-1 mb-2 rounded-full ${state.submitted && !state.book?.book_title ? "p-invalid" : ""}`}
              value={state.book?.book_title || ""}
              onChange={(e) =>
                setState({
                  ...state,
                  book: { ...state.book, book_title: e.target.value },
                })
              }
              placeholder={language == "th" ? "กรุณาระบุหัวเรื่อง" : "Please specify the subject."}
            />
          </div>
          <div className="">
            <label>{translate.modalCategory}</label>
            <Dropdown
              className={`p-inputtext-sm col-12 p-0 w-full mt-1 mb-2 rounded-full ${state.submitted && !state.book?.category ? "p-invalid" : ""}`}
              value={state.book?.category || ""}
              options={state.enumCategory}
              onChange={(e) => {
                const selectedCategoryId = e.target.value;
                setState({
                  ...state,
                  book: { ...state.book, category: selectedCategoryId },
                  category: selectedCategoryId,
                  sub_category: "",
                  enumSubCategory: filterSubCategories(selectedCategoryId),
                });
              }}
              optionLabel={language == "th" ? "name" : "en"}
              optionValue="id"
              placeholder={language == "th" ? "กรุณาเลือกหมวดหมู่" : "Please select a category."}
              required
            />
          </div>
          <div className="">
            <label>{translate.modalSubCategory}</label>
            <Dropdown
              className={`p-inputtext-sm col-12 p-0 w-full mt-1 mb-2 rounded-full ${state.submitted && !state.book?.sub_category ? "p-invalid" : ""}`}
              value={state.book?.sub_category || ""}
              options={filterSubCategories(state.book?.category)}
              onChange={(e) =>
                setState({
                  ...state,
                  book: { ...state.book, sub_category: e.target.value },
                })
              }
              optionLabel={language == "th" ? "name" : "en"}
              optionValue="id"
              placeholder={language == "th" ? "กรุณาเลือกหมวดหมู่ย่อย" : "Please select a subcategory."}
              required
              disabled={!state.book?.category}
            />
          </div>
          <div className="">
            <label>{translate.modalISBN}</label>
            <InputText
              value={state.book?.book_isbn || ""}
              onChange={(e) =>
                setState({
                  ...state,
                  book: { ...state.book, book_isbn: e.target.value },
                })
              }
              keyfilter="pint"
              className={`p-inputtext-sm w-full mt-1 mb-2 rounded-full ${state.submitted && !state.book?.book_isbn ? "p-invalid" : ""}`}
              placeholder={language == "th" ? "กรุณาระบุเลข ISBN" : "Please provide the ISBN number."}
            />
          </div>
          <div className="">
            <label>{translate.modalAuthor}</label>
            <InputText
              value={state.book?.book_author || ""}
              onChange={(e) =>
                setState({
                  ...state,
                  book: { ...state.book, book_author: e.target.value },
                })
              }
              className={`p-inputtext-sm w-full mt-1 mb-2 rounded-full ${state.submitted && !state.book?.book_author ? "p-invalid" : ""}`}
              placeholder={language == "th" ? "กรุณาระบุผู้แต่ง" : "Please specify author."}
            />
          </div>
          <div className="">
            <label>{translate.modalPseudonym}</label>
            <InputText
              value={state.book?.pseudonym || ""}
              onChange={(e) =>
                setState({
                  ...state,
                  book: { ...state.book, pseudonym: e.target.value },
                })
              }
              className={`p-inputtext-sm w-full mt-1 mb-2 rounded-full ${state.submitted && !state.book?.pseudonym ? "p-invalid" : ""}`}
              placeholder={language == "th" ? "กรุณาระบุนามปากกา" : "Please specify pseudonym."}
            />
          </div>
          <div className="">
            <label>{translate.modalRef}</label>
            <InputText
              value={state.book?.book_ref || ""}
              onChange={(e) =>
                setState({
                  ...state,
                  book: { ...state.book, book_ref: e.target.value },
                })
              }
              className={`p-inputtext-sm w-full mt-1 mb-2 rounded-full ${state.submitted && !state.book?.book_id ? "p-invalid" : ""}`}
              placeholder={language == "th" ? "กรุณาระบุสำนักพิมพ์" : "Please specify publisher."}
            />
          </div>
          <div className="">
            <label>{translate.modalPrintery}</label>
            <InputText
              value={state.book?.printery || ""}
              onChange={(e) =>
                setState({
                  ...state,
                  book: { ...state.book, printery: e.target.value },
                })
              }
              className={`p-inputtext-sm w-full mt-1 mb-2 rounded-full ${state.submitted && !state.book?.printery ? "p-invalid" : ""}`}
              placeholder={language == "th" ? "กรุณาระบุสถานที่พิมพ์" : "Please specify the printing location."}
            />
          </div>
          <div className="">
            <label>{translate.modalPrint}</label>
            <InputText
              value={state.book?.book_create || ""}
              onChange={(e) =>
                setState({
                  ...state,
                  book: { ...state.book, book_create: e.target.value },
                })
              }
              keyfilter="pint"
              className={`p-inputtext-sm w-full mt-1 mb-2 rounded-full ${state.submitted && !state.book?.book_create ? "p-invalid" : ""}`}
              placeholder={language == "th" ? "กรุณาระบุครั้งที่พิมพ์" : "Please specify the number of times printed."}
            />
          </div>
          <div className="">
            <label>{translate.modalBookStart}</label>
            <Calendar
              locale="th"
              value={state.book?.book_start ? new Date(state.book?.book_start, 0) : ""}
              onChange={(e) =>
                setState({
                  ...state,
                  book: {
                    ...state.book,
                    book_start: e.target.value.getFullYear(),
                  },
                })
              }
              pt={{
                input: {
                  root: {
                    className: "p-inputtext-sm w-full mb-2 rounded-full",
                  },
                },
              }}
              className={`p-inputtext-sm w-full mt-1 mb-2 rounded-full ${state.submitted && !state.book?.book_start ? "p-invalid" : ""}`}
              placeholder={language == "th" ? "กรุณาระบุปีที่พิมพ์" : "Please specify the year of publication."}
              view="year"
              dateFormat="yy"
              readOnlyInput
              maxDate={new Date()}
            />
          </div>
          <div className="">
            <label>{translate.modalPage}</label>
            <InputText
              value={state.book?.book_page || ""}
              onChange={(e) =>
                setState({
                  ...state,
                  book: { ...state.book, book_page: e.target.value },
                })
              }
              keyfilter="pint"
              className={`p-inputtext-sm w-full mt-1 mb-2 rounded-full ${state.submitted && !state.book?.book_page ? "p-invalid" : ""}`}
              placeholder={language == "th" ? "กรุณาระบุจำนวนหน้า" : "Please specify the number of pages."}
            />
          </div>
          <div className="">
            <label>{translate.modalPrice}</label>
            <InputText
              value={state.book?.book_price || ""}
              onChange={(e) =>
                setState({
                  ...state,
                  book: { ...state.book, book_price: e.target.value },
                })
              }
              keyfilter="num"
              className={`p-inputtext-sm w-full mt-1 mb-2 rounded-full ${state.submitted && !state.book?.book_price ? "p-invalid" : ""}`}
              placeholder={language == "th" ? "กรุณาระบุราคา" : "Please specify the price."}
            />
          </div>
          <div className="">
            <label>{translate.modalAcquirement}</label>
            <InputText
              value={state.book?.acquirement || ""}
              onChange={(e) =>
                setState({
                  ...state,
                  book: { ...state.book, acquirement: e.target.value },
                })
              }
              className={`p-inputtext-sm w-full mt-1 mb-2 rounded-full ${state.submitted && !state.book?.acquirement ? "p-invalid" : ""}`}
              placeholder={language == "th" ? "กรุณาระบุการได้มาของหนังสือ" : "Please specify how the book was acquirement."}
            />
          </div>
          <div className="">
            <label>{translate.modaldate}</label>

            <Calendar
              locale="th"
              value={state.book?.book_date ? new Date(state.book?.book_date) : ""}
              // onChange={(e) => setState({ ...state, book: { ...state.book, book_date: e.target.value.toISOString().split('T')[0] }})}
              onChange={(e) => {
                const selectedDate = e.value;

                const formattedDate = `${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, "0")}-${String(
                  selectedDate.getDate()
                ).padStart(2, "0")}`;

                setState({
                  ...state,
                  book: {
                    ...state.book,
                    book_date: formattedDate,
                  },
                });
              }}
              pt={{
                input: {
                  root: {
                    className: "p-inputtext-sm w-full mb-2 rounded-full",
                  },
                },
              }}
              className={`p-inputtext-sm w-full mt-1 mb-2 rounded-full ${state.submitted && !state.book?.book_date ? "p-invalid" : ""}`}
              placeholder={language == "th" ? "กรุณาระบุวันที่นำเข้า" : "Please specify the import date of the book."}
              readOnlyInput
            />
          </div>
          <div className="">
            <label>{translate.modalStartDate}</label>

            <Calendar
              locale="th"
              value={state.book?.start_date ? new Date(state.book?.start_date) : ""}
              onChange={(e) => {
                const selectedDate = e.value;

                const formattedDate = `${selectedDate.getFullYear()}-${String(selectedDate.getMonth() + 1).padStart(2, "0")}-${String(
                  selectedDate.getDate()
                ).padStart(2, "0")}`;

                setState({
                  ...state,
                  book: {
                    ...state.book,
                    start_date: formattedDate,
                  },
                });
              }}
              pt={{
                input: {
                  root: {
                    className: "p-inputtext-sm w-full mb-2 rounded-full",
                  },
                },
              }}
              className={`p-inputtext-sm w-full mt-1 mb-2 rounded-full ${state.submitted && !state.book?.start_date ? "p-invalid" : ""}`}
              placeholder={language == "th" ? "กรุณาระบุวันที่เริ่มใช้" : "Please specify the date the book will be used."}
              readOnlyInput
            />
          </div>

          <div className="flex flex-col col-span-3">
            <label>{translate.modalKeyword}</label>

            <Chips
              value={Array.isArray(state.book?.keyword) ? state.book?.keyword : []}
              onChange={(e) =>
                setState({
                  ...state,
                  book: { ...state.book, keyword: e.value },
                })
              }
              pt={{
                // root: {container: { className: "p-inputtext-xs w-full mt-1 mb-2 rounded-full" }},
                container: {
                  className: "p-inputtext-xs w-full mt-1 mb-2 rounded-2xl flex flex-wrap text-wrap text-sm font-['Noto_Sans_Thai'] ",
                },
                input: { className: "flex flex-wrap text-wrap font-['Noto_Sans_Thai'] text-sm" },
              }}
              className={`${state.submitted && !state.book?.keyword ? "p-invalid" : ""}`}
              placeholder={language == "th" ? "กรุณาระบุคำสำคัญ" : "Please specify keywords."}
            />
          </div>
          <div className="flex flex-col col-span-3">
            <label>{translate.modalSynopsis}</label>
            <InputTextarea
              autoResize
              value={state.book?.synopsis || ""}
              onChange={(e) =>
                setState({
                  ...state,
                  book: { ...state.book, synopsis: e.target.value },
                })
              }
              rows={5}
              className={`p-inputtext-sm w-full mt-1 mb-2 rounded-2xl ${state.submitted && !state.book?.synopsis ? "p-invalid" : ""}`}
              placeholder={language == "th" ? "กรุณาระบุเนื้อหาโดยย่อ" : "Please specify synopsis."}
            />
          </div>
          <div className="">
            <label>{translate.modalTypeRef}</label>
            <Dropdown
              className={`p-inputtext-sm w-full mt-1 mb-2 rounded-full ${state.submitted && !state.book?.type_reference ? "p-invalid" : ""}`}
              value={state.book?.type_reference || ""}
              options={state.enumTypeRef}
              onChange={(e) =>
                setState({
                  ...state,
                  book: { ...state.book, type_reference: e.target.value },
                })
              }
              optionLabel={language == "th" ? "name" : "en"}
              optionValue="id"
              placeholder={language == "th" ? "กรุณาเลือกประเภทอ้างอิง" : "Please select the book reference type."}
              required
            />
          </div>
          <div className="flex flex-col col-span-3">
            <label>{translate.modalReference}</label>
            <InputTextarea
              autoResize
              value={state.book?.reference || ""}
              onChange={(e) =>
                setState({
                  ...state,
                  book: { ...state.book, reference: e.target.value },
                })
              }
              rows={5}
              className={`p-inputtext-sm w-full mt-1 mb-2 rounded-2xl ${state.submitted && !state.book?.reference ? "p-invalid" : ""}`}
              placeholder={language == "th" ? "กรุณาระบุอ้างอิง" : "Please specify references."}
            />
          </div>
        </div>
        <div className="p-2 flex justify-center m-auto">
          <Image
            className="p-3"
            src={state.book?.base64 || Image_null}
            alt="Image"
            preview
            width="250"
            // style={{ width: "auto", height: "20rem" }}
            pt={{
              preview: {
                style: {
                  width: "auto",
                  height: "40rem",
                },
              },
            }}
          />
        </div>
        <div className="flex justify-center items-center">
          <UploadFile onChange={resizeFile} />
        </div>
      </Dialog>
    </div>
  );
};

export default Modal;
