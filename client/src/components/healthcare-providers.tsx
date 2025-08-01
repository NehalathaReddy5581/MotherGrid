interface HealthcareProvidersProps {
  // Add any props needed
}

export default function HealthcareProviders({}: HealthcareProvidersProps) {
  const providers = [
    {
      id: 1,
      name: "Dr. Sarah Martinez",
      specialty: "Obstetrician",
      rating: 4.9,
      distance: "0.8 miles",
      availability: "Available Today",
      image: "fas fa-user-md",
      inNetwork: true,
      phone: "(555) 123-4567"
    },
    {
      id: 2,
      name: "Women's Health Center",
      specialty: "Maternal Care",
      rating: 4.8,
      distance: "1.2 miles",
      availability: "Next: Tomorrow 9 AM",
      image: "fas fa-hospital",
      inNetwork: true,
      phone: "(555) 234-5678"
    },
    {
      id: 3,
      name: "Dr. Michael Chen",
      specialty: "Ultrasound Specialist",
      rating: 4.7,
      distance: "2.1 miles",
      availability: "Next: Friday 2 PM",
      image: "fas fa-user-md",
      inNetwork: true,
      phone: "(555) 345-6789"
    }
  ];

  const emergencyContacts = [
    {
      name: "24/7 Maternity Helpline",
      number: "(555) 911-BABY",
      description: "Emergency pregnancy concerns"
    },
    {
      name: "Insurance Support",
      number: "(555) 123-CARE",
      description: "Coverage and claims help"
    }
  ];

  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-neutral-200">
      <div className="flex items-center justify-between mb-6">
        <div>
          <h3 className="text-lg font-semibold text-neutral-800">Healthcare Providers</h3>
          <p className="text-sm text-neutral-500">In-network providers near you</p>
        </div>
        <button className="text-primary hover:text-blue-700 text-sm font-medium">
          View All
        </button>
      </div>

      {/* Provider List */}
      <div className="space-y-4 mb-6">
        {providers.map((provider) => (
          <div key={provider.id} className="border border-neutral-200 rounded-lg p-4 hover:bg-neutral-50 transition-colors">
            <div className="flex items-start space-x-4">
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                <i className={`${provider.image} text-blue-600 text-lg`}></i>
              </div>
              
              <div className="flex-1">
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <h4 className="font-medium text-neutral-800">{provider.name}</h4>
                    <p className="text-sm text-neutral-600">{provider.specialty}</p>
                  </div>
                  <div className="text-right">
                    <div className="flex items-center space-x-1">
                      <i className="fas fa-star text-yellow-500 text-xs"></i>
                      <span className="text-sm font-medium">{provider.rating}</span>
                    </div>
                    {provider.inNetwork && (
                      <span className="bg-green-100 text-green-800 text-xs px-2 py-1 rounded-full mt-1 inline-block">
                        In-Network
                      </span>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-4">
                    <span className="text-neutral-500">
                      <i className="fas fa-map-marker-alt mr-1"></i>
                      {provider.distance}
                    </span>
                    <span className="text-green-600">
                      <i className="fas fa-clock mr-1"></i>
                      {provider.availability}
                    </span>
                  </div>
                  
                  <div className="flex space-x-2">
                    <button className="bg-primary text-white px-3 py-1 rounded text-xs hover:bg-blue-700 transition-colors">
                      Book Appointment
                    </button>
                    <button className="border border-neutral-300 px-3 py-1 rounded text-xs hover:bg-neutral-50 transition-colors">
                      <i className="fas fa-phone mr-1"></i>
                      Call
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Emergency Contacts */}
      <div className="border-t border-neutral-200 pt-4">
        <h4 className="font-medium text-neutral-800 mb-3">Emergency Contacts</h4>
        <div className="space-y-2">
          {emergencyContacts.map((contact, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-red-50 rounded-lg border border-red-200">
              <div>
                <h5 className="font-medium text-red-800 text-sm">{contact.name}</h5>
                <p className="text-red-600 text-xs">{contact.description}</p>
              </div>
              <a 
                href={`tel:${contact.number}`}
                className="bg-red-600 text-white px-3 py-1 rounded text-sm hover:bg-red-700 transition-colors"
              >
                <i className="fas fa-phone mr-1"></i>
                {contact.number}
              </a>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Actions */}
      <div className="mt-4 grid grid-cols-2 gap-3">
        <button className="bg-blue-50 border border-blue-200 text-blue-700 py-2 px-4 rounded-lg text-sm hover:bg-blue-100 transition-colors">
          <i className="fas fa-search mr-2"></i>
          Find Specialists
        </button>
        <button className="bg-green-50 border border-green-200 text-green-700 py-2 px-4 rounded-lg text-sm hover:bg-green-100 transition-colors">
          <i className="fas fa-calendar-plus mr-2"></i>
          Schedule Visit
        </button>
      </div>
    </div>
  );
}