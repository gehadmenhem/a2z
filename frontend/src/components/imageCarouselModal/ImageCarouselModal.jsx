import React, { useState, useEffect } from 'react';
import { Modal, Carousel, notification, Spin, ConfigProvider } from 'antd';
import api from '../../api/apiCalls';
import './imageCarouselModal.css'; // For any extra custom styling

export default function ImageCarouselModal({ open, onClose, startIndex = 0, carInfo }) {
  const [carImages, setCarImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getCarInfo(vin_number) {
      setLoading(true);
      try {
        const response = await api.getinventoryImages(vin_number);
        const allImages = [];

        if (response) {
          for (const buffer of response) {
            const imageBase64 = await bufferToBase64(buffer.imageBuffer);
            allImages.push(imageBase64);
          }
        }

        setCarImages(allImages);
      } catch (error) {
        notification.error({
          message: 'Error',
          description: error?.message,
          duration: 5,
        });
      } finally {
        setLoading(false);
      }
    }

    if (carInfo?.vin_number && open) {
      getCarInfo(carInfo.vin_number);
    }
  }, [carInfo, open]);

  const bufferToBase64 = async (buffer) => {
    const bytes = new Uint8Array(buffer.data);
    const binary = bytes.reduce((acc, byte) => acc + String.fromCharCode(byte), '');
    return btoa(binary);
  };

  return (
    <>
    
    <Modal
      open={open}
      onCancel={onClose}
      width={800}
      centered
      bodyStyle={{
        backgroundColor: "grey",
        padding: 0,
      }}
    >
      
      {loading ? (
        <div style={{ textAlign: 'center', padding: '100px 0' }}>
          <Spin size="large" />
        </div>
      ) : (
        <ConfigProvider
          theme={{
            components: {
              Carousel: {
                arrowSize: 40,
                arrowOffset: 2,
                dotHeight: 10,
                dotWidth: 10,
                dotActiveWidth: 20,
                dotGap: 6,
              },
            },
          }}
        >
          <Carousel initialSlide={startIndex} arrows>
            {carImages.map((base64, index) => (
              <div key={index} style={{ textAlign: 'center' }}>
                <img
                  src={`data:image/jpeg;base64,${base64}`}
                  alt={`Car image ${index + 1}`}
                  style={{
                    width: '100%',
                    height: '500px',
                    objectFit: 'contain',
                  }}
                />
              </div>
            ))}
          </Carousel>
        </ConfigProvider>

          
      )}
      <p style={{color:"white"}}>{carInfo?.vin_number}</p>
    </Modal>
    </>
  );
}
