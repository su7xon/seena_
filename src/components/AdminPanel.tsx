import React, { useState, useEffect } from 'react';
import { User, Mail, Phone, MapPin, Edit, Trash2, Plus, Save, X, Upload, Image as ImageIcon, Users, GalleryVertical as Gallery, LogOut } from 'lucide-react';

interface Member {
  id: string;
  name: string;
  position: string;
  father: string;
  address: string;
  email: string;
  phone: string;
  role: string;
  membershipType: string;
  occupation: string;
}

interface GalleryImage {
  id: string;
  src: string;
  title: string;
  category: string;
}

// Global state management for admin changes
let globalMembers: Member[] = [];
let globalGalleryImages: GalleryImage[] = [];
let updateCallbacks: (() => void)[] = [];

export const subscribeToUpdates = (callback: () => void) => {
  updateCallbacks.push(callback);
  return () => {
    updateCallbacks = updateCallbacks.filter(cb => cb !== callback);
  };
};

export const getGlobalMembers = () => globalMembers;
export const getGlobalGalleryImages = () => globalGalleryImages;

const notifyUpdates = () => {
  updateCallbacks.forEach(callback => callback());
};
const AdminPanel = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [loginData, setLoginData] = useState({ username: '', password: '' });
  const [activeTab, setActiveTab] = useState('leadership');
  const [members, setMembers] = useState<Member[]>([]);
  const [galleryImages, setGalleryImages] = useState<GalleryImage[]>([]);
  const [editingMember, setEditingMember] = useState<Member | null>(null);
  const [showAddMember, setShowAddMember] = useState(false);
  const [showAddImage, setShowAddImage] = useState(false);

  // Initialize with existing members
  useEffect(() => {
    const initialMembers: Member[] = [
      {
        id: '1',
        name: "Rudraksh Singh Bisht",
        position: "President/Founder",
        father: "Rajendra Singh Bisht",
        address: "8/392 ward 17, Heera nagar, Haldwani",
        email: "rudrakshsingh27bisht@gmail.com",
        phone: "9999999999",
        role: "Leading the organization's strategic vision and overall operations",
        membershipType: "Founder",
        occupation: "Student"
      },
      {
        id: '2',
        name: "Lata Bisht",
        position: "Secretary",
        father: "Rajendra Singh Bisht",
        address: "8/392 ward 17, Heera nagar, Haldwani",
        email: "narayanisenauk@gmail.com",
        phone: "9999999999",
        role: "Managing organizational documentation and meeting coordination",
        membershipType: "Honorary",
        occupation: "House Wife"
      },
      {
        id: '3',
        name: "Shiva Haryal",
        position: "Treasurer",
        father: "Anil Haryal",
        address: "himaliya farm ward -12, bareilly road, Haldwani",
        email: "shivaharya03@gmail.com",
        phone: "9759000001",
        role: "Financial management and fundraising activities",
        membershipType: "Life Time",
        occupation: "Business"
      },
      {
        id: '4',
        name: "Chanchal Dinesh Phulara",
        position: "Advisor",
        father: "Dinesh Chandra Phulara",
        address: "unchapul, ojagat mangala colony, lohariyasaal Talla, Haldwani",
        email: "chanchalphulara18@gmail.com",
        phone: "9568267831",
        role: "Providing strategic guidance and legal counsel",
        membershipType: "Honorary",
        occupation: "Student"
      },
      {
        id: '5',
        name: "Pratham Sau",
        position: "Event and Media Manager",
        father: "Mahesh Sahu",
        address: "Old ITI, Amba vihar, teen pani, barely road, Haldwani",
        email: "prathamodinson77@gmail.com",
        phone: "6395510889",
        role: "Managing events, media relations and digital presence",
        membershipType: "Honorary",
        occupation: "Student"
      },
      {
        id: '6',
        name: "Mahak Chawla",
        position: "Publicity Head",
        father: "Vijay Chawla",
        address: "near moti mahal school, ward no 4, bambaghora, Ramnagar Range, Nainital",
        email: "officialmahak31@gmail.com",
        phone: "8153041566",
        role: "Managing public relations and social media outreach",
        membershipType: "Honorary",
        occupation: "Student"
      },
      {
        id: '7',
        name: "Roshan Singh Mehra",
        position: "General Secretary",
        father: "Suresh Singh Mehra",
        address: "kamaluaaganj mehta, post office, lamachaur, Haldwani",
        email: "rohanmehra1420@gmail.com",
        phone: "9582973901",
        role: "Coordinating daily operations and member communications",
        membershipType: "Honorary",
        occupation: "Student"
      },
      {
        id: '8',
        name: "Manish Singh",
        position: "Executive Member",
        father: "Kheem Singh Karmiyal",
        address: "Mitrapuram Jawahar Jyoti, Damuaudunga, Post Haripur Nayak, Haldwani",
        email: "singmilan0222@gmail.com",
        phone: "9999999999",
        role: "Supporting organizational activities and program implementation",
        membershipType: "Honorary",
        occupation: "Student"
      },
      {
        id: '9',
        name: "Yuvraj Singh Sandhu",
        position: "Executive Member",
        father: "Jasbeer Singh",
        address: "RAIKUNI, P O DAULATPUR, GAULAPAR, Haldwani",
        email: "ys437891@gmail.com",
        phone: "9999999999",
        role: "Contributing to organizational growth and community outreach",
        membershipType: "Honorary",
        occupation: "Student"
      }
    ];

    const initialGallery: GalleryImage[] = [
      {
        id: '1',
        src: "/IMG-20250706-WA0009.jpg",
        title: "Elder Care Program - Personal Care",
        category: "Elder Care"
      },
      {
        id: '2',
        src: "/IMG-20250706-WA0010.jpg",
        title: "Community Gathering - Team Meeting",
        category: "Community Service"
      },
      {
        id: '3',
        src: "/IMG-20250706-WA0012.jpg",
        title: "Elder Care Support - Clothing Distribution",
        category: "Elder Care"
      },
      {
        id: '4',
        src: "/IMG-20250706-WA0014.jpg",
        title: "Community Outreach - Elder Support",
        category: "Community Service"
      }
    ];

    setMembers(initialMembers);
    setGalleryImages(initialGallery);
    
    // Update global state
    globalMembers = initialMembers;
    globalGalleryImages = initialGallery;
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (loginData.username === 'pratham.sau' && loginData.password === 'devesh1234') {
      setIsLoggedIn(true);
    } else {
      alert('Invalid credentials!');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setLoginData({ username: '', password: '' });
  };

  const handleSaveMember = (memberData: Member) => {
    let updatedMembers;
    if (editingMember) {
      updatedMembers = members.map(m => m.id === memberData.id ? memberData : m);
    } else {
      const newMember = { ...memberData, id: Date.now().toString() };
      updatedMembers = [...members, newMember];
    }
    
    setMembers(updatedMembers);
    globalMembers = updatedMembers;
    notifyUpdates();
    
    setEditingMember(null);
    setShowAddMember(false);
  };

  const handleDeleteMember = (id: string) => {
    if (confirm('Are you sure you want to delete this member?')) {
      const updatedMembers = members.filter(m => m.id !== id);
      setMembers(updatedMembers);
      globalMembers = updatedMembers;
      notifyUpdates();
    }
  };

  const handleAddImage = (imageData: Omit<GalleryImage, 'id'>) => {
    const newImage = { ...imageData, id: Date.now().toString() };
    const updatedImages = [...galleryImages, newImage];
    setGalleryImages(updatedImages);
    globalGalleryImages = updatedImages;
    notifyUpdates();
    setShowAddImage(false);
  };

  const handleDeleteImage = (id: string) => {
    if (confirm('Are you sure you want to delete this image?')) {
      const updatedImages = galleryImages.filter(img => img.id !== id);
      setGalleryImages(updatedImages);
      globalGalleryImages = updatedImages;
      notifyUpdates();
    }
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-900 via-purple-900 to-emerald-900 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl p-8 shadow-2xl w-full max-w-md">
          <div className="text-center mb-8">
            <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-4">
              <User className="w-10 h-10 text-white" />
            </div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Admin Panel</h1>
            <p className="text-gray-600">NARAYANI SENA Management System</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Username</label>
              <input
                type="text"
                value={loginData.username}
                onChange={(e) => setLoginData({...loginData, username: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter username"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
              <input
                type="password"
                value={loginData.password}
                onChange={(e) => setLoginData({...loginData, password: e.target.value})}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter password"
                required
              />
            </div>
            
            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-emerald-600 text-white py-3 rounded-lg font-semibold hover:from-blue-700 hover:to-emerald-700 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Login to Admin Panel
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <h1 className="text-2xl font-bold text-gray-900">NARAYANI SENA - Admin Panel</h1>
            <button
              onClick={handleLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              <LogOut className="w-4 h-4" />
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex space-x-8">
            <button
              onClick={() => setActiveTab('leadership')}
              className={`py-4 px-2 border-b-2 font-medium text-sm ${
                activeTab === 'leadership'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <Users className="w-5 h-5 inline mr-2" />
              Leadership Management
            </button>
            <button
              onClick={() => setActiveTab('gallery')}
              className={`py-4 px-2 border-b-2 font-medium text-sm ${
                activeTab === 'gallery'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <Gallery className="w-5 h-5 inline mr-2" />
              Gallery Management
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'leadership' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-gray-900">Leadership Management</h2>
              <button
                onClick={() => setShowAddMember(true)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add New Member
              </button>
            </div>

            <div className="grid gap-6">
              {members.map((member) => (
                <div key={member.id} className="bg-white rounded-lg p-6 shadow-sm border">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center mb-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-emerald-500 rounded-full flex items-center justify-center mr-4">
                          <User className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                          <p className="text-blue-600 font-medium">{member.position}</p>
                        </div>
                      </div>
                      
                      <div className="grid md:grid-cols-2 gap-4 text-sm">
                        <div className="flex items-center gap-2">
                          <User className="w-4 h-4 text-gray-500" />
                          <span>Father: {member.father}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Mail className="w-4 h-4 text-gray-500" />
                          <span>{member.email}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Phone className="w-4 h-4 text-gray-500" />
                          <span>+91-{member.phone}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="text-gray-500">Occupation:</span>
                          <span>{member.occupation}</span>
                        </div>
                        <div className="flex items-start gap-2 md:col-span-2">
                          <MapPin className="w-4 h-4 text-gray-500 mt-0.5" />
                          <span>{member.address}</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex gap-2">
                      <button
                        onClick={() => setEditingMember(member)}
                        className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                      >
                        <Edit className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => handleDeleteMember(member.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'gallery' && (
          <div>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-3xl font-bold text-gray-900">Gallery Management</h2>
              <button
                onClick={() => setShowAddImage(true)}
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <Plus className="w-4 h-4" />
                Add New Image
              </button>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {galleryImages.map((image) => (
                <div key={image.id} className="bg-white rounded-lg overflow-hidden shadow-sm border">
                  <img
                    src={image.src}
                    alt={image.title}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-4">
                    <h3 className="font-semibold text-gray-900 mb-1">{image.title}</h3>
                    <p className="text-sm text-gray-600 mb-3">{image.category}</p>
                    <div className="flex justify-end">
                      <button
                        onClick={() => handleDeleteImage(image.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Add/Edit Member Modal */}
      {(showAddMember || editingMember) && (
        <MemberModal
          member={editingMember}
          onSave={handleSaveMember}
          onClose={() => {
            setShowAddMember(false);
            setEditingMember(null);
          }}
        />
      )}

      {/* Add Image Modal */}
      {showAddImage && (
        <ImageModal
          onSave={handleAddImage}
          onClose={() => setShowAddImage(false)}
        />
      )}
    </div>
  );
};

// Member Modal Component
const MemberModal: React.FC<{
  member: Member | null;
  onSave: (member: Member) => void;
  onClose: () => void;
}> = ({ member, onSave, onClose }) => {
  const [formData, setFormData] = useState<Member>(
    member || {
      id: '',
      name: '',
      position: '',
      father: '',
      address: '',
      email: '',
      phone: '',
      role: '',
      membershipType: 'Honorary',
      occupation: ''
    }
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-gray-900">
            {member ? 'Edit Member' : 'Add New Member'}
          </h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Name *</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Position *</label>
              <input
                type="text"
                value={formData.position}
                onChange={(e) => setFormData({...formData, position: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Father's Name *</label>
              <input
                type="text"
                value={formData.father}
                onChange={(e) => setFormData({...formData, father: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Phone *</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => setFormData({...formData, phone: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email *</label>
            <input
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Address *</label>
            <textarea
              value={formData.address}
              onChange={(e) => setFormData({...formData, address: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={2}
              required
            />
          </div>

          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Membership Type</label>
              <select
                value={formData.membershipType}
                onChange={(e) => setFormData({...formData, membershipType: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="Honorary">Honorary</option>
                <option value="Life Time">Life Time</option>
                <option value="Founder">Founder</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Occupation</label>
              <input
                type="text"
                value={formData.occupation}
                onChange={(e) => setFormData({...formData, occupation: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Role & Responsibilities</label>
            <textarea
              value={formData.role}
              onChange={(e) => setFormData({...formData, role: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={3}
            />
          </div>

          <div className="flex justify-end gap-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Save className="w-4 h-4" />
              Save Member
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

// Image Modal Component
const ImageModal: React.FC<{
  onSave: (image: Omit<GalleryImage, 'id'>) => void;
  onClose: () => void;
}> = ({ onSave, onClose }) => {
  const [formData, setFormData] = useState({
    src: '',
    title: '',
    category: 'Community Service'
  });
  const [uploadMethod, setUploadMethod] = useState<'url' | 'file'>('file');
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');

  const categories = [
    "Community Service",
    "Animal Welfare", 
    "Education",
    "Healthcare",
    "Housing",
    "Food Security",
    "Training",
    "Elder Care"
  ];

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setPreviewUrl(result);
        setFormData({...formData, src: result});
      };
      reader.readAsDataURL(file);
    }
  };
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-2xl font-bold text-gray-900">Add New Image</h3>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-6 h-6" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Upload Method Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Upload Method</label>
            <div className="grid grid-cols-2 gap-4">
              <button
                type="button"
                onClick={() => setUploadMethod('file')}
                className={`p-3 rounded-lg border-2 transition-all duration-200 ${
                  uploadMethod === 'file'
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <Upload className="w-5 h-5 mx-auto mb-1" />
                <div className="text-sm font-medium">Upload File</div>
              </button>
              <button
                type="button"
                onClick={() => setUploadMethod('url')}
                className={`p-3 rounded-lg border-2 transition-all duration-200 ${
                  uploadMethod === 'url'
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-300 hover:border-gray-400'
                }`}
              >
                <ImageIcon className="w-5 h-5 mx-auto mb-1" />
                <div className="text-sm font-medium">Image URL</div>
              </button>
            </div>
          </div>
          {/* File Upload or URL Input */}
          {uploadMethod === 'file' ? (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Image File *</label>
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFileSelect}
                  className="hidden"
                  id="file-upload"
                  required
                />
                <label htmlFor="file-upload" className="cursor-pointer">
                  <Upload className="w-8 h-8 text-gray-400 mx-auto mb-2" />
                  <p className="text-sm text-gray-600">
                    {selectedFile ? selectedFile.name : 'Click to upload an image'}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">PNG, JPG, GIF up to 10MB</p>
                </label>
              </div>
              
              {/* Image Preview */}
              {previewUrl && (
                <div className="mt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">Preview</label>
                  <img
                    src={previewUrl}
                    alt="Preview"
                    className="w-full h-48 object-cover rounded-lg border border-gray-300"
                  />
                </div>
              )}
            </div>
          ) : (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Image URL *</label>
              <input
                type="url"
                value={formData.src}
                onChange={(e) => setFormData({...formData, src: e.target.value})}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="https://example.com/image.jpg"
                required
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Title *</label>
            <input
              type="text"
              value={formData.title}
              onChange={(e) => setFormData({...formData, title: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter image title/description"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Category *</label>
            <select
              value={formData.category}
              onChange={(e) => setFormData({...formData, category: e.target.value})}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              required
            >
              {categories.map(category => (
                <option key={category} value={category}>{category}</option>
              ))}
            </select>
          </div>

          <div className="flex justify-end gap-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Save className="w-4 h-4" />
              {uploadMethod === 'file' ? 'Upload Image' : 'Add Image'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AdminPanel;