import { useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useOrderStore } from "../store/useOrderStore";
import Cropper from "react-easy-crop";
import { motion } from "framer-motion";

// IMAGE CREATION HELPER
const createImage = (url) =>
  new Promise((resolve, reject) => {
    const img = new Image();
    img.addEventListener("load", () => resolve(img));
    img.addEventListener("error", (err) => reject(err));
    img.setAttribute("crossOrigin", "anonymous");
    img.src = url;
  });

async function getCroppedImg(imageSrc, croppedAreaPixels) {
  const img = await createImage(imageSrc);
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");

  canvas.width = croppedAreaPixels.width;
  canvas.height = croppedAreaPixels.height;

  ctx.drawImage(
    img,
    croppedAreaPixels.x,
    croppedAreaPixels.y,
    croppedAreaPixels.width,
    croppedAreaPixels.height,
    0,
    0,
    croppedAreaPixels.width,
    croppedAreaPixels.height
  );

  return canvas.toDataURL("image/jpeg");
}

export default function Profile() {
  const navigate = useNavigate();
  const orders = useOrderStore((state) => state.orders);

  const [editMode, setEditMode] = useState(false);

  // USER DATA STATES
  const [profilePic, setProfilePic] = useState(localStorage.getItem("userPic") || null);
  const [name, setName] = useState(localStorage.getItem("userName") || "");
  const [email, setEmail] = useState(localStorage.getItem("userEmail") || "");
  const [phone, setPhone] = useState(localStorage.getItem("userPhone") || "");
  const [city, setCity] = useState(localStorage.getItem("userCity") || "");
  const [state, setState] = useState(localStorage.getItem("userState") || "");
  const [zip, setZip] = useState(localStorage.getItem("userZip") || "");
  const [country, setCountry] = useState(localStorage.getItem("userCountry") || "");

  const totalSpent = orders.reduce((sum, o) => sum + o.total, 0);

  const saveProfile = () => {
    localStorage.setItem("userPic", profilePic);
    localStorage.setItem("userName", name);
    localStorage.setItem("userEmail", email);
    localStorage.setItem("userPhone", phone);
    localStorage.setItem("userCity", city);
    localStorage.setItem("userState", state);
    localStorage.setItem("userZip", zip);
    localStorage.setItem("userCountry", country);

    setEditMode(false);
  };

  // CROP STATES
  const [tempImage, setTempImage] = useState(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const onCropComplete = useCallback((_, croppedPixels) => {
    setCroppedAreaPixels(croppedPixels);
  }, []);

  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => setTempImage(reader.result);
    reader.readAsDataURL(file);
  };

  const applyCrop = async () => {
    if (!croppedAreaPixels) return;
    const croppedImg = await getCroppedImg(tempImage, croppedAreaPixels);
    setProfilePic(croppedImg);
    localStorage.setItem("userPic", croppedImg);
    setTempImage(null);
  };

  return (
    <div className="min-h-screen flex justify-center items-center bg-gradient-to-b from-black via-zinc-900 to-black text-white p-5">
      <div className="w-[520px] bg-zinc-900 border border-red-500/30 rounded-3xl p-8 shadow-xl shadow-red-500/10">

        {/* VIEW PROFILE */}
        {!editMode && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex justify-between">
              <h1 className="text-3xl font-bold text-red-500">My Profile</h1>
              <button
                className="px-5 py-2 bg-red-500 text-black rounded-lg font-bold hover:bg-red-400 transition"
                onClick={() => setEditMode(true)}
              >
                Edit
              </button>
            </div>

            <div className="flex justify-center mt-6 mb-6">
              <div className="w-36 h-36 rounded-full bg-zinc-700 overflow-hidden shadow-[0_0_30px_rgba(239,68,68,0.5)]">
                {profilePic ? (
                  <img src={profilePic} className="w-full h-full object-cover" />
                ) : (
                  <div className="flex justify-center items-center text-6xl h-full">👤</div>
                )}
              </div>
            </div>

            <div className="text-center space-y-2 mb-6">
              <p className="text-2xl font-bold">{name || "---"}</p>
              <p className="text-gray-400">{email || "---"}</p>
              <p>📞 {phone || "---"}</p>
              <p>📍 {city || "---"}, {state || "---"}, {zip || "---"}, {country || "---"}</p>
            </div>

            <hr className="border-zinc-700 mb-6" />

            <div className="text-center">
              <p className="text-lg font-bold">Total Spent</p>
              <p className="text-3xl font-bold text-red-400">₹ {totalSpent}/-</p>
            </div>

            <div className="flex flex-col gap-3 mt-8">
              <button onClick={() => navigate("/orders")}
                className="bg-zinc-800 py-3 rounded-lg hover:bg-red-500 hover:text-black transition">📦 Order History</button>

              <button onClick={() => navigate("/seller")}
                className="bg-zinc-800 py-3 rounded-lg hover:bg-red-500 hover:text-black transition">🛒 Become Seller</button>

              <button onClick={() => navigate("/")}
                className="bg-zinc-800 py-3 rounded-lg hover:bg-red-500 hover:text-black transition">🚪 Logout</button>

            </div>
          </motion.div>
        )}

        {/* EDIT MODE */}
        {editMode && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-3xl font-bold text-red-500 mb-6">Edit Profile</h1>

            <div className="flex flex-col items-center mb-5">
              <div className="w-36 h-36 bg-zinc-700 rounded-full overflow-hidden mb-3">
                {profilePic ? <img src={profilePic} className="w-full h-full object-cover" /> :
                  <div className="flex justify-center items-center text-6xl h-full">👤</div>}
              </div>

              <label className="cursor-pointer bg-red-500 hover:bg-red-400 text-black px-4 py-2 rounded-lg font-bold">
                Upload Photo
                <input type="file" className="hidden" accept="image/*" onChange={handleImageSelect} />
              </label>
            </div>

            {/* FORM FIELDS */}
            <div className="flex flex-col gap-3">
              <input className="input" placeholder="Full Name" value={name} onChange={(e) => setName(e.target.value)} />
              <input className="input" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} />
              <input className="input" placeholder="Phone" value={phone} onChange={(e) => setPhone(e.target.value)} />

              <p className="mt-4 font-bold text-red-400">Address</p>
              <input className="input" placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} />
              <input className="input" placeholder="State" value={state} onChange={(e) => setState(e.target.value)} />
              <input className="input" placeholder="Zip Code" value={zip} onChange={(e) => setZip(e.target.value)} />
              <input className="input" placeholder="Country" value={country} onChange={(e) => setCountry(e.target.value)} />
            </div>

            <div className="flex gap-4 mt-7">
              <button onClick={saveProfile}
                className="w-full bg-red-500 py-3 rounded-lg font-bold text-black hover:bg-red-400 transition">Save</button>
              <button onClick={() => setEditMode(false)}
                className="w-full bg-zinc-700 py-3 rounded-lg font-bold hover:bg-zinc-600 transition">Cancel</button>
            </div>
          </motion.div>
        )}
      </div>

      {/* CROPPER MODAL */}
      {tempImage && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50">
          <div className="bg-zinc-900 p-6 rounded-2xl shadow-xl border border-red-500/40 w-[350px]">
            <h2 className="text-lg font-bold text-center text-red-500 mb-3">Adjust Avatar</h2>

            <div className="relative w-full h-56 bg-black rounded-lg overflow-hidden">
              <Cropper
                image={tempImage}
                crop={crop}
                zoom={zoom}
                aspect={1}
                cropShape="round"
                showGrid={false}
                onCropChange={setCrop}
                onZoomChange={setZoom}
                onCropComplete={onCropComplete}
              />
            </div>

            <input
              type="range"
              min={1}
              max={3}
              step={0.1}
              value={zoom}
              onChange={(e) => setZoom(e.target.value)}
              className="w-full mt-4"
            />

            <div className="flex gap-3 mt-4">
              <button className="w-full bg-red-500 py-2 rounded-lg font-bold" onClick={applyCrop}>
                Apply
              </button>
              <button className="w-full bg-zinc-700 py-2 rounded-lg" onClick={() => setTempImage(null)}>
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* INPUT STYLE */}
      <style>
        {`
          .input {
            padding: 12px;
            background: #18181b;
            border-radius: 10px;
            border: 1px solid #383838;
            color: white;
            outline: none;
            transition: 0.2s;
          }
          .input:focus {
            border-color: #ef4444;
            box-shadow: 0 0 10px rgba(239,68,68,0.5);
          }
        `}
      </style>
    </div>
  );
}
