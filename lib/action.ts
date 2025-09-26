"use server";
import { prisma } from "@/lib/prisma";
import { ContactSchema } from "./zod";

export const saveRoom = async (
  prevState: unknown,
  formData: FormData,
  image: string
) => {
  if (!image) return { message: "Image is required" };

  const rawData = {
    name: formData.get("name"),
    description: formData.get("description"),
    capacity: formData.get("capacity"),
    price: formData.get("price"),
    amenities: formData.getAll("amenities"),
    image,
  };
};

export const ContactMessage = async (
  prevState: unknown,
  formData: FormData
) => {
  const validatedFields = ContactSchema.safeParse({
    ...Object.fromEntries(formData.entries()),
  });

  if (!validatedFields.success) {
    return { error: validatedFields.error.flatten().fieldErrors };
  }
  const { name, email, subject, message } = validatedFields.data;

  try {
    await prisma.contact.create({
      data: {
        name,
        email,
        subject,
        message,
      },
    });
    return {
      message: "Thank you for your message. We will get back to you soon.",
    };
  } catch (error) {
    console.log(error);
  }
};
