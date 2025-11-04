import React, { useState } from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
const ppp = () => {
    const [cart,setcart]=useState([
  {
    "product_id": 1,
    "name": "Smartphone",
    "description": "High-end smartphone with advanced features.",
    "price": 599.99,
    "unit": "Piece",
    "image": "https://shop.greengadgets.net.au/cdn/shop/products/IPH15PRO128BLUA_55b26600-b4b4-451e-9fb1-8be23e77ba21_1024x.jpg?v=1705372808",
    "discount": 10,
    "availability": true,
    "brand": "BrandX",
    "category": "Electronics",
    "rating": 4.5,
    "reviews": [
      {
        "user_id": 1,
        "rating": 5,
        "comment": "Great phone with a superb camera!"
      },
      {
        "user_id": 2,
        "rating": 4,
        "comment": "Good performance, but the battery life could be better."
      }
    ]
  },
  {
    "product_id": 2,
    "name": "Laptop",
    "description": "Powerful laptop for work and gaming.",
    "price": 999.99,
    "unit": "Piece",
    "image": "https://i5.walmartimages.com/asr/69056846-b8a1-497a-b4f5-6172ab54b35d.a2102861007e11c433c127f2b63b038a.jpeg",
    "discount": 5,
    "availability": true,
    "brand": "BrandY",
    "category": "Electronics",
    "rating": 4.7,
    "reviews": [
      {
        "user_id": 3,
        "rating": 5,
        "comment": "Excellent laptop for gaming and work tasks."
      },
      {
        "user_id": 4,
        "rating": 4,
        "comment": "Good value for the price."
      }
    ]
  },
  {
    "product_id": 3,
    "name": "Wireless Headphones",
    "description": "Premium wireless headphones with noise-cancellation.",
    "price": 149.99,
    "unit": "Piece",
    "image": "https://m.media-amazon.com/images/I/61K4azdo8BL._AC_SL1500_.jpg",
    "discount": 15,
    "availability": true,
    "brand": "SoundMasters",
    "category": "Electronics",
    "rating": 4.8,
    "reviews": [
      {
        "user_id": 5,
        "rating": 5,
        "comment": "Top-notch sound quality and comfort."
      },
      {
        "user_id": 6,
        "rating": 4,
        "comment": "Impressive noise-cancellation, but a bit pricey."
      }
    ]
  },
  {
    "product_id": 4,
    "name": "Smartwatch",
    "description": "Feature-packed smartwatch with fitness tracking.",
    "price": 199.99,
    "unit": "Piece",
    "image": "https://cdn.arstechnica.net/wp-content/uploads/2022/08/Fitbit_Sense_2_3Qtr_Core_BlueMist_GoogleWallet_RGB_72dpi_NS.png",
    "discount": 10,
    "availability": true,
    "brand": "TechWear",
    "category": "Wearables",
    "rating": 4.6,
    "reviews": [
      {
        "user_id": 7,
        "rating": 4,
        "comment": "Great value for the features it offers."
      },
      {
        "user_id": 8,
        "rating": 5,
        "comment": "Sleek design and accurate fitness tracking."
      }
    ]
  },
  {
    "product_id": 5,
    "name": "Professional DSLR Camera",
    "description": "High-quality DSLR camera for photography enthusiasts.",
    "price": 499.99,
    "unit": "Piece",
    "image": "https://img.freepik.com/premium-photo/photo-top-view-digital-camera-isolated_948648-304.jpg",
    "discount": 5,
    "availability": true,
    "brand": "PhotoPro",
    "category": "Cameras",
    "rating": 4.9,
    "reviews": [
      {
        "user_id": 9,
        "rating": 5,
        "comment": "Exceptional image quality and versatility."
      },
      {
        "user_id": 10,
        "rating": 4,
        "comment": "A bit heavy, but the results are worth it."
      }
    ]
  },
  {
    "product_id": 6,
    "name": "Smart TV",
    "description": "High-definition smart TV with built-in streaming apps.",
    "price": 799.99,
    "unit": "Piece",
    "image": "https://st2.depositphotos.com/1000128/5298/i/950/depositphotos_52982327-stock-photo-smart-tv.jpg",
    "discount": 8,
    "availability": true,
    "brand": "ViewTech",
    "category": "Electronics",
    "rating": 4.7,
    "reviews": [
      {
        "user_id": 11,
        "rating": 5,
        "comment": "Stunning picture quality and user-friendly interface."
      },
      {
        "user_id": 12,
        "rating": 4,
        "comment": "A great addition to our home entertainment setup."
      }
    ]
  },
  {
    "product_id": 7,
    "name": "Tablet",
    "description": "Compact tablet for productivity and entertainment.",
    "price": 299.99,
    "unit": "Piece",
    "image": "https://freepngimg.com/thumb/tablet/22798-2-ipad-tablet-hd.png",
    "discount": 12,
    "availability": true,
    "brand": "TabTech",
    "category": "Electronics",
    "rating": 4.4,
    "reviews": [
      {
        "user_id": 13,
        "rating": 4,
        "comment": "Good value for the price, but the battery life could be better."
      },
      {
        "user_id": 14,
        "rating": 5,
        "comment": "Ideal for both work and entertainment on the go."
      }
    ]
  },
  {
    "product_id": 8,
    "name": "Gaming Console",
    "description": "Next-gen gaming console for immersive gaming experiences.",
    "price": 399.99,
    "unit": "Piece",
    "image": "https://img.freepik.com/premium-photo/game-controller-3d-render-with-modern-design-black-color-creative-object-clean-background_1020495-494041.jpg",
    "discount": 10,
    "availability": true,
    "brand": "GameX",
    "category": "Gaming",
    "rating": 4.8,
    "reviews": [
      {
        "user_id": 15,
        "rating": 5,
        "comment": "Incredible gaming performance and graphics."
      },
      {
        "user_id": 16,
        "rating": 4,
        "comment": "A must-have for gaming enthusiasts."
      }
    ]
  },
  {
    "product_id": 9,
    "name": "Energy-Efficient Refrigerator",
    "description": "Modern refrigerator with energy-saving features.",
    "price": 599.99,
    "unit": "Piece",
    "image": "https://img.us.news.samsung.com/us/wp-content/uploads/2018/01/14112246/2018-Family-Hub-refrigerator-4.jpg",
    "discount": 5,
    "availability": true,
    "brand": "CoolTech",
    "category": "Appliances",
    "rating": 4.6
  } 
])
  return (
    <main>
    <div>ELECTRONIC ITEMS</div>
    <div className='pppplo'>
    {cart.map((item,index)=>{
      return(
        <center key={index+1}>
            <Card style={{ width: '18rem'}} className='popo' > 
            <center>
              <Card.Img variant="top" src={item.image} style={{width:'9rem',height:'12rem'}}/>
            </center>
              <Card.Body>
                <Card.Title>{item.category}</Card.Title>
                <Card.Text >{item.description}</Card.Text>
                <Button variant="primary">{item.price}</Button>
              </Card.Body>
            </Card>
        </center>
      )
    })}
    </div>
    </main>

  )
}

export default ppp