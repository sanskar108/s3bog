import { useState } from "react";
import { useProductStore } from "../store/useProductStore";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function SellerDashboard() {
  const navigate = useNavigate();
  const addProductToStore = useProductStore((state) => state.addProduct);

  const [previewImage, setPreviewImage] = useState(null);
  const [productName, setProductName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const [guarantee, setGuarantee] = useState(false);

  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setPreviewImage(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleAddProduct = (e) => {
    e.preventDefault();

    if (!productName || !price) {
      toast.error("Product Name & Price are required!");
      return;
    }

    const newProduct = {
      id: crypto.randomUUID(),
      name: productName,
      price: Number(price),
      description,
      guarantee,
      image: previewImage || null,
    };

    addProductToStore(newProduct);
    toast.success("Product Added Successfully 🎉");

    setProductName("");
    setPrice("");
    setDescription("");
    setGuarantee(false);
    setPreviewImage(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-black via-zinc-900 to-black text-white p-10">
      <h1 className="text-4xl font-bold text-center text-red-500 mb-10">
        Seller Dashboard 🛒
      </h1>

      <div className="max-w-3xl mx-auto bg-zinc-800 p-8 rounded-2xl shadow-xl border border-red-500/40">
        <h2 className="text-2xl font-bold mb-5 text-red-400">Add New Product</h2>

        <form className="flex flex-col gap-4" onSubmit={handleAddProduct}>
          {previewImage && (
            <img
              src={previewImage}
              className="w-full h-48 object-cover rounded-xl border border-red-400/50 shadow-lg"
            />
          )}

          <input
            type="file"
            onChange={handleImageUpload}
            className="bg-zinc-900 p-3 rounded-lg border border-zinc-700"
          />

          <input
            type="text"
            placeholder="Product Name"
            className="bg-zinc-900 p-3 rounded-lg border border-zinc-700"
            value={productName}
            onChange={(e) => setProductName(e.target.value)}
          />

          <input
            type="number"
            placeholder="Price"
            className="bg-zinc-900 p-3 rounded-lg border border-zinc-700"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />

          <textarea
            placeholder="Product Description"
            rows="4"
            className="bg-zinc-900 p-3 rounded-lg border border-zinc-700"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              className="h-5 w-5"
              checked={guarantee}
              onChange={(e) => setGuarantee(e.target.checked)}
            />
            Guarantee Product
          </label>

          <button
            type="submit"
            className="w-full bg-red-500 text-black py-3 rounded-lg font-bold hover:bg-red-400 transition"
          >
            Add Product
          </button>

          <button
            type="button"
            onClick={() => navigate("/seller-analytics")}
            className="w-full bg-zinc-800 text-red-400 py-3 rounded-lg hover:bg-red-500 hover:text-black transition"
          >
            📊 View Analytics
          </button>

          <button
            type="button"
            onClick={() => navigate("/admin")}
            className="w-full bg-zinc-800 text-red-400 py-3 rounded-lg hover:bg-red-500 hover:text-black transition"
          >
            ⚙ Admin Panel
          </button>
        </form>
      </div>
    </div>
  );
}
