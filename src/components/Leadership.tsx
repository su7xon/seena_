import React from 'react';
import { Mail, User, MapPin, Phone } from 'lucide-react';
import { subscribeToUpdates, getGlobalMembers } from './AdminPanel';

const Leadership = () => {
  const [members, setMembers] = React.useState([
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
  ]);

  // Subscribe to admin updates
  React.useEffect(() => {
    const unsubscribe = subscribeToUpdates(() => {
      const globalMembers = getGlobalMembers();
      if (globalMembers.length > 0) {
        setMembers(globalMembers);
      }
    });

    return unsubscribe;
  }, []);

  const getPositionColor = (position: string) => {
    if (position.includes('President') || position.includes('Founder')) return 'from-blue-500 to-blue-600';
    if (position.includes('Secretary')) return 'from-emerald-500 to-emerald-600';
    if (position.includes('Treasurer')) return 'from-orange-500 to-orange-600';
    if (position.includes('Advisor')) return 'from-purple-500 to-purple-600';
    if (position.includes('Publicity')) return 'from-pink-500 to-pink-600';
    return 'from-gray-500 to-gray-600';
  };

  return (
    <section id="leadership" className="py-20 bg-gradient-to-br from-gray-50 via-emerald-50/30 to-blue-50/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Our Leadership Team</h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Meet the dedicated individuals who lead our organization with passion and commitment to social welfare and animal care.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {members.map((member, index) => (
            <div key={index} className="bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 border border-emerald-100">
              <div className="flex items-center mb-6">
                <div className={`w-16 h-16 bg-gradient-to-br ${getPositionColor(member.position)} rounded-full flex items-center justify-center mr-4 shadow-lg`}>
                  <User className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{member.name}</h3>
                  <p className="text-sm font-medium text-emerald-600">{member.position}</p>
                  <span className="inline-block bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded-full mt-1">
                    {member.membershipType}
                  </span>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <User className="w-4 h-4 text-gray-500 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-600">Father/Husband:</p>
                    <p className="text-sm font-medium text-gray-900">{member.father}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-gray-500 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-600">Address:</p>
                    <p className="text-sm font-medium text-gray-900">{member.address}</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-gray-500 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-600">Phone:</p>
                    <a 
                      href={`tel:+91${member.phone}`}
                      className="text-sm font-medium text-emerald-600 hover:text-emerald-800 transition-colors"
                    >
                      +91-{member.phone}
                    </a>
                  </div>
                </div>
                
                <div className="flex items-start gap-3">
                  <Mail className="w-4 h-4 text-gray-500 mt-1 flex-shrink-0" />
                  <div>
                    <p className="text-sm text-gray-600">Email:</p>
                    <a 
                      href={`mailto:${member.email}`}
                      className="text-sm font-medium text-emerald-600 hover:text-emerald-800 transition-colors break-all"
                    >
                      {member.email}
                    </a>
                  </div>
                </div>
                
                <div className="mt-4 p-4 bg-gradient-to-r from-emerald-50 to-blue-50 rounded-lg border-l-4 border-emerald-500">
                  <p className="text-sm text-gray-700 font-medium mb-1">Role & Responsibilities:</p>
                  <p className="text-sm text-gray-600">{member.role}</p>
                </div>

                <div className="flex items-center justify-between text-xs text-gray-500 pt-2 border-t border-gray-100">
                  <span>Occupation: {member.occupation}</span>
                  <span>Member Type: {member.membershipType}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-16 bg-gradient-to-r from-emerald-600 to-blue-600 rounded-2xl p-8 text-white relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <div className="absolute top-4 left-4 text-6xl">🤝</div>
            <div className="absolute bottom-4 right-4 text-6xl">🐄</div>
          </div>
          
          <div className="relative z-10 text-center">
            <h3 className="text-3xl font-bold mb-4">Join Our Leadership Team</h3>
            <p className="text-xl mb-6 opacity-90">
              We are always looking for passionate individuals who share our commitment to social welfare and animal care. 
              If you would like to contribute to our cause, please get in touch with us.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-3 bg-white text-emerald-600 font-semibold rounded-full hover:bg-gray-100 transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Contact Leadership
              </a>
              <a
                href="#volunteer"
                className="inline-flex items-center justify-center px-8 py-3 border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-emerald-600 transition-colors duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
              >
                Become a Volunteer
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Leadership;