import Merchant from "../models/Merchant.js";
import Payment from "../models/Payment.js";

const pick = ({ name, phone, businessType, location } = {}) =>
  ({ name, phone, businessType, location });

const send = (res, doc) =>
  doc ? res.json(doc) : res.status(404).json({ message: "Merchant not found" });

export const list = async (req, res) =>
  res.json(await Merchant.find().sort({ createdAt: -1 }));

export const create = async (req, res) =>
  res.status(201).json(await Merchant.create(pick(req.body)));

export const getOne = async (req, res) =>
  send(res, await Merchant.findById(req.params.id));

export const update = async (req, res) =>
  send(res, await Merchant.findByIdAndUpdate(req.params.id, pick(req.body), {
    returnDocument: "after",
    runValidators: true,
  }));

export const remove = async (req, res) => {
  const merchant = await Merchant.findByIdAndDelete(req.params.id);
  if (merchant) await Payment.deleteMany({ merchantId: merchant._id });
  send(res, merchant);
};
