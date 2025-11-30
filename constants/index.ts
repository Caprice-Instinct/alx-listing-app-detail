import { PropertyProps } from "@/interfaces/index";

export const PROPERTYLISTINGSAMPLE: PropertyProps[] = [
  {
    name: "Cozy Cottage",
    rating: 4.8,
    address: { city: "Nairobi", country: "Kenya" },
    image:
      "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80",
    description:
      "A cozy cottage in the heart of the city. Perfect for a relaxing getaway.",
    category: ["WiFi", "Kitchen", "Free parking", "Washing machine"],
    price: 120,
    reviews: [
      {
        name: "Jane Doe",
        avatar: "https://randomuser.me/api/portraits/women/1.jpg",
        rating: 5,
        comment: "Amazing place! Super clean and comfortable.",
      },
      {
        name: "John Smith",
        avatar: "https://randomuser.me/api/portraits/men/2.jpg",
        rating: 4,
        comment: "Great location and amenities. Would stay again.",
      },
    ],
  },
  // Add more sample properties as needed
];
