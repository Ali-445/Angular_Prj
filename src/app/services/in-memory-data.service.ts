

import { InMemoryDbService } from 'angular-in-memory-web-api';
import { Injectable } from '@angular/core';
@Injectable({
  providedIn: 'root',
})
export class InMemoryDataService implements InMemoryDbService {
  createDb() {


    const items = [
       
      {   
          itemProduct: { 
          productId: 1,  
          productTitle: 'Iphone17',  
          productPrice: 14000,  
          img_url: 'images/products/iphone17.jpg', 
          productDescription: 'Apple iPhone 17 Pro, US Version, 256GB, eSIM, Cosmic Orange- Unlocked (Renewed)',
          productType: 'SmartPhone',
          productQuantite: 20
 
        }, 
        Quantite: 1
      },

      { 
        itemProduct: { 
          productId: 2, 
          productTitle: 'samsung', 
          productPrice: 12000,
          img_url: 'images/products/samsung_tv.jpg',
          productDescription: 'Samsung 65" Q7F QLED 4K Vision AI Smart TV 2025',
          productType: 'tv',
          productQuantite: 10 

        }, 
        Quantite: 1 
      },
      { 
        itemProduct: { 
          productId: 3, 
          productTitle: 'xiaomi', 
          productPrice: 6000,
          img_url: 'images/products/xiaomi-pad.jpg',
          productDescription: ' Xiaomi Tab Pad 7 12GB RAM and 256GB storage, Qualcomm Snapdragon 7+ Gen 3 processor ',
          productType: 'tablet',
          productQuantite:3

        }, 
        Quantite: 1
      },
       { 
        itemProduct: { 
          productId: 4, 
          productTitle: 'asus', 
          productPrice: 13000,
          img_url: 'images/products/asus.jpg',
          productDescription: ' ASUS ROG Phone 8 Pro Unlocked Android Phone, US Version, 6.78" 165Hz AMOLED Display, 512GB, 16GB RAM, 5500mAh Battery, 50MP Gimbal Camera, 32MP Front, Snapdragon 8 Gen 3, Dual-SIM, Phantom Black ',
          productType: 'SmartPhone',
          productQuantite:6

        }, 
        Quantite: 1
      },
       { 
        itemProduct: { 
          productId: 5, 
          productTitle: 'acer', 
          productPrice: 13000,
          img_url: 'images/products/acer-tv.jpg',
          productDescription: ' acer 80 cm (32 inches) G Plus Series HD Ready LED Smart Google TV AR32HDGGR2841AD ',
          productType: 'tv',
          productQuantite:13

        }, 
        Quantite: 1
      },
       { 
        itemProduct: { 
          productId: 6, 
          productTitle: 'Kinstone', 
          productPrice: 800,
          img_url: 'images/products/kinstone.jpg',
          productDescription: 'kinstone 10.1" 4G LTE Android Tablet with 8GB RAM & 128GB Storage (1TB Expandable) - Octa-Core Chip, 8000mAh Battery, Dual SIM Slots, Metal Body - Best Amazon Tablet for Work & Playe ',
          productType: 'tablet',
          productQuantite:24

        }, 
        Quantite: 1
      },

      { 
        itemProduct: { 
          productId: 8, 
          productTitle: 'xiaomi', 
          productPrice: 4000,
          img_url: 'images/products/xiaomi-tv.jpg',
          productDescription: 'XIAOMI TV F 65, 165 cm (65 Pouces), 4K UHD, Smart TV, Fire TV, Contrôle Vocal Alexa, HDR10, MEMC, Mode Game Boost 120Hz, 2Go+32Go, Compatible avec AirPlay',
          productType: 'tv',
          productQuantite:16
        }, 
        Quantite: 1
      },

       { 
        itemProduct: { 
          productId: 7, 
          productTitle: 'samsung', 
          productPrice: 9000,
          img_url: 'images/products/samsung-tab.jpg',
          productDescription: 'Samsung Galaxy Tab A9 (SM-X110), 64GB 4GB RAM, WiFi Only, International Version (15W Wall Charger Bundle) (Gray) ',
          productType: 'tablet',
          productQuantite:17

        }, 
        Quantite: 1
      },

       { 
        itemProduct: { 
          productId: 8, 
          productTitle: 'OnePlus 13', 
          productPrice: 7000,
          img_url: 'images/products/onePlus.jpg',
          productDescription: 'OnePlus 13,12GB RAM + 256GB Storage,Refresh Rate	120 Hz, Dual-SIM, Unlocked Android Smartphone, Snapdragon 8 Elite, 80W SUPERVOOC Fast Charging and 50W AIRVOOC Charging, Advanced Hasselblad Camera, 2025, Black Eclipse ',
          productType: 'SmartPhone',
          productQuantite:14

        }, 
        Quantite: 1
      },
       { 
        itemProduct: { 
          productId: 9, 
          productTitle: 'RedMagic', 
          productPrice: 12000,
          img_url: 'images/products/redMagic.jpg',
          productDescription: 'REDMAGIC 11 Pro 144Hz Smartphone Gaming, 5G Android Téléphone Portable, 24GB RAM+1TB ROM, Snapdragon 8 Elite Gen 5, 6.85" 1.5K AMOLED Écran, FHD+, 50MP Caméra, 80W Chargeur, Transparent ',
          productType: 'SmartPhone',
          productQuantite:14

        }, 
        Quantite: 1
      },

    ];



    const cart = [

    {
    id: 0,
    itemsProduct:[],
    total: 0,   
    Quantite_cart:0

    }

  ];


  const users = [

     {

    UserId: 0,

    FirstName: '',

    LastName: '',

    Age: 0,

    Type: ''

     }

     
  ]

    return { items , cart , users};
  
}

}
