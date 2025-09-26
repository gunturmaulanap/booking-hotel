"use client";
import { useRef, useState, useTransition } from "react";
import { type PutBlobResult } from "@vercel/blob";
import { IoCloudUploadOutline, IoTrashOutline } from "react-icons/io5";
import { set } from "zod";
import Image from "next/image";
import { BarLoader } from "react-spinners";
import { de } from "zod/locales";
import { Amenities } from "@prisma/client";

const CreateForm = ({ amenities }: { amenities: Amenities[] }) => {
  const inputFileRef = useRef<HTMLInputElement>(null);
  const [image, setImage] = useState("");
  const [message, setMessage] = useState("");
  const [pending, startTransition] = useTransition();

  const handleUpload = () => {
    if (!inputFileRef.current?.files) return null;
    const file = inputFileRef.current.files[0];
    const formData = new FormData();
    formData.set("file", file);
    startTransition(async () => {
      try {
        const response = await fetch("/api/upload", {
          method: "PUT",
          body: formData,
        });
        const data = await response.json();
        if (response.status === 200) {
          setImage(data.url);
        } else {
          setMessage(data.message || "Upload failed");
        }
      } catch (error) {
        console.log(error);
      }
    });
  };

  const deleteImage = (image: string) => {
    startTransition(async () => {
      try {
        const response = await fetch(`/api/upload?imageUrl=${image}`, {
          method: "DELETE",
        });
        setImage("");
      } catch (error) {
        console.log(error);
      }
    });
  };
  return (
    <form action="">
      <div className="grid md:grid-cols-12 gap-5">
        <div className="col-span-8 bg-white p-4">
          <div className="mb-4">
            <input
              type="text"
              name="name"
              placeholder="Room Name"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            />
            <div aria-live="polite" aria-atomic="true">
              <span className="text-sm text-red-500 mt-2">Message</span>
            </div>
          </div>
          <div className="mb-4">
            <textarea
              name="description"
              rows={8}
              placeholder="Description"
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            ></textarea>
            <div aria-live="polite" aria-atomic="true">
              <span className="text-sm text-red-500 mt-2">Message</span>
            </div>
          </div>
          <div className="mb-4 grid md:grid-cols-3">
            {amenities.map((item) => (
              <div className="flex items-center mb-4" key={item.id}>
                <input
                  type="checkbox"
                  name="amenities"
                  defaultValue={item.id}
                  className="w-4 h-4 text-blue-600 bg-gray-100 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
                />
                <label className="ms-2 text-sm text-gray-900 font-medium capitalize">
                  {item.name}
                </label>
              </div>
            ))}

            <div aria-live="polite" aria-atomic="true">
              <span className="text-sm text-red-500 mt-2">Message</span>
            </div>
          </div>
        </div>
        <div className="col-span-4 bg-white p-4">
          <label
            htmlFor="input-file"
            className="relative flex flex-col mb-4 items-center justify-center aspect-video border-2 border-gray-300 border-dashed rounded-sm cursor-pointer bg-gray-50 hover:bg-gray-100 overflow-hidden"
          >
            <div className="flex flex-col items-center justify-center text-gray-500 pt-5 pb-6 z-10">
              {pending ? <BarLoader color="#36d7b7" /> : null}
              {image ? (
                <button
                  type="button"
                  onClick={() => deleteImage(image)}
                  className="flex items-center justify-center bg-transparent size-6 rounded-sm absolute right-1 top-1 text-white hover:bg-red-400"
                >
                  <IoTrashOutline className="size-4 text-transparent hover:text-white" />
                </button>
              ) : (
                <div className="flex flex-col items-center justify-center">
                  <IoCloudUploadOutline className="size-8 mb-2" />
                  <p className="mb-2 text-sm text-gray-500 font-bold">
                    Upload Image
                  </p>
                  {message ? (
                    <p className="text-sm text-red-500 mt-2">{message}</p>
                  ) : (
                    <p className="text-xs text-gray-500">
                      PNG, JPG, GIF up to 10MB
                    </p>
                  )}
                </div>
              )}
            </div>
            {!image ? (
              <input
                type="file"
                ref={inputFileRef}
                onChange={handleUpload}
                className="hidden"
                id="input-file"
              />
            ) : (
              <Image
                src={image}
                alt="Uploaded Image"
                width={640}
                height={360}
                className="rounded-md object-cover absolute aspect-video"
              />
            )}
          </label>
          <div className="mb-4">
            <input
              type="text"
              name="capacity"
              placeholder="Capacity...."
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            />
            <div aria-live="polite" aria-atomic="true">
              <span className="text-sm text-red-500 mt-2">Message</span>
            </div>
          </div>
          <div className="mb-4">
            <input
              type="text"
              name="price"
              placeholder="Price...."
              className="py-2 px-4 rounded-sm border border-gray-400 w-full"
            />
            <div aria-live="polite" aria-atomic="true">
              <span className="text-sm text-red-500 mt-2">Message</span>
            </div>
          </div>
          <button
            type="submit"
            className="bg-orange-400 text-white py-2 px-6 rounded-sm hover:bg-orange-500 text-lg md:px-10 font-semibold cursor-pointer"
          >
            Submit
          </button>
        </div>
      </div>
    </form>
  );
};

export default CreateForm;
