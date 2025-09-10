import * as translater from "./translater";

const accessMenu = ({ PERMISSIONS }) => {

  const menuItems = []
  const language = localStorage.getItem("language") || "th"
  const developMode = true
  const _checkPermission = (data) => {
    if (Array.isArray(PERMISSIONS)) {
      const permission = PERMISSIONS.find(
        (item) => item.menu_name_en == data && item.permission_view === 1
      );
      return permission !== undefined;
    }
    return false;
  };

  if (_checkPermission("home") || true) {
    menuItems.push({
      tag: "NavItem",
      imgBlack: "/image/home_w.png",
      imgWhite: "/image/home_b.png",
      alt: translater.layout[0].sideBar[language].home,
      altEng: "",
      to: "/",
    });
  }

  if (_checkPermission("book") || developMode) {
    menuItems.push({
      tag: "NavItem",
      imgWhite: "/image/book-w.png",
      imgBlack: "/image/book-b.png",
      altEng: "book",
      alt: translater.layout[0].sideBar[language].bookList,
      to: "/book",
    });
  }
  if (_checkPermission("report-book") || developMode) {
    menuItems.push({
      tag: "NavItem",
      imgBlack: "/image/download-file-b.png",
      imgWhite: "/image/download-file-w.png",
      altEng: "report-book",
      alt: translater.layout[0].sideBar[language].printReport,
      to: "/report-book",
    });
  }
  if (_checkPermission("barcode-duwey") || developMode) {
    menuItems.push({
      tag: "NavItem",
      imgBlack: "/image/bar-code-b.png",
      imgWhite: "/image/bar-code-w.png",
      altEng: "barcode-duwey",
      alt: translater.layout[0].sideBar[language].barcodeDewey,
      to: "/barcode-duwey",
    })
  }
  if (_checkPermission("excel-upload") || developMode) {
    menuItems.push({
      tag: "NavItem",
      imgWhite: "/image/upload-w.png",
      imgBlack: "/image/upload-b.png",
      altEng: "excel-upload",
      alt: translater.layout[0].sideBar[language].uploadBook,
      to: "/excel-upload",
    });
  }

  if (_checkPermission("permission") || developMode) {
    menuItems.push({
      tag: "NavItem",
      imgBlack: "/image/user_white.png",
      imgWhite: "/image/user-normal-w.png",
      altEng: "permission",
      alt: translater.layout[0].sideBar[language].userType,
      to: "/permission",
    });
  }
  return menuItems;
};

export default accessMenu;
