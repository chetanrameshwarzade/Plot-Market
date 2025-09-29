import axios from "axios";
import React, { useState, useEffect } from "react";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate, useParams } from "react-router-dom";
import 'react-toastify/dist/ReactToastify.css';
import PlotDetailsForm from "../forms/PlotDetailsForm";
import AdditionalDetailsForm from "../forms/AdditionalDetailsForm";
import LocationDetailsForm from "../forms/LocationDetailsForm";
import ShortDescriptionForm from "../forms/ShortDescriptionForm";
import LongDescriptionForm from "../forms/LongDescriptionForm";
import ImageUploadForm from "../forms/ImageUploadForm";
import TagsForm from "../forms/TagForm";
import AmenitiesForm from "../forms/AmenitiesForm";

const EditPlotWithLocation = () => {
  const { plotId } = useParams();
  const token = localStorage.getItem("token");
  const navigate = useNavigate();
  const backendUrl = process.env.REACT_APP_BACKEND_URL;

  const [step, setStep] = useState(1);
  const [plotTypes, setPlotTypes] = useState([]);
  const [subTypes, setSubTypes] = useState([]);
  const [images, setImages] = useState([]);
  const [formData, setFormData] = useState({
    plot: {},
    additionalDetails: {},
    location: {},
    plotTypeId: "",
    subTypeId: "",
    tags: [],
    amenities: [],
    shortDescription: "",
    longDescription: ""
  });

  // Fetch initial data
  useEffect(() => {
    const fetchInitialData = async () => {
      try {
        const [plotRes, typeRes] = await Promise.all([
          axios.get(`${backendUrl}/plots/allPlots/${plotId}`, {
            headers: { Authorization: `Bearer ${token}` }
          }),
          axios.get(`${backendUrl}/plottypes`, {
            headers: { Authorization: `Bearer ${token}` }
          })
        ]);

        const plotData = plotRes.data;
        setFormData({
          plot: {
            price: plotData.price,
            size: plotData.size,
            status: plotData.status
          },
          additionalDetails: {
            areaSqft: plotData.areaSqft,
            mobileNumber: plotData.mobileNumber,
            nearby: plotData.nearby,
            addressLine1: plotData.addressLine1,
            addressLine2: plotData.addressLine2
          },
          location: {
            name: plotData.locationName,
            city: plotData.city,
            country: plotData.country,
            pincode: plotData.pincode,
            state: plotData.state
          },
          plotTypeId: plotData.plotTypeId,
          subTypeId: plotData.subTypeId,
          tags: plotData.tags || [],
          amenities: plotData.amenities || [],
          shortDescription: plotData.shortDescription,
          longDescription: plotData.longDescription
        });

        setPlotTypes(typeRes.data);
        setImages(plotData.imagePaths || []);
      } catch (err) {
        toast.error("Failed to load plot data");
      }
    };

    fetchInitialData();
  }, [plotId, token]);

  useEffect(() => {
    const fetchSubTypes = async () => {
      if (formData.plotTypeId) {
        try {
          const res = await axios.get(
            `${backendUrl}/subtypes/plot-type/${formData.plotTypeId}`,
            { headers: { Authorization: `Bearer ${token}` } }
          );
          setSubTypes(res.data);
        } catch (err) {
          toast.error("Unable to fetch subtypes");
          setSubTypes([]);
        }
      }
    };
    fetchSubTypes();
  }, [formData.plotTypeId, token]);

  const handleSubmit = async () => {
    try {
      const data = new FormData();
      data.append("size", formData.plot.size);
      data.append("price", formData.plot.price);
      data.append("status", formData.plot.status);

      data.append("areaSqft", formData.additionalDetails.areaSqft);
      data.append("mobileNumber", formData.additionalDetails.mobileNumber);
      data.append("nearby", formData.additionalDetails.nearby);
      data.append("addressLine1", formData.additionalDetails.addressLine1);
      data.append("addressLine2", formData.additionalDetails.addressLine2);

      data.append("name", formData.location.name);
      data.append("city", formData.location.city);
      data.append("state", formData.location.state);
      data.append("country", formData.location.country);
      data.append("pincode", formData.location.pincode);

      data.append("plotTypeId", formData.plotTypeId);
      data.append("subTypeId", formData.subTypeId);

      data.append("shortDescription", formData.shortDescription);
      data.append("longDescription", formData.longDescription);

      formData.tags.forEach(tag => data.append("tags", tag));
      formData.amenities.forEach(am => data.append("amenities", am));
      images.forEach(img => {
        if (typeof img !== "string") { 
          data.append("images", img);
        }
      });

      await axios.put(`${backendUrl}/plots/${plotId}`, data, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "multipart/form-data"
        }
      });

      toast.success("Plot updated successfully!");
      navigate("/your-plots");
    } catch (err) {
      toast.error("Update failed");
    }
  };

  // Form rendering same as AddPlotWithLocation (replace nextStep/prevStep handlers as needed)

  return (
    <div>
      <div style={{ textAlign: "center", marginBottom: "20px", fontSize: "18px", color: "#555" }}>
        Step {step} of 8
      </div>

      {step === 1 && (
        <PlotDetailsForm
          formData={formData}
          plotTypes={plotTypes}
          subTypes={subTypes}
          handlePlotChange={(e) => setFormData(prev => ({ ...prev, plot: { ...prev.plot, [e.target.name]: e.target.value } }))}
          handlePlotTypeChange={(e) => setFormData(prev => ({ ...prev, plotTypeId: e.target.value, subTypeId: "" }))}
          handleSubTypeChange={(e) => setFormData(prev => ({ ...prev, subTypeId: e.target.value }))}
          nextStep={() => setStep(2)}
        />
      )}

      {step === 2 && (
        <AdditionalDetailsForm
          formData={formData}
          handleAdditionalDetailsChange={(e) => setFormData(prev => ({ ...prev, additionalDetails: { ...prev.additionalDetails, [e.target.name]: e.target.value } }))}
          nextStep={() => setStep(3)}
          prevStep={() => setStep(1)}
        />
      )}

      {step === 3 && (
        <LocationDetailsForm
          formData={formData}
          handleLocationChange={(e) => setFormData(prev => ({ ...prev, location: { ...prev.location, [e.target.name]: e.target.value } }))}
          nextStep={() => setStep(4)}
          prevStep={() => setStep(2)}
        />
      )}

      {step === 4 && (
        <TagsForm
          tags={formData.tags}
          setTags={(tags) => setFormData(prev => ({ ...prev, tags }))}
          nextStep={() => setStep(5)}
          prevStep={() => setStep(3)}
        />
      )}

      {step === 5 && (
        <ShortDescriptionForm
          formData={formData}
          handleDescriptionChange={(e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))}
          nextStep={() => setStep(6)}
          prevStep={() => setStep(4)}
        />
      )}

      {step === 6 && (
        <LongDescriptionForm
          formData={formData}
          handleDescriptionChange={(e) => setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))}
          nextStep={() => setStep(7)}
          prevStep={() => setStep(5)}
        />
      )}

      {step === 7 && (
        <AmenitiesForm
          selectedAmenities={formData.amenities}
          handleAmenitiesChange={(amenities) => setFormData(prev => ({ ...prev, amenities }))}
          nextStep={() => setStep(8)}
          prevStep={() => setStep(6)}
        />
      )}

      {step === 8 && (
        <ImageUploadForm
          images={images}
          setImages={setImages}
          handleSubmit={handleSubmit}
          prevStep={() => setStep(7)}
        />
      )}

      <ToastContainer position="top-center" autoClose={3000} />
    </div>
  );
};

export default EditPlotWithLocation;
