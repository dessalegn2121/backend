import User from "../models/User";

export const createUser = (data: any) => User.create(data);

export const getUsers = () =>
  User.find().select("-password");

export const getUserById = (id: string) =>
  User.findById(id).select("-password");

export const updateUser = (id: string, data: any) =>
  User.findByIdAndUpdate(id, data, { new: true }).select("-password");

export const deleteUser = (id: string) =>
  User.findByIdAndDelete(id);

export const findByEmail = (email: string) =>
  User.findOne({ email });