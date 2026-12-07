
import React, { useState, useEffect } from "react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import MapView from "../components/MapView";
import DataTable from "../components/DataTable";
import Footer from "../components/Footer";
import config from "../config";

const SolarDashboard = () => {
  const [selectedLayer, setSelectedLayer] = useState("Solar:upneda");
  const [opacity, setOpacity] = useState(1);
  const [baseMap, setBaseMap] = useState("osm");
  const [tableData, setTableData] = useState([]);
  const [mouseCoords, setMouseCoords] = useState(null);
  const [totalCount, setTotalCount] = useState(0);
  const [summaryData, setSummaryData] = useState({});
const [CapacityData, setCapacityData] = useState({});
const [selectedFeatureId, setSelectedFeatureId] = useState(null);
const [summaryError, setSummaryError] = useState("");


useEffect(() => {
  const fetchData = async () => {
    try {
      const response = await fetch(`${config.API_BASE_URL}/solar/summary`);
      if (!response.ok) {
        throw new Error(`Solar summary request failed (${response.status})`);
      }

      const { layers } = await response.json();
      if (!Array.isArray(layers)) {
        throw new Error("Solar summary response is invalid");
      }

      const countResults = {};
      const metricResults = {};
      for (const item of layers) {
        countResults[item.layer] = item.count;
        metricResults[item.layer] = item.total;
      }

      setSummaryData(countResults);
      setCapacityData(metricResults);
      setSummaryError("");
    } catch (error) {
      console.error("Solar summary request failed:", error);
      setSummaryData({});
      setCapacityData({});
      setSummaryError("Solar summary is unavailable. Check the API and GeoServer connection.");
    }
  };

  fetchData();
}, []);


  return (
    <div style={{ height: "100vh", display: "flex", flexDirection: "column", overflow: "hidden" }}>

      <Header />

      {/* Main Layout */}
      <div style={{ display: "flex", flex: 1 }}>

        {/* Sidebar 20% */}
       <Sidebar
  selectedLayer={selectedLayer}
  setSelectedLayer={setSelectedLayer}
  opacity={opacity}
  setOpacity={setOpacity}
  setBaseMap={setBaseMap}
  baseMap={baseMap}
  mouseCoords={mouseCoords}  
  totalCount={totalCount} 
  CapacityData={CapacityData} 
  summaryData={summaryData}
  summaryError={summaryError}
   // ✅ ADD THIS
/>

        <MapView
          selectedLayer={selectedLayer}
          opacity={opacity}
          baseMap={baseMap}
          setTableData={setTableData}
          setMouseCoords={setMouseCoords}
          setTotalCount={setTotalCount}
          selectedFeatureId={selectedFeatureId}
  setSelectedFeatureId={setSelectedFeatureId}

        />

       <DataTable data={tableData}
        selectedLayer={selectedLayer} 
       selectedFeatureId={selectedFeatureId}
  setSelectedFeatureId={setSelectedFeatureId}
/>

      </div>
      <Footer/>
    </div>
  );
};

export default SolarDashboard;