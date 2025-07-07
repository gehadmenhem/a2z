
import { Descriptions } from "antd";

const featureLabels = {
  remote_start: "Remote Start",
  remote_lock_unlock: "Remote Lock/Unlock",
  heated_steering_wheel: "Heated Steering Wheel",
  heated_ventilated_seats: "Heated and Ventilated Seats",
  camera_system: "360-Degree Camera System",
  speed_alerts: "Speed Alerts",
  bluetooth: "Bluetooth Connectivity",
  carplay_android: "Wireless Apple CarPlay & Android Auto",
  screen_personalization: "Control Screen Personalization",
  multi_vehicle_control: "Multiple Vehicle Control",
};

export default function FeaturesDescription({ features }) {
  const featureNames = features.map(f => featureLabels[f]).filter(Boolean);

  return (
    <Descriptions title="Car Features" bordered column={1}>
      <Descriptions.Item label="Extra Features">
        {featureNames.length ? featureNames.join(", ") : "No features selected"}
      </Descriptions.Item>
    </Descriptions>
  );
}


