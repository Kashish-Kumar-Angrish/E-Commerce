import axios from "axios";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import { BackendURL, currency } from "../config";

const List = ({token}) => {

  const [list, setList] = useState([]);

  const fetchList = async () => {

    try {

      const response = await axios.get(BackendURL + '/api/product/list');
      if (response.status === 200) {
        setList(response.data.products);
      }else{
        toast.error(response.data.message);
      }

    } catch (err) {
      console.log(err);
      toast.error(err.message);
    }

  }

  useEffect(() => {
    fetchList();
  }, [])

  const removeProduct = async (id) => {

    try{

      const response = await axios.post(
        BackendURL + '/api/product/remove',
        { id },
        { headers: { token } }
      );
      
      if(response.data.success){
        toast.success(response.data.message);
        await fetchList();
      }else{
        toast.error(response.data.message);
      }

    }catch(err){
      console.log(err);
      toast.error(err.response?.data?.message || err.message);
    }

  }


  return (
    <>
      <p className="mb-2">All Products List</p>

      <div className="flex flex-col gap-2">

        {/** -------------------------List Table ----------------------- */}
        
        <div className="hidden md:grid grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center py-1 px-2 border bg-gray-100 text-sm">
          <b>Image</b>
          <b>Name</b>
          <b>Category</b>
          <b>Price</b>
          <b className="text-center">Actions</b>
        </div>

        {/** -------------------------Product List ----------------------- */}
        {
          list.map((item, index) => (
            <div className="grid grid-cols-[1fr_3fr_1fr_1fr_1fr] items-center py-2 px-2 border gap-2" key={index}>
              <img className="w-12" src={item.image[0]} alt={item.name} />
              <p>{item.name}</p>
              <p>{item.category}</p>
              <p>{currency}{item.price}</p>
              <p onClick={() => removeProduct(item._id)} className="text-right md:text-center cursor-pointer text-lg">X</p>
            </div>
          ))
        }

      </div>

    </>
  )
}

export default List