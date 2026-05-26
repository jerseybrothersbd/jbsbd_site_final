

// 'use client';

// import { useEffect, useMemo, useState } from 'react';
// import { useSession } from 'next-auth/react';
// import { useRouter } from 'next/navigation';
// import Image from 'next/image';

// export default function AdminPage() {
//   const { data: session, status } =
//     useSession();

//   const router = useRouter();

//   const [activeTab, setActiveTab] =
//     useState('products');

//   const [showForm, setShowForm] =
//     useState(false);

//   const [products, setProducts] = useState(
//     []
//   );

//   const [users, setUsers] = useState([]);

//   const [loading, setLoading] =
//     useState(true);

//   const [uploading, setUploading] =
//     useState(false);

//   const [saving, setSaving] =
//     useState(false);

//   const [editingProductId, setEditingProductId] =
//     useState(null);

//   const initialProduct = useMemo(
//     () => ({
//       name: '',
//       price: '',
//       stock: '',
//       teamName: '',
//       availableSizes: [],
//       version: 'fan',
//       description: '',
//       offerPrice: '',
//       images: [],
//     }),
//     []
//   );

//   const [productForm, setProductForm] =
//     useState(initialProduct);

//   const fetchProducts = async () => {
//     try {
//       const res = await fetch('/api/products', {
//         cache: 'no-store',
//       });

//       const data = await res.json();

//       setProducts(data || []);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const fetchUsers = async () => {
//     try {
//       const res = await fetch('/api/users', {
//         cache: 'no-store',
//       });

//       const data = await res.json();

//       setUsers(data || []);
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const loadAllData = async () => {
//     await Promise.all([
//       fetchProducts(),
//       fetchUsers(),
//     ]);

//     setLoading(false);
//   };

//   useEffect(() => {
//     async function checkAdmin() {
//       if (status === 'loading') return;

//       if (status === 'unauthenticated') {
//         router.push('/login');
//         return;
//       }

//       if (session?.user?.role !== 'admin') {
//         router.push('/');
//         return;
//       }

//       await loadAllData();
//     }

//     checkAdmin();
//   }, [status, session, router]);

//   const resetForm = () => {
//     setProductForm(initialProduct);

//     setEditingProductId(null);

//     setShowForm(false);
//   };

//   const handleImageUpload = async (e) => {
//     try {
//       const files = Array.from(e.target.files);

//       if (!files.length) return;

//       const formData = new FormData();

//       files.forEach((file) => {
//         formData.append('images', file);
//       });

//       setUploading(true);

//       const res = await fetch('/api/upload', {
//         method: 'POST',
//         body: formData,
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         alert(data.message);
//         return;
//       }

//       setProductForm((prev) => ({
//         ...prev,
//         images: [...prev.images, ...data.images],
//       }));
//     } catch (error) {
//       console.log(error);
//     } finally {
//       setUploading(false);
//     }
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     try {
//       setSaving(true);

//       const payload = {
//         name: productForm.name,
//         teamName: productForm.teamName,
//         price: Number(productForm.price),
//         offerPrice: Number(
//           productForm.offerPrice
//         ),
//         stock: Number(productForm.stock),
//         availableSizes:
//           productForm.availableSizes,
//         version: productForm.version,
//         description:
//           productForm.description,
//         images: productForm.images,
//       };

//       const url = editingProductId
//         ? `/api/products/${editingProductId}`
//         : '/api/products';

//       const method = editingProductId
//         ? 'PUT'
//         : 'POST';

//       const res = await fetch(url, {
//         method,
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify(payload),
//       });

//       const data = await res.json();

//       if (!res.ok) {
//         alert(data.message);
//         return;
//       }

//       await loadAllData();

//       resetForm();

//       alert(
//         editingProductId
//           ? 'Product Updated'
//           : 'Product Created'
//       );
//     } catch (error) {
//       console.log(error);
//     } finally {
//       setSaving(false);
//     }
//   };

//   const handleEditProduct = (product) => {
//     setEditingProductId(product._id);

//     setProductForm({
//       name: product.name || '',
//       price: product.price || '',
//       stock: product.stock || '',
//       teamName: product.teamName || '',
//       availableSizes:
//         product.availableSizes || [],
//       version: product.version || 'fan',
//       description:
//         product.description || '',
//       offerPrice:
//         product.offerPrice || '',
//       images: product.images || [],
//     });

//     setShowForm(true);

//     window.scrollTo({
//       top: 0,
//       behavior: 'smooth',
//     });
//   };

//   const handleDeleteProduct = async (id) => {
//     const confirmDelete = confirm(
//       'Delete this jersey?'
//     );

//     if (!confirmDelete) return;

//     try {
//       await fetch(`/api/products/${id}`, {
//         method: 'DELETE',
//       });

//       await loadAllData();
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const handleDeleteUser = async (id) => {
//     const confirmDelete = confirm(
//       'Delete this user?'
//     );

//     if (!confirmDelete) return;

//     try {
//       await fetch(`/api/users/${id}`, {
//         method: 'DELETE',
//       });

//       await loadAllData();
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   const handleRoleUpdate = async (
//     id,
//     role
//   ) => {
//     try {
//       await fetch(`/api/users/${id}`, {
//         method: 'PUT',
//         headers: {
//           'Content-Type': 'application/json',
//         },
//         body: JSON.stringify({
//           role,
//         }),
//       });

//       await loadAllData();
//     } catch (error) {
//       console.log(error);
//     }
//   };

//   if (loading || status === 'loading') {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-white">
//         Loading Dashboard...
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-[#f5f5f5] p-4 md:p-8">
//       <div className="max-w-7xl mx-auto">

//         <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">

//           <div>
//             <h1 className="text-3xl font-semibold">
//               Admin Panel
//             </h1>

//             <p className="text-sm text-gray-500 mt-1">
//               Manage jerseys & users
//             </p>
//           </div>

//           <div className="flex gap-2">

//             <button
//               onClick={() =>
//                 setActiveTab('products')
//               }
//               className={`px-5 py-2 border text-sm ${
//                 activeTab === 'products'
//                   ? 'bg-black text-white'
//                   : 'bg-white'
//               }`}
//             >
//               Products
//             </button>

//             <button
//               onClick={() =>
//                 setActiveTab('users')
//               }
//               className={`px-5 py-2 border text-sm ${
//                 activeTab === 'users'
//                   ? 'bg-black text-white'
//                   : 'bg-white'
//               }`}
//             >
//               Users
//             </button>

//           </div>
//         </div>

//         {activeTab === 'products' && (
//           <>
//             <div className="bg-white border p-5 mb-6 flex items-center justify-between">

//               <div>
//                 <h2 className="text-xl font-medium">
//                   Available Jerseys
//                 </h2>

//                 <p className="text-sm text-gray-500 mt-1">
//                   Total: {products.length}
//                 </p>
//               </div>

//               <button
//                 onClick={() => {
//                   resetForm();
//                   setShowForm(true);
//                 }}
//                 className="bg-black text-white px-5 py-2 text-sm"
//               >
//                 Add New Jersey
//               </button>
//             </div>

//             {showForm && (
//               <div className="bg-white border p-6 mb-8">

//                 <div className="flex items-center justify-between mb-6">

//                   <h2 className="text-xl font-medium">
//                     {editingProductId
//                       ? 'Update Jersey'
//                       : 'Add Jersey'}
//                   </h2>

//                   <button
//                     onClick={resetForm}
//                     className="border px-4 py-2 text-sm"
//                   >
//                     Close
//                   </button>
//                 </div>

//                 <form
//                   onSubmit={handleSubmit}
//                   className="grid grid-cols-1 md:grid-cols-2 gap-5"
//                 >

//                   <div>
//                     <label className="text-sm block mb-2">
//                       Product Name
//                     </label>

//                     <input
//                       type="text"
//                       required
//                       value={productForm.name}
//                       onChange={(e) =>
//                         setProductForm({
//                           ...productForm,
//                           name: e.target.value,
//                         })
//                       }
//                       className="w-full border px-4 py-3 outline-none"
//                     />
//                   </div>

//                   <div>
//                     <label className="text-sm block mb-2">
//                       Team Name
//                     </label>

//                     <input
//                       type="text"
//                       required
//                       value={productForm.teamName}
//                       onChange={(e) =>
//                         setProductForm({
//                           ...productForm,
//                           teamName:
//                             e.target.value,
//                         })
//                       }
//                       className="w-full border px-4 py-3 outline-none"
//                     />
//                   </div>

//                   <div>
//                     <label className="text-sm block mb-2">
//                       Price
//                     </label>

//                     <input
//                       type="number"
//                       required
//                       value={productForm.price}
//                       onChange={(e) =>
//                         setProductForm({
//                           ...productForm,
//                           price: e.target.value,
//                         })
//                       }
//                       className="w-full border px-4 py-3 outline-none"
//                     />
//                   </div>

//                   <div>
//                     <label className="text-sm block mb-2">
//                       Stock
//                     </label>

//                     <input
//                       type="number"
//                       required
//                       value={productForm.stock}
//                       onChange={(e) =>
//                         setProductForm({
//                           ...productForm,
//                           stock: e.target.value,
//                         })
//                       }
//                       className="w-full border px-4 py-3 outline-none"
//                     />
//                   </div>

//                   <div>
//                     <label className="text-sm block mb-2">
//                       Offer Price
//                     </label>

//                     <input
//                       type="number"
//                       value={productForm.offerPrice}
//                       onChange={(e) =>
//                         setProductForm({
//                           ...productForm,
//                           offerPrice:
//                             e.target.value,
//                         })
//                       }
//                       className="w-full border px-4 py-3 outline-none"
//                     />
//                   </div>

//                   <div>
//                     <label className="text-sm block mb-2">
//                       Sizes
//                     </label>

//                     <input
//                       type="text"
//                       placeholder="S,M,L,XL"
//                       onChange={(e) =>
//                         setProductForm({
//                           ...productForm,
//                           availableSizes:
//                             e.target.value.split(
//                               ','
//                             ),
//                         })
//                       }
//                       className="w-full border px-4 py-3 outline-none"
//                     />
//                   </div>

//                   <div>
//                     <label className="text-sm block mb-2">
//                       Version
//                     </label>

//                     <select
//                       value={productForm.version}
//                       onChange={(e) =>
//                         setProductForm({
//                           ...productForm,
//                           version:
//                             e.target.value,
//                         })
//                       }
//                       className="w-full border px-4 py-3 outline-none"
//                     >
//                       <option value="fan">
//                         Fan Version
//                       </option>

//                       <option value="player">
//                         Player Version
//                       </option>
//                     </select>
//                   </div>

//                   <div>
//                     <label className="text-sm block mb-2">
//                       Upload Images
//                     </label>

//                     <input
//                       type="file"
//                       multiple
//                       accept="image/*"
//                       onChange={handleImageUpload}
//                       className="w-full border px-4 py-3"
//                     />
//                   </div>

//                   <div className="md:col-span-2">
//                     <label className="text-sm block mb-2">
//                       Description
//                     </label>

//                     <textarea
//                       rows="5"
//                       value={
//                         productForm.description
//                       }
//                       onChange={(e) =>
//                         setProductForm({
//                           ...productForm,
//                           description:
//                             e.target.value,
//                         })
//                       }
//                       className="w-full border px-4 py-3 outline-none"
//                     />
//                   </div>

//                   {uploading && (
//                     <p className="text-sm text-gray-500">
//                       Uploading...
//                     </p>
//                   )}

//                   {productForm.images.length >
//                     0 && (
//                     <div className="md:col-span-2 grid grid-cols-2 md:grid-cols-5 gap-4">
//                       {productForm.images.map(
//                         (image, index) => (
//                           <Image
//                             key={index}
//                             src={image.url}
//                             alt="product"
//                             width={300}
//                             height={300}
//                             className="w-full h-32 object-cover border"
//                           />
//                         )
//                       )}
//                     </div>
//                   )}

//                   <button
//                     type="submit"
//                     disabled={saving}
//                     className="bg-black text-white py-3 mt-2"
//                   >
//                     {saving
//                       ? 'Saving...'
//                       : editingProductId
//                       ? 'Update Jersey'
//                       : 'Create Jersey'}
//                   </button>

//                 </form>
//               </div>
//             )}

//             <div className="bg-white border overflow-hidden">

//               <div className="hidden md:grid grid-cols-12 border-b bg-[#fafafa] text-sm font-medium">

//                 <div className="col-span-5 p-4">
//                   Product
//                 </div>

//                 <div className="col-span-2 p-4">
//                   Price
//                 </div>

//                 <div className="col-span-2 p-4">
//                   Stock
//                 </div>

//                 <div className="col-span-3 p-4 text-right">
//                   Actions
//                 </div>
//               </div>

//               {products.map((product) => (
//                 <div
//                   key={product._id}
//                   className="grid grid-cols-1 md:grid-cols-12 border-b items-center"
//                 >

//                   <div className="col-span-5 p-4 flex items-center gap-4">

//                     <Image
//                       src={
//                         product.images?.[0]
//                           ?.url ||
//                         '/placeholder.png'
//                       }
//                       alt={product.name}
//                       width={80}
//                       height={80}
//                       className="w-20 h-20 object-cover border"
//                     />

//                     <div>
//                       <h3 className="font-medium">
//                         {product.name}
//                       </h3>

//                       <p className="text-sm text-gray-500">
//                         {product.teamName}
//                       </p>
//                     </div>
//                   </div>

//                   <div className="col-span-2 px-4 pb-4 md:pb-0">
//                     ৳{product.price}
//                   </div>

//                   <div className="col-span-2 px-4 pb-4 md:pb-0">
//                     {product.stock}
//                   </div>

//                   <div className="col-span-3 p-4 flex md:justify-end gap-2">

//                     <button
//                       onClick={() =>
//                         handleEditProduct(
//                           product
//                         )
//                       }
//                       className="border px-4 py-2 text-sm"
//                     >
//                       Update
//                     </button>

//                     <button
//                       onClick={() =>
//                         handleDeleteProduct(
//                           product._id
//                         )
//                       }
//                       className="bg-black text-white px-4 py-2 text-sm"
//                     >
//                       Delete
//                     </button>

//                   </div>
//                 </div>
//               ))}
//             </div>
//           </>
//         )}

//         {activeTab === 'users' && (
//           <div className="bg-white border overflow-hidden">

//             <div className="hidden md:grid grid-cols-12 border-b bg-[#fafafa] text-sm font-medium">

//               <div className="col-span-4 p-4">
//                 Name
//               </div>

//               <div className="col-span-4 p-4">
//                 Email
//               </div>

//               <div className="col-span-2 p-4">
//                 Role
//               </div>

//               <div className="col-span-2 p-4 text-right">
//                 Actions
//               </div>
//             </div>

//             {users.map((user) => (
//               <div
//                 key={user._id}
//                 className="grid grid-cols-1 md:grid-cols-12 border-b items-center"
//               >

//                 <div className="col-span-4 p-4">
//                   {user.name}
//                 </div>

//                 <div className="col-span-4 px-4 pb-4 md:pb-0 text-sm text-gray-600">
//                   {user.email}
//                 </div>

//                 <div className="col-span-2 px-4 pb-4 md:pb-0 capitalize">
//                   {user.role}
//                 </div>

//                 <div className="col-span-2 p-4 flex md:justify-end gap-2">

//                   <button
//                     onClick={() =>
//                       handleRoleUpdate(
//                         user._id,
//                         user.role ===
//                           'admin'
//                           ? 'user'
//                           : 'admin'
//                       )
//                     }
//                     className="border px-4 py-2 text-sm"
//                   >
//                     Change Role
//                   </button>

//                   <button
//                     onClick={() =>
//                       handleDeleteUser(
//                         user._id
//                       )
//                     }
//                     className="bg-black text-white px-4 py-2 text-sm"
//                   >
//                     Delete
//                   </button>

//                 </div>
//               </div>
//             ))}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }



// uprer code gula safe . ogula delete dewa jabe na 



'use client';

import { useEffect, useMemo, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

export default function AdminPage() {
  const { data: session, status } = useSession();
  const router = useRouter();

  const [activeTab, setActiveTab] = useState('products');
  const [showForm, setShowForm] = useState(false);
  const [products, setProducts] = useState([]);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editingProductId, setEditingProductId] = useState(null);

  // Video related states
  const [videos, setVideos] = useState([]);
  const [showVideoForm, setShowVideoForm] = useState(false);
  const [videoFile, setVideoFile] = useState(null);
  const [videoTitle, setVideoTitle] = useState('');
  const [videoDescription, setVideoDescription] = useState('');
  const [uploadingVideo, setUploadingVideo] = useState(false);
  const [deletingVideo, setDeletingVideo] = useState(false);

  const initialProduct = useMemo(
    () => ({
      name: '',
      price: '',
      stock: '',
      teamName: '',
      availableSizes: [],
      version: 'fan',
      description: '',
      offerPrice: '',
      images: [],
    }),
    []
  );

  const [productForm, setProductForm] = useState(initialProduct);

  const fetchProducts = async () => {
    try {
      const res = await fetch('/api/products', { cache: 'no-store' });
      const data = await res.json();
      setProducts(data || []);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchUsers = async () => {
    try {
      const res = await fetch('/api/users', { cache: 'no-store' });
      const data = await res.json();
      setUsers(data || []);
    } catch (error) {
      console.log(error);
    }
  };

  const fetchVideos = async () => {
    try {
      const res = await fetch('/api/stories', { cache: 'no-store' });
      const data = await res.json();
      setVideos(data || []);
    } catch (error) {
      console.log(error);
    }
  };

  const loadAllData = async () => {
    await Promise.all([fetchProducts(), fetchUsers(), fetchVideos()]);
    setLoading(false);
  };

  useEffect(() => {
    async function checkAdmin() {
      if (status === 'loading') return;

      if (status === 'unauthenticated') {
        router.push('/login');
        return;
      }

      if (session?.user?.role !== 'admin') {
        router.push('/');
        return;
      }

      await loadAllData();
    }

    checkAdmin();
  }, [status, session, router]);

  const resetForm = () => {
    setProductForm(initialProduct);
    setEditingProductId(null);
    setShowForm(false);
  };

  const resetVideoForm = () => {
    setVideoFile(null);
    setVideoTitle('');
    setVideoDescription('');
    setShowVideoForm(false);
  };

  const handleImageUpload = async (e) => {
    try {
      const files = Array.from(e.target.files);
      if (!files.length) return;

      const formData = new FormData();
      files.forEach((file) => {
        formData.append('images', file);
      });

      setUploading(true);
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message);
        return;
      }

      setProductForm((prev) => ({
        ...prev,
        images: [...prev.images, ...data.images],
      }));
    } catch (error) {
      console.log(error);
    } finally {
      setUploading(false);
    }
  };

  const handleVideoUpload = async (e) => {
    e.preventDefault();
    if (!videoFile) {
      alert('Please select a video file');
      return;
    }

    setUploadingVideo(true);
    const formData = new FormData();
    formData.append('video', videoFile);
    formData.append('title', videoTitle);
    formData.append('description', videoDescription);

    try {
      const res = await fetch('/api/stories', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (res.ok) {
        alert('Video uploaded successfully!');
        resetVideoForm();
        fetchVideos();
      } else {
        alert(data.message || 'Upload failed');
      }
    } catch (error) {
      console.error('Upload error:', error);
      alert('Upload failed');
    } finally {
      setUploadingVideo(false);
    }
  };

  const handleDeleteVideo = async (id, publicId) => {
    if (!confirm('Are you sure you want to delete this video?')) return;

    setDeletingVideo(true);
    try {
      const res = await fetch(`/api/stories?id=${id}&publicId=${publicId}`, {
        method: 'DELETE',
      });

      if (res.ok) {
        alert('Video deleted successfully');
        fetchVideos();
      } else {
        alert('Delete failed');
      }
    } catch (error) {
      console.error('Delete error:', error);
      alert('Delete failed');
    } finally {
      setDeletingVideo(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setSaving(true);

      const payload = {
        name: productForm.name,
        teamName: productForm.teamName,
        price: Number(productForm.price),
        offerPrice: Number(productForm.offerPrice),
        stock: Number(productForm.stock),
        availableSizes: productForm.availableSizes,
        version: productForm.version,
        description: productForm.description,
        images: productForm.images,
      };

      const url = editingProductId ? `/api/products/${editingProductId}` : '/api/products';
      const method = editingProductId ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message);
        return;
      }

      await loadAllData();
      resetForm();
      alert(editingProductId ? 'Product Updated' : 'Product Created');
    } catch (error) {
      console.log(error);
    } finally {
      setSaving(false);
    }
  };

  const handleEditProduct = (product) => {
    setEditingProductId(product._id);
    setProductForm({
      name: product.name || '',
      price: product.price || '',
      stock: product.stock || '',
      teamName: product.teamName || '',
      availableSizes: product.availableSizes || [],
      version: product.version || 'fan',
      description: product.description || '',
      offerPrice: product.offerPrice || '',
      images: product.images || [],
    });
    setShowForm(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleDeleteProduct = async (id) => {
    if (!confirm('Delete this jersey?')) return;

    try {
      await fetch(`/api/products/${id}`, { method: 'DELETE' });
      await loadAllData();
    } catch (error) {
      console.log(error);
    }
  };

  const handleDeleteUser = async (id) => {
    if (!confirm('Delete this user?')) return;

    try {
      await fetch(`/api/users/${id}`, { method: 'DELETE' });
      await loadAllData();
    } catch (error) {
      console.log(error);
    }
  };

  const handleRoleUpdate = async (id, role) => {
    try {
      await fetch(`/api/users/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role }),
      });
      await loadAllData();
    } catch (error) {
      console.log(error);
    }
  };

  if (loading || status === 'loading') {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-black mb-2"></div>
          <p className="text-gray-600">Loading Dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f5f5] p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-semibold">Admin Panel</h1>
            <p className="text-sm text-gray-500 mt-1">Manage jerseys, videos & users</p>
          </div>

          <div className="flex gap-2 flex-wrap">
            <button
              onClick={() => setActiveTab('products')}
              className={`px-5 py-2 border text-sm transition-all duration-200 ${
                activeTab === 'products' ? 'bg-black text-white' : 'bg-white hover:bg-gray-50'
              }`}
            >
              Products ({products.length})
            </button>

            <button
              onClick={() => setActiveTab('videos')}
              className={`px-5 py-2 border text-sm transition-all duration-200 ${
                activeTab === 'videos' ? 'bg-black text-white' : 'bg-white hover:bg-gray-50'
              }`}
            >
              Videos ({videos.length})
            </button>

            <button
              onClick={() => setActiveTab('users')}
              className={`px-5 py-2 border text-sm transition-all duration-200 ${
                activeTab === 'users' ? 'bg-black text-white' : 'bg-white hover:bg-gray-50'
              }`}
            >
              Users ({users.length})
            </button>
          </div>
        </div>

        {/* Products Tab - আপনার বিদ্যমান কোড অপরিবর্তিত */}
        {activeTab === 'products' && (
          <>
            <div className="bg-white border p-5 mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-medium">Available Jerseys</h2>
                <p className="text-sm text-gray-500 mt-1">Total: {products.length}</p>
              </div>
              <button
                onClick={() => {
                  resetForm();
                  setShowForm(true);
                }}
                className="bg-black text-white px-5 py-2 text-sm hover:bg-gray-800 transition-all duration-200"
              >
                Add New Jersey
              </button>
            </div>

            {showForm && (
              <div className="bg-white border p-6 mb-8 transition-all duration-300">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-medium">
                    {editingProductId ? 'Update Jersey' : 'Add Jersey'}
                  </h2>
                  <button
                    onClick={resetForm}
                    className="border px-4 py-2 text-sm hover:bg-gray-50 transition-all duration-200"
                  >
                    Close
                  </button>
                </div>

                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  <div>
                    <label className="text-sm block mb-2">Product Name</label>
                    <input
                      type="text"
                      required
                      value={productForm.name}
                      onChange={(e) =>
                        setProductForm({ ...productForm, name: e.target.value })
                      }
                      className="w-full border px-4 py-3 outline-none focus:border-black transition-all duration-200"
                    />
                  </div>

                  <div>
                    <label className="text-sm block mb-2">Team Name</label>
                    <input
                      type="text"
                      required
                      value={productForm.teamName}
                      onChange={(e) =>
                        setProductForm({ ...productForm, teamName: e.target.value })
                      }
                      className="w-full border px-4 py-3 outline-none focus:border-black transition-all duration-200"
                    />
                  </div>

                  <div>
                    <label className="text-sm block mb-2">Price</label>
                    <input
                      type="number"
                      required
                      value={productForm.price}
                      onChange={(e) =>
                        setProductForm({ ...productForm, price: e.target.value })
                      }
                      className="w-full border px-4 py-3 outline-none focus:border-black transition-all duration-200"
                    />
                  </div>

                  <div>
                    <label className="text-sm block mb-2">Stock</label>
                    <input
                      type="number"
                      required
                      value={productForm.stock}
                      onChange={(e) =>
                        setProductForm({ ...productForm, stock: e.target.value })
                      }
                      className="w-full border px-4 py-3 outline-none focus:border-black transition-all duration-200"
                    />
                  </div>

                  <div>
                    <label className="text-sm block mb-2">Offer Price</label>
                    <input
                      type="number"
                      value={productForm.offerPrice}
                      onChange={(e) =>
                        setProductForm({ ...productForm, offerPrice: e.target.value })
                      }
                      className="w-full border px-4 py-3 outline-none focus:border-black transition-all duration-200"
                    />
                  </div>

                  <div>
                    <label className="text-sm block mb-2">Sizes (comma separated)</label>
                    <input
                      type="text"
                      placeholder="S,M,L,XL"
                      onChange={(e) =>
                        setProductForm({
                          ...productForm,
                          availableSizes: e.target.value.split(','),
                        })
                      }
                      className="w-full border px-4 py-3 outline-none focus:border-black transition-all duration-200"
                    />
                  </div>

                  <div>
                    <label className="text-sm block mb-2">Version</label>
                    <select
                      value={productForm.version}
                      onChange={(e) =>
                        setProductForm({ ...productForm, version: e.target.value })
                      }
                      className="w-full border px-4 py-3 outline-none focus:border-black transition-all duration-200"
                    >
                      <option value="fan">Fan Version</option>
                      <option value="player">Player Version</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-sm block mb-2">Upload Images</label>
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="w-full border px-4 py-3 file:mr-4 file:py-2 file:px-4 file:border-0 file:text-sm file:bg-black file:text-white hover:file:bg-gray-800"
                    />
                  </div>

                  <div className="md:col-span-2">
                    <label className="text-sm block mb-2">Description</label>
                    <textarea
                      rows="5"
                      value={productForm.description}
                      onChange={(e) =>
                        setProductForm({ ...productForm, description: e.target.value })
                      }
                      className="w-full border px-4 py-3 outline-none focus:border-black transition-all duration-200"
                    />
                  </div>

                  {uploading && (
                    <p className="text-sm text-gray-500 animate-pulse">Uploading images...</p>
                  )}

                  {productForm.images.length > 0 && (
                    <div className="md:col-span-2 grid grid-cols-2 md:grid-cols-5 gap-4">
                      {productForm.images.map((image, index) => (
                        <div key={index} className="relative group">
                          <Image
                            src={image.url}
                            alt="product"
                            width={300}
                            height={300}
                            // size added 
                             sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                            className="w-full h-32 object-cover border transition-all duration-200 group-hover:opacity-90"
                          />
                          <button
                            type="button"
                            onClick={() => {
                              setProductForm({
                                ...productForm,
                                images: productForm.images.filter((_, i) => i !== index),
                              });
                            }}
                            className="absolute top-1 right-1 bg-red-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs hover:bg-red-700 transition-all duration-200"
                          >
                            ×
                          </button>
                        </div>
                      ))}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={saving}
                    className="bg-black text-white py-3 mt-2 hover:bg-gray-800 transition-all duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                    {saving ? 'Saving...' : editingProductId ? 'Update Jersey' : 'Create Jersey'}
                  </button>
                </form>
              </div>
            )}

            <div className="bg-white border overflow-hidden">
              <div className="hidden md:grid grid-cols-12 border-b bg-[#fafafa] text-sm font-medium">
                <div className="col-span-5 p-4">Product</div>
                <div className="col-span-2 p-4">Price</div>
                <div className="col-span-2 p-4">Stock</div>
                <div className="col-span-3 p-4 text-right">Actions</div>
              </div>

              {products.map((product) => (
                <div key={product._id} className="grid grid-cols-1 md:grid-cols-12 border-b items-center hover:bg-gray-50 transition-all duration-200">
                  <div className="col-span-5 p-4 flex items-center gap-4">
                    <Image
                      src={product.images?.[0]?.url || '/placeholder.png'}
                      alt={product.name}
                      width={80}
                      height={80}
                      // size added 
                       sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
                      className="w-20 h-20 object-cover border"
                    />
                    <div>
                      <h3 className="font-medium">{product.name}</h3>
                      <p className="text-sm text-gray-500">{product.teamName}</p>
                    </div>
                  </div>

                  <div className="col-span-2 px-4 pb-4 md:pb-0">৳{product.price}</div>
                  <div className="col-span-2 px-4 pb-4 md:pb-0">{product.stock}</div>

                  <div className="col-span-3 p-4 flex md:justify-end gap-2">
                    <button
                      onClick={() => handleEditProduct(product)}
                      className="border px-4 py-2 text-sm hover:bg-gray-100 transition-all duration-200"
                    >
                      Update
                    </button>
                    <button
                      onClick={() => handleDeleteProduct(product._id)}
                      className="bg-black text-white px-4 py-2 text-sm hover:bg-gray-800 transition-all duration-200"
                    >
                      Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}

        {/* Videos Tab - নতুন সেকশন */}
        {activeTab === 'videos' && (
          <>
            <div className="bg-white border p-5 mb-6 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-medium">Video Highlights</h2>
                <p className="text-sm text-gray-500 mt-1">Total: {videos.length} videos</p>
              </div>
              <button
                onClick={() => setShowVideoForm(!showVideoForm)}
                className="bg-black text-white px-5 py-2 text-sm hover:bg-gray-800 transition-all duration-200"
              >
                {showVideoForm ? 'Cancel' : 'Upload Video'}
              </button>
            </div>

            {showVideoForm && (
              <div className="bg-white border p-6 mb-8 transition-all duration-300">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-medium">Upload New Video</h2>
                  <button
                    onClick={resetVideoForm}
                    className="border px-4 py-2 text-sm hover:bg-gray-50 transition-all duration-200"
                  >
                    Close
                  </button>
                </div>

                <form onSubmit={handleVideoUpload} className="space-y-5">
                  <div>
                    <label className="text-sm block mb-2">Video File (MP4, MOV, AVI)</label>
                    <input
                      type="file"
                      accept="video/*"
                      onChange={(e) => setVideoFile(e.target.files[0])}
                      required
                      className="w-full border px-4 py-3 file:mr-4 file:py-2 file:px-4 file:border-0 file:text-sm file:bg-black file:text-white hover:file:bg-gray-800"
                    />
                    <p className="text-xs text-gray-500 mt-1">Recommended: MP4 format, max 50MB</p>
                  </div>

                  <div>
                    <label className="text-sm block mb-2">Video Title</label>
                    <input
                      type="text"
                      value={videoTitle}
                      onChange={(e) => setVideoTitle(e.target.value)}
                      placeholder="e.g., Champions League Highlights 2024"
                      className="w-full border px-4 py-3 outline-none focus:border-black transition-all duration-200"
                    />
                  </div>

                  <div>
                    <label className="text-sm block mb-2">Description (Optional)</label>
                    <textarea
                      rows="3"
                      value={videoDescription}
                      onChange={(e) => setVideoDescription(e.target.value)}
                      placeholder="Tell viewers about this video..."
                      className="w-full border px-4 py-3 outline-none focus:border-black transition-all duration-200"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={uploadingVideo}
                    className="bg-black text-white py-3 px-6 hover:bg-gray-800 transition-all duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed"
                  >
                    {uploadingVideo ? 'Uploading...' : 'Upload Video'}
                  </button>
                </form>
              </div>
            )}

            {videos.length === 0 && !showVideoForm ? (
              <div className="bg-white border p-12 text-center">
                <div className="text-6xl mb-4">🎬</div>
                <h3 className="text-lg font-medium mb-2">No Videos Yet</h3>
                <p className="text-gray-500 mb-4">Upload your first highlight video</p>
                <button
                  onClick={() => setShowVideoForm(true)}
                  className="bg-black text-white px-5 py-2 text-sm hover:bg-gray-800 transition-all duration-200"
                >
                  Upload Video
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {videos.map((video) => (
                  <div
                    key={video._id}
                    className="bg-white border overflow-hidden hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1"
                  >
                    <div className="relative aspect-video bg-black">
                      <video
                        src={video.videoUrl}
                        className="w-full h-full object-cover"
                        controls
                        muted
                        preload="metadata"
                      />
                      <div className="absolute top-2 right-2 bg-black bg-opacity-70 text-white text-xs px-2 py-1 rounded">
                        🎬 Highlight
                      </div>
                    </div>

                    <div className="p-4">
                      <h3 className="font-semibold text-lg mb-1 line-clamp-1">{video.title}</h3>
                      <p className="text-sm text-gray-500 line-clamp-2 mb-3">
                        {video.description || 'No description provided'}
                      </p>

                      <div className="flex items-center justify-between text-xs text-gray-400 mb-3">
                        <span>📅 {new Date(video.createdAt).toLocaleDateString()}</span>
                        <span>⏱️ {Math.floor(video.duration || 0)} sec</span>
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => window.open(video.videoUrl, '_blank')}
                          className="flex-1 border px-4 py-2 text-sm hover:bg-gray-50 transition-all duration-200"
                        >
                          Preview
                        </button>
                        <button
                          onClick={() => handleDeleteVideo(video._id, video.publicId)}
                          disabled={deletingVideo}
                          className="flex-1 bg-black text-white px-4 py-2 text-sm hover:bg-red-700 transition-all duration-200 disabled:bg-gray-400"
                        >
                          {deletingVideo ? 'Deleting...' : 'Delete'}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        )}

        {/* Users Tab - আপনার বিদ্যমান কোড অপরিবর্তিত */}
        {activeTab === 'users' && (
          <div className="bg-white border overflow-hidden">
            <div className="hidden md:grid grid-cols-12 border-b bg-[#fafafa] text-sm font-medium">
              <div className="col-span-4 p-4">Name</div>
              <div className="col-span-4 p-4">Email</div>
              <div className="col-span-2 p-4">Role</div>
              <div className="col-span-2 p-4 text-right">Actions</div>
            </div>

            {users.map((user) => (
              <div
                key={user._id}
                className="grid grid-cols-1 md:grid-cols-12 border-b items-center hover:bg-gray-50 transition-all duration-200"
              >
                <div className="col-span-4 p-4">{user.name}</div>
                <div className="col-span-4 px-4 pb-4 md:pb-0 text-sm text-gray-600">
                  {user.email}
                </div>
                <div className="col-span-2 px-4 pb-4 md:pb-0 capitalize">
                  <span
                    className={`px-2 py-1 text-xs rounded ${
                      user.role === 'admin'
                        ? 'bg-black text-white'
                        : 'bg-gray-200 text-gray-700'
                    }`}
                  >
                    {user.role}
                  </span>
                </div>

                <div className="col-span-2 p-4 flex md:justify-end gap-2">
                  <button
                    onClick={() => handleRoleUpdate(user._id, user.role === 'admin' ? 'user' : 'admin')}
                    className="border px-4 py-2 text-sm hover:bg-gray-100 transition-all duration-200"
                  >
                    Change Role
                  </button>
                  <button
                    onClick={() => handleDeleteUser(user._id)}
                    className="bg-black text-white px-4 py-2 text-sm hover:bg-red-700 transition-all duration-200"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}