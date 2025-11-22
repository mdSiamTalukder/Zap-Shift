import { useForm } from "react-hook-form";
import { useState } from "react";
import { toast } from "react-hot-toast";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

export default function ParcelForm() {
  const warehouseData = [
    {
      region: "Dhaka",
      centers: [
        { name: "Uttara Warehouse", district: "Dhaka" },
        { name: "Mirpur Hub", district: "Dhaka" },
        { name: "Motijheel Center", district: "Dhaka" },
      ],
    },
    {
      region: "Chittagong",
      centers: [
        { name: "Agrabad Hub", district: "Chattogram" },
        { name: "Pahartali Hub", district: "Chattogram" },
      ],
    },
  ];

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm();

  const axiosSecure = useAxiosSecure()

  const type = watch("type");
  const [cost, setCost] = useState(null);
  const [readyToPay, setReadyToPay] = useState(false);

  const calculateCost = (data) => {
    const senderDistrict = warehouseData
      .find((w) => w.region === data.senderRegion)
      ?.centers.find((c) => c.name === data.senderCenter)?.district;

    const receiverDistrict = warehouseData
      .find((w) => w.region === data.receiverRegion)
      ?.centers.find((c) => c.name === data.receiverCenter)?.district;

    const withinDistrict = senderDistrict === receiverDistrict;

    let totalCost = 0;

    if (data.type === "document") {
      totalCost = withinDistrict ? 60 : 80;
    } else {
      const weight = Number(data.weight || 0);
      if (weight <= 3) {
        totalCost = withinDistrict ? 110 : 150;
      } else {
        totalCost = withinDistrict ? 110 : 150;
        totalCost += (weight - 3) * 40;
        if (!withinDistrict) totalCost += 40;
      }
    }

    return totalCost;
  };

  axiosSecure.post('/parcels', )
  .then (res => {
    console.log(res)
  })

  const onSubmit = (data) => {
    if (!readyToPay) {
      // First submit: calculate cost
      const totalCost = calculateCost(data);
      setCost(totalCost);
      setReadyToPay(true);
    } else {
      // Second submit: confirm payment
      toast.success(`Payment of ${cost} TK Successful! Parcel Confirmed.`);
      setReadyToPay(false);
      setCost(null);
      reset();
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">Door To Door Parcel Delivery</h1>
      <p className="text-gray-600">Fill the form to schedule a delivery</p>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
        {/* Parcel Info */}
        <div className="p-4 border rounded-xl shadow bg-base-100">
          <h2 className="text-xl font-semibold mb-4">Parcel Info</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="label">Parcel Name</label>
              <input
                placeholder="Describe your parcel"
                {...register("title", { required: true })}
                className="input input-bordered w-full"
              />
              {errors.title && (
                <p className="text-red-500 text-sm">Required</p>
              )}
            </div>

            <div>
              <label className="label">Type</label>
              <select
                {...register("type", { required: true })}
                className="select select-bordered w-full"
              >
                <option value="">Select Type</option>
                <option value="document">Document</option>
                <option value="non-document">Non Document</option>
              </select>
              {errors.type && (
                <p className="text-red-500 text-sm">Required</p>
              )}
            </div>

            {type === "non-document" && (
              <div>
                <label className="label">Weight (kg)</label>
                <input
                  type="number"
                  step="0.1"
                  {...register("weight")}
                  className="input input-bordered w-full"
                />
              </div>
            )}
          </div>
        </div>

        {/* Sender + Receiver */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Sender */}
          <div className="p-4 border rounded-xl h-full">
            <h2 className="font-semibold text-lg mb-3">Sender Info</h2>
            <div className="space-y-4">
              <div>
                <label className="label">Name</label>
                <input
                  {...register("senderName", { required: true })}
                  defaultValue="Siam Talukder"
                  className="input input-bordered w-full"
                />
              </div>
              <div>
                <label className="label">Contact</label>
                <input
                  {...register("senderContact", { required: true })}
                  className="input input-bordered w-full"
                />
              </div>
              <div>
                <label className="label">Region</label>
                <select
                  {...register("senderRegion", { required: true })}
                  className="select select-bordered w-full"
                >
                  <option value="">Select Region</option>
                  {warehouseData.map((w) => (
                    <option key={w.region} value={w.region}>
                      {w.region}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label">Service Center</label>
                <select
                  {...register("senderCenter", { required: true })}
                  className="select select-bordered w-full"
                >
                  <option value="">Select Center</option>
                  {warehouseData
                    .find((w) => w.region === watch("senderRegion"))
                    ?.centers.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name} — {c.district}
                      </option>
                    ))}
                </select>
              </div>
              <div>
                <label className="label">Address</label>
                <textarea
                  {...register("senderAddress", { required: true })}
                  className="textarea textarea-bordered w-full"
                />
              </div>
              <div>
                <label className="label">Pick Up Instruction</label>
                <textarea
                  {...register("pickupInstruction", { required: true })}
                  className="textarea textarea-bordered w-full"
                />
              </div>
            </div>
          </div>

          {/* Receiver */}
          <div className="p-4 border rounded-xl h-full">
            <h2 className="font-semibold text-lg mb-3">Receiver Info</h2>
            <div className="space-y-4">
              <div>
                <label className="label">Name</label>
                <input
                  {...register("receiverName", { required: true })}
                  className="input input-bordered w-full"
                />
              </div>
              <div>
                <label className="label">Contact</label>
                <input
                  {...register("receiverContact", { required: true })}
                  className="input input-bordered w-full"
                />
              </div>
              <div>
                <label className="label">Region</label>
                <select
                  {...register("receiverRegion", { required: true })}
                  className="select select-bordered w-full"
                >
                  <option value="">Select Region</option>
                  {warehouseData.map((w) => (
                    <option key={w.region} value={w.region}>
                      {w.region}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="label">Service Center</label>
                <select
                  {...register("receiverCenter", { required: true })}
                  className="select select-bordered w-full"
                >
                  <option value="">Select Center</option>
                  {warehouseData
                    .find((w) => w.region === watch("receiverRegion"))
                    ?.centers.map((c) => (
                      <option key={c.name} value={c.name}>
                        {c.name} — {c.district}
                      </option>
                    ))}
                </select>
              </div>
              <div>
                <label className="label">Address</label>
                <textarea
                  {...register("receiverAddress", { required: true })}
                  className="textarea textarea-bordered w-full"
                />
              </div>
              <div>
                <label className="label">Delivery Instruction</label>
                <textarea
                  {...register("deliveryInstruction", { required: true })}
                  className="textarea textarea-bordered w-full"
                />
              </div>
            </div>
          </div>
        </div>

        <button className="btn btn-primary w-full" type="submit">
          {readyToPay ? `Pay & Confirm (${cost} TK)` : "Pay & Submit"}
        </button>
      </form>
    </div>
  );
}
