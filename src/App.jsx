import { useEffect, useState } from "react";
import CoderLogin from "./components/CoderLogin";
import axios from "axios";

function App() {
  const [coderData, setCoderData] = useState(null);

  const handleCoderData = (data) => {
    console.log("Data in handler before set: ", data);
    setCoderData(data);
  };

  useEffect(() => {
    const sendCoderData = async () => {
      try {
        const response = await axios.post(
          "http://localhost:8000/api/coders/create",
          coderData
        );
        console.log("Response.Data:", response.data);
      } catch (err) {
        console.log("Error during Post api call", err);
        resizeBy.status(500).send({
          message: "Error during post api call",
        });
      }
    };
    if (coderData) {
      console.log("Updated coderData", coderData);
      sendCoderData();
    }
  }, [coderData]);

  const getAllCoder = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8000/api/coders/fetch"
      );
      console.log("Get all coders:", response.data);
    } catch (err) {
      console.log("Error during fetch all", err);
      resizeBy.status(500).send({
        message: "Error during fetch all coders",
      });
    }
  };
  useEffect(() => {
    getAllCoder();
  });

  return (
    <div>
      <CoderLogin onFormSubmit={handleCoderData} />
    </div>
  );
}

export default App;
