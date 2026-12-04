import { useState } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';
import { BackendURL } from '../config';
import { assets } from '../assets/assets'


const Add = () => {
  const [images, setImages] = useState({
    image1: null,
    image2: null,
    image3: null,
    image4: null,
  });
  const [previews, setPreviews] = useState({
    image1: '',
    image2: '',
    image3: '',
    image4: '',
  });
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('Men');
  const [subCategory, setSubCategory] = useState('TopWear');
  const [price, setPrice] = useState('');
  const [sizes, setSizes] = useState([]);
  const [bestseller, setBestseller] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleImage = (key, file) => {
    if (!file) return;

    setImages((current) => ({ ...current, [key]: file }));
    setPreviews((current) => {
      if (current[key]) URL.revokeObjectURL(current[key]);
      return { ...current, [key]: URL.createObjectURL(file) };
    });
  };

  const toggleSize = (size) => {
    setSizes((current) =>
      current.includes(size)
        ? current.filter((item) => item !== size)
        : [...current, size]
    );
  };

  const onSubmitHandler = async (event) => {
    event.preventDefault();

    if (!images.image1) {
      toast.error('Please upload at least one product image');
      return;
    }

    if (sizes.length === 0) {
      toast.error('Please select at least one product size');
      return;
    }

    setLoading(true);
    try {
      const formData = new FormData();
      formData.append('name', name);
      formData.append('description', description);
      formData.append('category', category);
      formData.append('subCategory', subCategory);
      formData.append('price', price);
      formData.append('size', JSON.stringify(sizes));
      formData.append('bestSeller', String(bestseller));

      Object.entries(images).forEach(([key, file]) => {
        if (file) formData.append(key, file);
      });

      const token = localStorage.getItem('token');
      const response = await axios.post(
        BackendURL + '/api/product/add',
        formData,
        { headers: { token } }
      );

      if (response.data.success) {
        toast.success(response.data.message);
        setName('');
        setDescription('');
        setCategory('Men');
        setSubCategory('TopWear');
        setPrice('');
        setSizes([]);
        setBestseller(false);
        Object.entries(previews).forEach(([, preview]) => {
          if (preview) URL.revokeObjectURL(preview);
        });
        setImages({ image1: null, image2: null, image3: null, image4: null });
        setPreviews({ image1: '', image2: '', image3: '', image4: '' });
      } else {
        toast.error(response.data.message);
      }
    } catch (error) {
      console.log(error);
      toast.error(error.response?.data?.message || 'Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={onSubmitHandler} className="flex flex-col w-full items-start gap-3">
      <div>
        <p className="mb-2">Upload Image</p>

        <div className="flex flex-wrap gap-2">
          <label htmlFor="image1" className="cursor-pointer">
            <img className="w-24 h-24 rounded-md border border-gray-200 object-cover" src={previews.image1 || assets.upload_area} alt="Product image 1" />
            <input onChange={(event) => handleImage('image1', event.target.files[0])} type="file" id="image1" hidden accept="image/*" />
          </label>
          <label htmlFor="image2" className="cursor-pointer">
            <img className="w-24 h-24 rounded-md border border-gray-200 object-cover" src={previews.image2 || assets.upload_area} alt="Product image 2" />
            <input onChange={(event) => handleImage('image2', event.target.files[0])} type="file" id="image2" hidden accept="image/*" />
          </label>
          <label htmlFor="image3" className="cursor-pointer">
            <img className="w-24 h-24 rounded-md border border-gray-200 object-cover" src={previews.image3 || assets.upload_area} alt="Product image 3" />
            <input onChange={(event) => handleImage('image3', event.target.files[0])} type="file" id="image3" hidden accept="image/*" />
          </label>
          <label htmlFor="image4" className="cursor-pointer">
            <img className="w-24 h-24 rounded-md border border-gray-200 object-cover" src={previews.image4 || assets.upload_area} alt="Product image 4" />
            <input onChange={(event) => handleImage('image4', event.target.files[0])} type="file" id="image4" hidden accept="image/*" />
          </label>
        </div>
      </div>

      <div className="w-full">
        <p className="mb-2">Product Name</p>
        <input value={name} onChange={(event) => setName(event.target.value)} className="w-full max-w-[500px] px-3 py-2" type="text" placeholder="type here" required />
      </div>

      <div className="w-full">
        <p className="mb-2">Product Description</p>
        <textarea value={description} onChange={(event) => setDescription(event.target.value)} className="w-full max-w-[500px] px-3 py-2" placeholder="Write content here" rows="4" required></textarea>
      </div>

      <div className='flex flex-col sm:flex-row gap-2 w-full sm:gap-8'>
        <div>
          <p className="mb-2">Product Category</p>
          <select value={category} onChange={(event) => setCategory(event.target.value)} className="w-full px-3 py-2">
            <option value="Men">Men</option>
            <option value="Women">Women</option>
            <option value="Kids">Kids</option>
          </select>
        </div>

        <div>
          <p className="mb-2">Sub Category</p>
          <select value={subCategory} onChange={(event) => setSubCategory(event.target.value)} className="w-full px-3 py-2">
            <option value="TopWear">TopWear</option>
            <option value="Bottomwear">Bottomwear</option>
            <option value="Winterwear">Winterwear</option>
          </select>
        </div>

        <div>
          <p className="mb-2">Product Price</p>
          <input value={price} onChange={(event) => setPrice(event.target.value)} className="w-full px-3 py-2 sm:w-[120px]" type="number" min="0" step="0.01" placeholder="25" required />
        </div>

      </div>

      <div>
        <p>Product Size</p>
        <div className="flex gap-3">
          {['S', 'M', 'L', 'XL', 'XXL'].map((size) => (
            <button
              key={size}
              type="button"
              onClick={() => toggleSize(size)}
              className={`py-1 px-3 cursor-pointer ${sizes.includes(size) ? 'bg-black text-white' : 'bg-slate-200'}`}
            >
              {size}
            </button>
          ))}

        </div>
      </div>

      <div className='flex gap-2 mt-2'>
        <input checked={bestseller} onChange={(event) => setBestseller(event.target.checked)} type="checkbox" id="bestseller" />
        <label htmlFor="bestseller" className="cursor-pointer">Add to Bestseller</label>
      </div>

      <button type="submit" disabled={loading} className="bg-black text-white py-3 mt-4 w-28 disabled:opacity-60">
        {loading ? 'Adding...' : 'Add'}
      </button>

    </form>
  )
}

export default Add
