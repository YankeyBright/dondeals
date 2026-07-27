import iphone15ProMax from "@/assets/iphone/iPhone15Promax.png";
import iphone14 from "@/assets/iphone/iphone14.png";
import iphone13 from "@/assets/iphone/iphone13.png";
import iphone15 from "@/assets/iphone/iphone15.png";
import iphone12 from "@/assets/iphone/iphone12.png";
import MacBookAirM2 from "@/assets/laptop/MacBookAirM2.jpg"
import hppavillion15 from "@/assets/laptop/hppavillion15.png"
import dellxps16 from "@/assets/laptop/hppavillion15.png"
import LenovoThinkPadE14 from "@/assets/laptop/LenovoThinkPadE14.png"
import MacBookPro14M3 from "@/assets/laptop/MacBookPro14M3.png"
import ASUSVivoBook15 from "@/assets/laptop/ASUSVivoBook15.png"


export interface Deal {
  id: number;
  name: string;
  category: "iphone" | "laptop";
  condition: "New" | "Used";
  price: number;
  storage: string;
  color: string;
  location: string;
  description: string;
  whatsapp: string;
  image: string;
}

export const deals: Deal[] = [
  { id: 1, name: "iPhone 15 Pro Max", category: "iphone", condition: "New", price: 6500, storage: "256GB", color: "Black Titanium", location: "Accra, Osu", description: "Brand new sealed box. 48MP camera, USB-C, A17 Pro chip. Comes with full Apple accessories.", whatsapp: "0244000001", image: iphone15ProMax },
  { id: 2, name: "iPhone 14", category: "iphone", condition: "Used", price: 3200, storage: "128GB", color: "Midnight", location: "Kumasi, Adum", description: "Used, excellent condition. Battery health 89%. No scratches. Original charger included.", whatsapp: "0244000002", image: iphone14 },
  { id: 3, name: "iPhone 13", category: "iphone", condition: "Used", price: 2500, storage: "128GB", color: "Blue", location: "Accra, Madina", description: "Fairly used. Battery health 85%. Comes with charger and case. Screen in perfect condition.", whatsapp: "0244000003", image: iphone13 },
  { id: 4, name: "iPhone 15", category: "iphone", condition: "New", price: 5200, storage: "128GB", color: "Pink", location: "Accra, East Legon", description: "Brand new sealed. Dynamic Island, 48MP main camera. Full accessories in box.", whatsapp: "0244000004", image: iphone15 },
  { id: 5, name: "iPhone 12", category: "iphone", condition: "Used", price: 1800, storage: "64GB", color: "blue", location: "Tema, Community 1", description: "Good condition. Minor scratches on back. Works perfectly. Great starter iPhone.", whatsapp: "0244000005", image: iphone12 },
  { id: 6, name: "iPhone 14 Pro", category: "iphone", condition: "New", price: 5800, storage: "256GB", color: "Deep Purple", location: "Accra, Airport", description: "New sealed. Always-On display, 48MP Pro camera system. Apple warranty included.", whatsapp: "0244000006", image: iphone14 },
  { id: 7, name: "MacBook Air M2", category: "laptop", condition: "New", price: 9500, storage: "256GB SSD", color: "Space Gray", location: "Accra, Osu", description: "Brand new. Apple M2 chip, 8GB RAM, 15-hour battery. Fanless design. Sealed box.", whatsapp: "0244000007", image: MacBookAirM2 },
  { id: 8, name: "HP Pavilion 15", category: "laptop", condition: "Used", price: 3800, storage: "512GB SSD", color: "Silver", location: "Accra, Kaneshie", description: "Used, good condition. Intel i5, 8GB RAM. Minor keyboard wear. Charger included.", whatsapp: "0244000008", image: hppavillion15 },
  { id: 9, name: "Dell XPS 13", category: "laptop", condition: "New", price: 8200, storage: "512GB SSD", color: "Black", location: "Accra, Labone", description: "New sealed. Intel i7, 16GB RAM, 13-inch OLED display. Ultra-thin and powerful.", whatsapp: "0244000009", image: dellxps16 },
  { id: 10, name: "Lenovo ThinkPad E14", category: "laptop", condition: "Used", price: 3200, storage: "256GB SSD", color: "Black", location: "Kumasi, Tech Junction", description: "Used. AMD Ryzen 5, 8GB RAM. Business-grade durability. Great for students and office.", whatsapp: "0244000010", image:  LenovoThinkPadE14},
  { id: 11, name: 'MacBook Pro 14" M3', category: "laptop", condition: "New", price: 14500, storage: "512GB SSD", color: "Silver", location: "Accra, East Legon", description: "Brand new. M3 Pro chip, 18GB RAM. Liquid Retina XDR display. For professionals.", whatsapp: "0244000011", image: MacBookPro14M3 },
  { id: 12, name: "ASUSVivoBook15", category: "laptop", condition: "Used", price: 2400, storage: "256GB SSD", color: "Blue", location: "Accra, Dansoman", description: "Fairly used. Intel i3, 4GB RAM. Great budget laptop for school and basic work.", whatsapp: "0244000012", image:  ASUSVivoBook15},
];
