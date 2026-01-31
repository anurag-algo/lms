import React from "react";
import api from "../api/axiosInstance";
import { FileText, Download, AlertTriangle, Boxes, Clock } from "lucide-react";

export default function Reports() {
  const downloadReport = async (endpoint, fileName) => {
    try {
      const response = await api.get(`/reports/${endpoint}`, {
        responseType: "blob", // Critical for handling PDF files
      });

      // Create a link to download the PDF blob
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `${fileName}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (err) {
      alert(
        "Failed to generate report. Ensure the relevant microservice is running."
      );
    }
  };

  const reportTypes = [
    {
      title: "Daily Transactions",
      desc: "Summary of all books issued or returned today.",
      icon: <Clock className="text-blue-600" />,
      endpoint: "transactions/daily",
      fileName: "Daily_Report",
      color: "blue",
    },
    {
      title: "Overdue Report",
      desc: "List of members with pending fines and overdue books.",
      icon: <AlertTriangle className="text-red-600" />,
      endpoint: "overdue",
      fileName: "Overdue_Fines",
      color: "red",
    },
    {
      title: "Inventory Summary",
      desc: "Total stock vs available copies for all titles.",
      icon: <Boxes className="text-indigo-600" />,
      endpoint: "inventory",
      fileName: "Inventory_Summary",
      color: "indigo",
    },
  ];

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-slate-800 flex items-center gap-3">
          <FileText className="text-slate-600" /> Reports & Analytics
        </h1>
        <p className="text-slate-500 mt-2">
          Generate and download official library documentation in PDF format.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {reportTypes.map((report) => (
          <div
            key={report.title}
            className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:shadow-md transition-all flex flex-col justify-between"
          >
            <div>
              <div
                className={`p-4 bg-${report.color}-50 w-fit rounded-2xl mb-4`}
              >
                {report.icon}
              </div>
              <h3 className="font-bold text-lg text-slate-800 mb-2">
                {report.title}
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                {report.desc}
              </p>
            </div>

            <button
              onClick={() => downloadReport(report.endpoint, report.fileName)}
              className="mt-6 w-full flex items-center justify-center gap-2 bg-slate-900 text-white py-3 rounded-xl font-semibold hover:bg-slate-800 transition-colors"
            >
              <Download size={18} /> Download PDF
            </button>
          </div>
        ))}
      </div>

      <div className="bg-amber-50 border border-amber-200 p-6 rounded-2xl flex gap-4">
        <AlertTriangle className="text-amber-600 shrink-0" />
        <p className="text-sm text-amber-800">
          <strong>Note:</strong> Report generation requires the{" "}
          <strong>API Gateway</strong> and the specific{" "}
          <strong>Microservices</strong> (Circulation, Fines, or Books) to be
          active to aggregate data.
        </p>
      </div>
    </div>
  );
}
