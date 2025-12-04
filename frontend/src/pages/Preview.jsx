import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Auckland from "../components/templates/Auckland";
import Princeton from "../components/templates/Princeton";
import axios from "../services/axiosInstance"; // zaten token otomatik eklenecek

const Preview = () => {
  const { templateName } = useParams();
  const [cvData, setCvData] = useState(null);

  useEffect(() => {
    const fetchCV = async () => {
      try {
        const response = await axios.get("/full-cv"); // ✅ sadece endpoint, token otomatik
        setCvData(response.data);
      } catch (error) {
        console.error("CV verisi alınamadı:", error.response || error);
      }
    };

    fetchCV();
  }, []);

  if (!cvData) return <div>Loading CV preview...</div>;

  switch (templateName) {
    case "auckland":
      return <Auckland data={cvData} />;
    case "princeton":
      return <Princeton data={cvData} />;
    default:
      return <div>Template not found.</div>;
  }
};

export default Preview;
