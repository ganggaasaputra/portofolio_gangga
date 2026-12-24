import { createMetadata } from "../../seo";

export const metadata = createMetadata({
  title: "Laptop Sales Forecasting System",
  description:
    "Case study of a web application that forecasts monthly laptop sales with Triple Exponential Smoothing, built with React, Node.js, Express, and MySQL.",
  path: "/project/sales-forecast",
});

export default function SalesForecastLayout({ children }) {
  return children;
}
