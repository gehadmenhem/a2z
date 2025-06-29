import React, { useState, useEffect } from 'react';
import { Modal, Carousel, notification, Spin, ConfigProvider, Descriptions } from 'antd';
import api from '../../api/apiCalls';
import './imageCarouselModal.css';

export default function ImageCarouselModal({ open, onClose, startIndex = 0, carInfo }) {
  const [carImages, setCarImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(startIndex);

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
        setCurrentSlide(startIndex); // Reset current slide on new images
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
  }, [carInfo, open, startIndex]);

  const bufferToBase64 = async (buffer) => {
    const bytes = new Uint8Array(buffer.data);
    const binary = bytes.reduce((acc, byte) => acc + String.fromCharCode(byte), '');
    return btoa(binary);
  };

  return (
    <Modal
      title="Car Details"
      open={open}
      onCancel={onClose}
      footer={null}
      centered
      className="responsive-modal"
      bodyStyle={{ padding: 0 }}
    >
      <div className="hidden-scroll">
        {loading ? (
          <div style={{ textAlign: 'center', padding: '100px 0' }}>
            <Spin size="large" />
          </div>
        ) : (
          <>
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
              <div style={{ position: 'relative' }}>
                <Carousel
                  initialSlide={startIndex}
                  afterChange={index => setCurrentSlide(index)}
                  arrows
                >
                  {carImages.map((base64, index) => (
                    <div key={index} style={{ textAlign: 'center' }}>
                      <img
                        src={`data:image/jpeg;base64,${base64}`}
                        alt={`Car image ${index + 1}`}
                        className="carousel-image"
                        style={{ width: '100%' }}
                      />
                    </div>
                  ))}
                </Carousel>

                {/* Image counter overlay */}
               <div className="image-counter"> {currentSlide + 1} / {carImages.length}</div>
              </div>
              </ConfigProvider>
                   <Descriptions
    column={1}
  
  >
           <Descriptions.Item  label="Price">
  <h5 className="card__model" style={{ margin: 0 }}>
    {carInfo?.new_price ? (
      <>
        <span className="old-price" >
          {carInfo?.price} CAD
        </span>
        <span className="new-price" >
          {carInfo?.new_price} CAD
        </span>
      </>
    ) : (
      <span className="new-price" >
        {carInfo?.price} CAD
      </span>
    )}
                  </h5>
                 
                </Descriptions.Item>
                 </Descriptions>
              <div className="descriptions-section" style={{ padding: 16 }}>
              <Descriptions column={2} labelStyle={{ fontWeight: 600 }}>
                <Descriptions.Item label="Make">{carInfo?.make || ''}</Descriptions.Item>
                <Descriptions.Item label="Model">{carInfo?.model || ''}</Descriptions.Item>
                <Descriptions.Item label="Body Type">{carInfo?.body_type || ''}</Descriptions.Item>
                <Descriptions.Item label="Trim">{carInfo?.trim || ''}</Descriptions.Item>
                <Descriptions.Item label="Transmission">{carInfo?.transmission || ''}</Descriptions.Item>
                <Descriptions.Item label="Condition">{carInfo?.condition || ''}</Descriptions.Item>
                <Descriptions.Item label="Year">{carInfo?.year || ''}</Descriptions.Item>
                <Descriptions.Item label="Kilometers">
                {carInfo?.mileage ? carInfo.mileage.toLocaleString() + ' KM' : ''}
                </Descriptions.Item>
                <Descriptions.Item label="Fuel Type">{carInfo?.fuel_type || ''}</Descriptions.Item>
                <Descriptions.Item label="Engine">{carInfo?.engine || ''}</Descriptions.Item>
                <Descriptions.Item label="VIN">{carInfo?.vin_number || ''}</Descriptions.Item>
                <Descriptions.Item label="Exterior Color">{carInfo?.exterior_color || ''}</Descriptions.Item>
                <Descriptions.Item label="Interior Color">{carInfo?.interior_color || ''}</Descriptions.Item>
                <Descriptions.Item label="Stock Number">{carInfo?.stock_number || ''}</Descriptions.Item>
                </Descriptions>
                
                  <Descriptions
    column={1}
    title="Description"
    labelStyle={{ fontWeight: 600 }}
    contentStyle={{ color: 'rgba(0, 0, 0, 0.75)', fontStyle: 'italic' }}
    style={{ marginTop: 24 }}
  >
    <Descriptions.Item>
      {carInfo?.description || 'No description available.'}
    </Descriptions.Item>
  </Descriptions>
            </div>
          </>
        )}
      </div>
    </Modal>
  );
}
