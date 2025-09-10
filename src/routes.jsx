// routes.jsx
import React from "react"
const routes = [
  { path: "/upload", key: "อัปโหลด", name: "อัปโหลด", component: React.lazy(() => import("./views/upload")) },
  { path: "/excel-upload", key: "อัปโหลดหนังสือ", name: "อัปโหลดหนังสือ", component: React.lazy(() => import("./views/excel-upload")) },
  { path: "/e-learning", key: "สื่อ", name: "สื่อ", component: React.lazy(() => import("./views/e-learning")) },
  { path: "/book", key: "หนังสือ", name: "หนังสือ", component: React.lazy(() => import("./views/book")) },
  { path: "/permission", key: "สิทธิ์", name: "สิทธิ์", component: React.lazy(() => import("./views/permission")) },
  { path: "/member", key: "สมาชิก", name: "สมาชิก", component: React.lazy(() => import("./views/member")) },
  { path: "/permission", key: "ประเภทการใช้งาน", name: "ประเภทการใช้งาน", component: React.lazy(() => import("./views/permission")) },
  { path: "/borrow-list", key: "รายการยืม-คืน", name: "รายการยืม-คืน", component: React.lazy(() => import("./views/borrow-list")) },
  { path: "/borrow", key: "ยืม-คืน", name: "ยืม-คืน", component: React.lazy(() => import("./views/borrow")) },
  { path: "/book-case", key: "ตู้หนังสือ", name: "ตู้หนังสือ", component: React.lazy(() => import("./views/book-case")) },
  { path: "/report-book", key: "พิมพ์รายงาน", name: "พิมพ์รายงาน", component: React.lazy(() => import("./views/report-book")) },
  { path: "/barcode-duwey", key: "บาร์โค้ดดิวอี้", name: "บาร์โค้ดดิวอี้", exact: true, component: React.lazy(() => import("./views/barcode")) },
  { path: "/", key: "หน้าหลัก", name: "หน้าหลัก", exact: true, component: React.lazy(() => import("./views/home")) },
]
export default routes
