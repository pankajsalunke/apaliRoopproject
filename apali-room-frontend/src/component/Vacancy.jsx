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

    dispatch(createRoomWithImages({roomData, files}))
      .unwrap()
      .then(() => {
        alert("Room Posted Successfully!");
      })
      .catch(() => {
        alert("Failed to create room");
      });
  };

  return (
    <div className="page-wrap">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="glass-panel mx-auto max-w-4xl space-y-5 p-6 md:p-8"
      >
        <h1 className="text-4xl font-extrabold text-white">Create Vacancy</h1>
        <p className="text-sm text-slate-400">
          Add complete and accurate details to attract serious seekers.
        </p>

        <div className="grid gap-4 md:grid-cols-2">
          <div className="md:col-span-2">
            <label className="mb-1 block text-sm font-semibold text-slate-300">
              Room Title
            </label>
            <input
              {...register("title", {required: true})}
              type="text"
              placeholder="Bright single room near metro"
              className="premium-input"
            />
            {errors.title && (
              <p className="mt-1 text-sm text-rose-300">Title is required</p>
            )}
          </div>

          <div className="md:col-span-2">
            <label className="mb-1 block text-sm font-semibold text-slate-300">
              Description
            </label>
            <textarea
              {...register("description", {required: true})}
              placeholder="Describe amenities, surroundings, and house rules."
              className="premium-textarea"
              rows={4}
            />
            {errors.description && (
              <p className="mt-1 text-sm text-rose-300">Description required</p>
            )}
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-slate-300">
              City
            </label>
            <input
              {...register("city", {required: true})}
              type="text"
              className="premium-input"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-semibold text-slate-300">
              Address
            </label>
            <input
              {...register("address", {required: true})}
              type="text"
              className="premium-input"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-semibold text-slate-300">
              State
            </label>
            <input
              {...register("state", {required: true})}
              type="text"
              className="premium-input"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-semibold text-slate-300">
              Pincode
            </label>
            <input
              {...register("pincode", {required: true})}
              type="text"
              className="premium-input"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-slate-300">
              Rent
            </label>
            <input
              {...register("rent", {required: true})}
              type="number"
              className="premium-input"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-semibold text-slate-300">
              Available Slots
            </label>
            <input
              {...register("availableSlots", {required: true})}
              type="number"
              className="premium-input"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-semibold text-slate-300">
              Total Capacity
            </label>
            <input
              {...register("totalCapacity", {required: true})}
              type="number"
              className="premium-input"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-slate-300">
              Room Type
            </label>
            <select
              {...register("roomType", {required: true})}
              className="premium-select"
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
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-slate-300">
              Preferred Gender
            </label>
            <select
              {...register("preferredGender", {required: true})}
              className="premium-select"
            >
              <option value="ANY">Any</option>
              <option value="BOYS">Boys</option>
              <option value="GIRLS">Girls</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-slate-300">
              Furnished
            </label>
            <select
              {...register("furnished")}
              className="premium-select"
            >
              <option value="false">No</option>
              <option value="true">Yes</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-semibold text-slate-300">
              Couple Friendly
            </label>
            <select
              {...register("coupleFriendly")}
              className="premium-select"
            >
              <option value="false">No</option>
              <option value="true">Yes</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <label className="mb-1 block text-sm font-semibold text-slate-300">
              Upload Images
            </label>
            <input
              type="file"
              multiple
              onChange={(e) => setFiles(Array.from(e.target.files))}
              className="premium-input"
            />
          </div>
        </div>

        <button
          className="btn-primary w-full py-3 text-base"
          type="submit"
        >
          Submit Vacancy
        </button>
      </form>
    </div>
  );
};

export default Vacancy;
