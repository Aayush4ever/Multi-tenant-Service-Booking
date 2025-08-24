import { Request, Response } from "express";
import { Service } from "../models/Service.js";
import { StatusCodes } from "http-status-codes";

export const createService = async (req: Request, res: Response) => {
  const { title, description, price } = req.body;

  const service = await Service.create({
    title,
    description,
    price,
    provider: req.user!.id,
  });

  res.status(StatusCodes.CREATED).json(service);
};

export const updateService = async (req: Request, res: Response) => {
  const { id } = req.params;
  const { title, description, price } = req.body;

  const service = await Service.findOneAndUpdate(
    { _id: id, provider: req.user!.id },
    { title, description, price },
    { new: true }
  );

  if (!service) {
    return res
      .status(StatusCodes.NOT_FOUND)
      .json({ message: "Service not found or unauthorized" });
  }

  res.json(service);
};

export const deleteService = async (req: Request, res: Response) => {
  const { id } = req.params;

  const service = await Service.findOneAndDelete({
    _id: id,
    provider: req.user!.id,
  });

  if (!service) {
    return res
      .status(StatusCodes.NOT_FOUND)
      .json({ message: "Service not found or unauthorized" });
  }

  res.status(StatusCodes.NO_CONTENT).send();
};

export const getAllServices = async (_req: Request, res: Response) => {
  const services = await Service.find().populate("provider", "name email");
  res.json(services);
};

export const getProviderServices = async (req: Request, res: Response) => {
  const services = await Service.find({ provider: req.params.id });
  res.json(services);
};