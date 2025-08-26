import { useAuth, useClerk, useUser } from "@clerk/clerk-react";
import axios from "axios";
import { createContext, useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export const AppContext = createContext();

const AppContextProvider = (props) => {
  const [credit, setCredit] = useState(false);
  const [image, setImage] = useState(false);
  const [resultImage, setResultImage] = useState(false);

  const backendUrl = import.meta.env.VITE_BACKEND_URL.replace(/\/$/, "");
  const navigate = useNavigate();

  const { getToken } = useAuth();
  const { isSignedIn } = useUser();
  const { openSignIn } = useClerk();

  const loadCreditsData = async () => {
    try {
      const token = await getToken();
      const { data } = await axios.get(`${backendUrl}/api/user/credits`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (data.success) setCredit(data.credits);
    } catch (error) {
      console.log(error);
      toast.error(error.message);
    }
  };

  const removeBg = async (imgFile) => {
    try {
      if (!isSignedIn) return openSignIn();

      setImage(imgFile);
      setResultImage(false);
      navigate("/result");

      const token = await getToken();
      const formData = new FormData();
      if (imgFile) formData.append("image", imgFile);

      const { data } = await axios.post(`${backendUrl}/api/image/remove-bg`, formData, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (data.success) {
        setResultImage(data.resultImage);
        if (data.creditBalance !== undefined) setCredit(data.creditBalance);
      } else {
        toast.error(data.message);
        if (data.creditBalance !== undefined) setCredit(data.creditBalance);
        if (data.creditBalance === 0) navigate("/buy");
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  const value = {
    credit,
    setCredit,
    loadCreditsData,
    backendUrl,
    image,
    setImage,
    removeBg,
    resultImage,
    setResultImage,
  };

  return <AppContext.Provider value={value}>{props.children}</AppContext.Provider>;
};

export default AppContextProvider;
