import React, {useState} from "react";
import {useForm} from "react-hook-form";
import {useDispatch} from "react-redux";
import {createRoomWithImages} from "../features/rooms/roomsSlice";

const Vacancy = () => {
  const dispatch = useDispatch();
  const [files, setFiles] = useState([]);

  const {
    register,
    handleSubmit,
    formState: {errors},
  } = useForm();

  const onSubmit = (data) => {
    const roomData = {
      ...data,
      furnished: data.furnished === "true",
      coupleFriendly: data.coupleFriendly === "true",
      isActive: true,
      rent: Number(data.rent),
      availableSlots: Number(data.availableSlots),
      totalCapacity: Number(data.totalCapacity),
    };

    console.log("📌 FORM SUBMITTED:", roomData);
    console.log("📁 FILES SELECTED:", files);

    dispatch(createRoomWithImages({roomData, files}))
      .unwrap()
      .then((res) => {
        console.log("Room created successfully:", res);
        alert("Room Posted Successfully!");
      })
      .catch((err) => {
        console.error("Error creating room:", err);
        alert("Failed to create room");
      });
  };

  return (
    <div className="max-w-3xl mx-auto bg-white p-6 shadow-lg rounded mt-10">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">
        Create Room Vacancy
      </h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-5"
      >
        {/* Title */}
        <input
          {...register("title", {required: true})}
          type="text"
          placeholder="Room Title"
          className="w-full border p-2 rounded"
        />
        {errors.title && <p className="text-red-600">Title is required</p>}

        {/* Description */}
        <textarea
          {...register("description", {required: true})}
          placeholder="Room Description"
          className="w-full border p-2 rounded"
        ></textarea>
        {errors.description && (
          <p className="text-red-600">Description required</p>
        )}

        {/* Address Fields */}
        <div className="grid grid-cols-2 gap-4">
          <input
            {...register("city", {required: true})}
            type="text"
            placeholder="City"
            className="border p-2 rounded"
          />
          <input
            {...register("address", {required: true})}
            type="text"
            placeholder="Address"
            className="border p-2 rounded"
          />
          <input
            {...register("state", {required: true})}
            type="text"
            placeholder="State"
            className="border p-2 rounded"
          />
          <input
            {...register("pincode", {required: true})}
            type="text"
            placeholder="Pincode"
            className="border p-2 rounded"
          />
        </div>

        {/* Rent */}
        <input
          {...register("rent", {required: true})}
          type="number"
          placeholder="Rent"
          className="w-full border p-2 rounded"
        />

        {/* Slots */}
        <div className="grid grid-cols-2 gap-4">
          <input
            {...register("availableSlots", {required: true})}
            type="number"
            placeholder="Available Slots"
            className="border p-2 rounded"
          />
          <input
            {...register("totalCapacity", {required: true})}
            type="number"
            placeholder="Total Capacity"
            className="border p-2 rounded"
          />
        </div>

        {/* Room Type */}
        <label className="block font-medium">Room Type</label>
        <select
          {...register("roomType", {required: true})}
          className="border p-2 w-full rounded"
        >
          <option value="FLAT">Flat</option>
          <option value="PG">PG</option>
          <option value="HOSTEL">Hostel</option>
          <option value="PRIVATE">Private</option>
          <option value="SHARED">Shared</option>
          <option value="SINGLE">Single</option>
          <option value="ONE_BHK">1 BHK</option>
          <option value="TWO_BHK">2 BHK</option>
          <option value="RK">RK</option>
        </select>

        {/* Preferred Gender */}
        <label className="block font-medium">Preferred Gender</label>
        <select
          {...register("preferredGender", {required: true})}
          className="border p-2 w-full rounded"
        >
          <option value="ANY">Any</option>
          <option value="BOYS">Boys</option>
          <option value="GIRLS">Girls</option>
        </select>

        {/* Furnished */}
        <label className="block font-medium">Furnished</label>
        <select
          {...register("furnished")}
          className="border p-2 w-full rounded"
        >
          <option value="false">No</option>
          <option value="true">Yes</option>
        </select>

        {/* Couple Friendly */}
        <label className="block font-medium">Couple Friendly</label>
        <select
          {...register("coupleFriendly")}
          className="border p-2 w-full rounded"
        >
          <option value="false">No</option>
          <option value="true">Yes</option>
        </select>

        {/* Upload Images */}
        <label className="block font-semibold">Upload Room Images</label>
        <input
          type="file"
          multiple
          onChange={(e) => setFiles(Array.from(e.target.files))}
          className="w-full border p-2 rounded"
        />

        {/* Submit */}
        <button
          className="w-full bg-blue-600 text-white p-3 rounded text-lg hover:bg-blue-700"
          type="submit"
        >
          Submit Vacancy
        </button>
      </form>
    </div>
  );
};

export default Vacancy;
