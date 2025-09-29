import axios from "axios";
import React, { useState, useEffect } from "react";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";
import 'react-toastify/dist/ReactToastify.css';
import PlotDetailsForm from "../forms/PlotDetailsForm";
import AdditionalDetailsForm from "../forms/AdditionalDetailsForm";
import LocationDetailsForm from "../forms/LocationDetailsForm";
import ShortDescriptionForm from "../forms/ShortDescriptionForm";
import LongDescriptionForm from "../forms/LongDescriptionForm";
import ImageUploadForm from "../forms/ImageUploadForm";
import TagsForm from "../forms/TagForm";
import AmenitiesForm from "../forms/AmenitiesForm";

const AddPlotWithLocation = () => {
    const userId = JSON.parse(localStorage.getItem("userId"));
    const token = localStorage.getItem("token");
    const navigate = useNavigate();
    const backendUrl = process.env.REACT_APP_BACKEND_URL;

    const [step, setStep] = useState(1);
    const [plotTypes, setPlotTypes] = useState([]);
    const [subTypes, setSubTypes] = useState([]);
    const [images, setImages] = useState([]);

    const [formData, setFormData] = useState({
        plot: {
            price: "",
            size: "",
            status: "",
            userId: ""
        },
        additionalDetails: {
            areaSqft: "",
            mobileNumber: "",
            nearby: "",
            addressLine1: "",
            addressLine2: ""
        },
        location: {
            name: "",
            city: "",
            country: "",
            pincode: "",
            state: ""
        },
        plotTypeId: "",
        subTypeId: "",
        tags: [],     
        amenities: [],   
        shortDescription: "",
        longDescription: ""
    });

    useEffect(() => {
        const fetchPlotTypes = async () => {
            try {
                const response = await axios.get(`${backendUrl}/plottypes`, {
                    headers: { Authorization: `Bearer ${token}` },
                });
                setPlotTypes(response.data);
            } catch (error) {
                toast.error("Error fetching plot types");
            }
        };
        fetchPlotTypes();
    }, [token]);

    useEffect(() => {
        const fetchSubTypes = async () => {
            if (formData.plotTypeId && token) {
                try {
                    const response = await axios.get(
                        `${backendUrl}/subtypes/plot-type/${formData.plotTypeId}`,
                        { headers: { Authorization: `Bearer ${token}` } }
                    );
                    setSubTypes(response.data);
                } catch (error) {
                    toast.error("Unable to fetch Subtypes");
                    setSubTypes([]);
                }
            } else {
                setSubTypes([]);
            }
        };
        fetchSubTypes();
    }, [formData.plotTypeId, token]);

    const handlePlotChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            plot: {
                ...prev.plot,
                [name]: value
            }
        }));
    };

    const handlePlotTypeChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            plotTypeId: e.target.value,
            subTypeId: ""
        }));
    };

    const handleSubTypeChange = (e) => {
        setFormData((prev) => ({
            ...prev,
            subTypeId: e.target.value
        }));
    };

    const handleAdditionalDetailsChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            additionalDetails: {
                ...prev.additionalDetails,
                [name]: value
            }
        }));
    };

    const handleLocationChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            location: {
                ...prev.location,
                [name]: value
            }
        }));
    };

    const handleDescriptionChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    };

    const validateStep = () => {
        switch (step) {
            case 1:
                if (!formData.plot.size.trim()) {
                    toast.error("Size is required");
                    return false;
                }
                if (!formData.plot.price || isNaN(formData.plot.price) || formData.plot.price <= 0) {
                    toast.error("Price must be a positive number");
                    return false;
                }
                if (!formData.plotTypeId) {
                    toast.error("Plot type is required");
                    return false;
                }
                if (!formData.subTypeId) {
                    toast.error("Sub type is required");
                    return false;
                }
                break;
            case 2:
                if (!formData.additionalDetails.areaSqft.trim()) {
                    toast.error("Area (sqft) is required");
                    return false;
                }
                if (!/^\d{10}$/.test(formData.additionalDetails.mobileNumber)) {
                    toast.error("Mobile number must be 10 digits");
                    return false;
                }
                if (!formData.additionalDetails.addressLine1.trim()) {
                    toast.error("Address line 1 is required");
                    return false;
                }
                break;
            case 3:
                if (!formData.location.name.trim()) {
                    toast.error("Location name is required");
                    return false;
                }
                if (!formData.location.city.trim()) {
                    toast.error("City is required");
                    return false;
                }
                if (!formData.location.state.trim()) {
                    toast.error("State is required");
                    return false;
                }
                if (!formData.location.country.trim()) {
                    toast.error("Country is required");
                    return false;
                }
                if (!/^\d{6}$/.test(formData.location.pincode)) {
                    toast.error("Pincode must be 6 digits");
                    return false;
                }
                break;
            case 5:
                if (!formData.shortDescription.trim()) {
                    toast.error("Short description is required");
                    return false;
                }
                if (formData.shortDescription.length > 255) {
                    toast.error("Short description can have max 255 characters");
                    return false;
                }
                break;
            case 6:
                if (!formData.longDescription.trim()) {
                    toast.error("Long description is required");
                    return false;
                }
                if (formData.longDescription.length > 2000) {
                    toast.error("Long description can have max 2000 characters");
                    return false;
                }
                break;
            case 8:
                if (images.length < 1) {
                    toast.error("At least one image must be uploaded");
                    return false;
                }
                break;
            default:
                break;
        }
        return true;
    };

    const handleSubmit = async () => {
        try {
            const data = new FormData();
            data.append("size", formData.plot.size);
            data.append("price", formData.plot.price);
            data.append("userId", userId);

            data.append("areaSqft", formData.additionalDetails.areaSqft);
            data.append("mobileNumber", formData.additionalDetails.mobileNumber);
            data.append("nearby", formData.additionalDetails.nearby || "");
            data.append("addressLine1", formData.additionalDetails.addressLine1);
            data.append("addressLine2", formData.additionalDetails.addressLine2 || "");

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
            formData.amenities.forEach(amenity => data.append("amenities", amenity));
            images.forEach(image => data.append("images", image));

            const res = await axios.post(`${backendUrl}/plots/with-location`, data, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "multipart/form-data",
                },
            });

            if (res.status === 200 || res.status === 201) {
                toast.success("🎉 Property added successfully! It will be reviewed by admin.", {
                    position: "top-center",
                    autoClose: 4000,
                });
                setTimeout(() => navigate("/userdashboard"), 2000);
            } else {
                toast.error("❌ Failed to add property. Please try again.");
            }
        } catch (error) {
            const response = error.response;
            if (response && response.status === 400 && response.data?.errors) {
                response.data.errors.forEach(err => {
                    const msg = err.message || err;
                    toast.error(`❌ ${msg}`, { position: "top-center", autoClose: 4000 });
                });
            } else {
                const message = response?.data?.error || 'Something went wrong!';
                toast.error(`❌ Error: ${message}`, {
                    position: "top-center",
                    autoClose: 4000,
                });
            }
        }
    };

    const stepTitles = [
        "Property Details", "Additional Info", "Location", "Tags",
        "Short Description", "Long Description", "Amenities", "Images"
    ];

    return (
        <div>
            <div className="container mb-4">
                <div className="text-center mb-3">
                    <h4 className="text-primary">Add New Property</h4>
                    <p className="text-muted">Step {step} of 8: {stepTitles[step - 1]}</p>
                </div>

                <div className="progress mb-3" style={{ height: "8px" }}>
                    <div
                        className="progress-bar bg-primary"
                        role="progressbar"
                        style={{ width: `${(step / 8) * 100}%` }}
                        aria-valuenow={step}
                        aria-valuemin="0"
                        aria-valuemax="8"
                    ></div>
                </div>

                <div className="d-flex justify-content-between align-items-center">
                    {stepTitles.map((title, index) => (
                        <div key={index} className="text-center" style={{ flex: 1 }}>
                            <div
                                className={`rounded-circle d-inline-flex align-items-center justify-content-center ${
                                    index + 1 <= step ? 'bg-primary text-white' : 'bg-light text-muted'
                                }`}
                                style={{ width: "30px", height: "30px", fontSize: "12px" }}
                            >
                                {index + 1}
                            </div>
                            <div className="mt-1" style={{ fontSize: "10px" }}>
                                {title.split(' ')[0]}
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {step === 1 && (
                <PlotDetailsForm
                    formData={formData}
                    plotTypes={plotTypes}
                    subTypes={subTypes}
                    handlePlotChange={handlePlotChange}
                    handlePlotTypeChange={handlePlotTypeChange}
                    handleSubTypeChange={handleSubTypeChange}
                    nextStep={() => {
                        if (validateStep()) setStep(2);
                    }}
                />
            )}

            {step === 2 && (
                <AdditionalDetailsForm
                    formData={formData}
                    handleAdditionalDetailsChange={handleAdditionalDetailsChange}
                    nextStep={() => {
                        if (validateStep()) setStep(3);
                    }}
                    prevStep={() => setStep(1)}
                />
            )}

            {step === 3 && (
                <LocationDetailsForm
                    formData={formData}
                    handleLocationChange={handleLocationChange}
                    nextStep={() => {
                        if (validateStep()) setStep(4);
                    }}
                    prevStep={() => setStep(2)}
                />
            )}

            {step === 4 && (
                <TagsForm
                    tags={formData.tags}
                    setTags={(updatedTags) =>
                        setFormData((prev) => ({
                            ...prev,
                            tags: updatedTags
                        }))
                    }
                    nextStep={() => setStep(5)}
                    prevStep={() => setStep(3)}
                />
            )}

            {step === 5 && (
                <ShortDescriptionForm
                    formData={formData}
                    handleDescriptionChange={handleDescriptionChange}
                    nextStep={() => {
                        if (validateStep()) setStep(6);
                    }}
                    prevStep={() => setStep(4)}
                />
            )}

            {step === 6 && (
                <LongDescriptionForm
                    formData={formData}
                    handleDescriptionChange={handleDescriptionChange}
                    nextStep={() => {
                        if (validateStep()) setStep(7);
                    }}
                    prevStep={() => setStep(5)}
                />
            )}

            {step === 7 && (
                <AmenitiesForm
                    selectedAmenities={formData.amenities}
                    handleAmenitiesChange={(updatedAmenities) =>
                        setFormData((prev) => ({
                            ...prev,
                            amenities: updatedAmenities
                        }))
                    }
                    nextStep={() => setStep(8)}
                    prevStep={() => setStep(6)}
                />
            )}

            {step === 8 && (
                <ImageUploadForm
                    images={images}
                    setImages={setImages}
                    handleSubmit={() => {
                        if (validateStep()) handleSubmit();
                    }}
                    prevStep={() => setStep(7)}
                />
            )}
        </div>
    );
};

export default AddPlotWithLocation;
