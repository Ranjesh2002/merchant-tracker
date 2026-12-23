import Merchant from "../models/Merchant.js";
import Payment from "../models/Payment.js";
import { calculateScore } from "../services/scoreService.js";

const pick = (body = {}) =>
  Object.fromEntries(
    ["billType", "amount", "dueDate", "paidDate"]
      .filter((key) => body[key] !== undefined)
      .map((key) => [key, body[key]])
  );

const notFound = (res, what) => res.status(404).json({ message: `${what} not found` });

export const list = async (req, res) => {
  if (!(await Merchant.exists({ _id: req.params.id }))) return notFound(res, "Merchant");
  res.json(await Payment.find({ merchantId: req.params.id }).sort({ dueDate: -1 }));
};

export const create = async (req, res) => {
  if (!(await Merchant.exists({ _id: req.params.id }))) return notFound(res, "Merchant");
  res.status(201).json(await Payment.create({ ...pick(req.body), merchantId: req.params.id }));
};

export const update = async (req, res) => {
  const payment = await Payment.findById(req.params.id);
  if (!payment) return notFound(res, "Payment");
  payment.set(pick(req.body));
  res.json(await payment.save());
};

export const remove = async (req, res) => {
  const payment = await Payment.findByIdAndDelete(req.params.id);
  payment ? res.json(payment) : notFound(res, "Payment");
};

export const score = async (req, res) => {
  if (!(await Merchant.exists({ _id: req.params.id }))) return notFound(res, "Merchant");
  res.json(calculateScore(await Payment.find({ merchantId: req.params.id })));
};
