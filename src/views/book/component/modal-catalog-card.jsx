import React, { useState, useEffect } from "react";
import { Dialog, Button, Checkbox } from "primereact";
import pdfAuthorCard from "./pdf-author-card";
import pdfCatalogCard from "./pdf-catalog-card";
import pdfTitleCard from "./pdf-title-card";
import { translateBook } from "./translater";
import { BookModel } from "../../../models";

const language = localStorage.getItem("language") || "th";
const translate = translateBook.modal[language];
const book_model = new BookModel();

const ModalCatalogCard = (props) => {
  const { data } = props;
  const [state, setState] = useState({ card_type: [], book: [] });

  const cardType = [
    { id: "1", name: "บัตรรายการ", en: "Catalog Card" },
    { id: "2", name: "บัตรผู้แต่ง", en: "Author Card" },
    { id: "3", name: "บัตรหัวเรื่อง", en: "Title Card" },
  ];

  useEffect(() => {
    const fetchData = async () => {
      if (data) {
        setState({ ...state, book: data });
      }
    };
    fetchData();
  }, []);

  const handleClose = () => {
    props.onClose();
  };

  const onSubmit = async () => {
    try {
      const updatedBooks = state.book.map((item) => {
        let catalog_card = (parseInt(item.catalog_card, 10) || 0);
        let author_card = (parseInt(item.author_card, 10) || 0);
        let title_card = (parseInt(item.title_card, 10) || 0);
  
        if (state.card_type.includes("1")) {
          catalog_card += 1;
        }
        if (state.card_type.includes("2")) {
          author_card += 1;
        }
        if (state.card_type.includes("3")) {
          title_card += 1;
        }
  
        return {
          ...item,
          catalog_card,
          author_card, 
          title_card,  
        };
      });
  
      let res = await book_model.updateCatalogCardById(updatedBooks)
      if(res.require){
        location.reload();
      }
      if (state.card_type.includes("1")) {
        pdfCatalogCard({ data: data });
      }
      if (state.card_type.includes("2")) {
        pdfAuthorCard({ data: data });
      }
      if (state.card_type.includes("3")) {
        pdfTitleCard({ data: data });
      }

      handleClose();
 
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div>
      <Dialog
        visible={props.isShow}
        onHide={() => handleClose()}
        header={language == "th" ? "เลือกประเภทบัตรรายการ" : "Select Card Type"}
        footer={() => (
          <>
            <Button severity="primary" className="m-1" label={translate.modalSubmit} onClick={onSubmit} disabled={state.card_type.length < 1} />
            <Button severity="danger" className="m-1" label={translate.modalCancel} onClick={handleClose} />
          </>
        )}
        className="w-[60vh]"
      >
        {cardType.map((type) => {
          return (
            <div key={type.id} className="flex align-items-center">
              <Checkbox
                inputId={type.id}
                name="card_type"
                value={type.id}
                onChange={(e) => {
                  const selectedCardType = state.card_type || [];
                  const newCardType = e.target.checked ? [...selectedCardType, type.id] : selectedCardType.filter((id) => id !== type.id);
                  setState({
                    ...state,
                    card_type: newCardType,
                  });
                }}
                checked={state.card_type?.includes(type.id) || false}
              />
              <label htmlFor={type.id} className="ml-2">
                {language == "th" ? type.name : type.en}
              </label>
            </div>
          );
        })}
      </Dialog>
    </div>
  );
};

export default ModalCatalogCard;
