import { object, string, number, coerce, array } from "zod";

export const RoomSchema = object({
  title: string().min(1),
  description: string().min(50),
  capacity: coerce.number().gt(0),
  price: coerce.number().gt(0),
  amenities: array(string().nonempty()),
});

export const ContactSchema = object({
  name: string().min(6, "Name at least 6 characters").max(100),
  email: string().min(6, "Email at least 6 characters").max(100),
  subject: string().min(6, "Subject at least 6 characters").max(100),
  message: string()
    .min(50, "Message at least 50 characters")
    .max(200, "Message maximum is 200 characters"),
});
