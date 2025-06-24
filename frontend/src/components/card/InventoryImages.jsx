import React,{useEffect, useState} from "react";
import "./card.css";
import CarInventoryProperties from "./CarInventoryProperties";
import api from "../../api/apiCalls"
import { notification } from "antd";

function InventoryImages() {
const [inventoryData,setInventoryData]=useState([])
  useEffect(() => {
    const getInventory = async () => {
      try {
        const response = await api.getAllinventory()
       
        setInventoryData(response);
      } catch (error) {
          notification.error({
         message: 'Error',
         description:  error?.message,
         duration: 5, // display for 5 seconds
      });
    };
  }
    getInventory();
  }, [inventoryData]); // empty dependency array = run once on mount
  return (
    <div className="cards">
      <h1>Check out these EPIC Destinations!</h1>
      <div className="cards__container">
        <div className="cards__wrapper">
          <ul className="cards__items">
          {inventoryData.map((item) => (
  <CarInventoryProperties
    key={item.vin_number}
    src={item.src}
    text={item.description}
    label={item.model}
    path={item.path}
  />
))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default InventoryImages;
