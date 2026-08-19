import Enquiry from "../models/Enquiry.js";

export const createEnquiry = async (req, res) => {
  try {
    const { name, phone, serviceType } = req.body;

    if (!name || !phone || !serviceType) {
      return res.status(400).json({
        message: "Name, phone, and service type are required"
      });
    }

    const enquiry = await Enquiry.create(req.body);

    return res.status(201).json({
      message: "Enquiry submitted successfully",
      enquiry
    });
  } catch (error) {
    return res.status(500).json({
      message: "Unable to submit enquiry",
      error: error.message
    });
  }
};

export const getEnquiries = async (req, res) => {
  try {
    const enquiries = await Enquiry.find().sort({ createdAt: -1 });
    return res.json(enquiries);
  } catch (error) {
    return res.status(500).json({
      message: "Unable to fetch enquiries",
      error: error.message
    });
  }
};
