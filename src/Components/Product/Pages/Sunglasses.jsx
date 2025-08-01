function sunglasses(){
    const sunglasses = [
  
     { name: "Ray-Ban Aviators", image: "Ray-Ban Aviators.jpg",price: "रु 1500", description: "Classic aviator shades with UV protection." },
    { name: "Wayfarer Sunglasses", image: "Wayfarer Sunglasses.jpg",price: "रु 1800", description: "Iconic square frame with bold look." },
    { name: "Round Vintage Shades",image: "Round Vintage Shades.jpg", price: "रु 1200", description: "Retro circle frames with tinted lenses." },
    { name: "Cat-Eye Sunglasses",image: "Cat-Eye Sunglasses.jpg", price: "रु 1600", description: "Stylish frame for a sharp chic look." },
    { name: "Oversized Shades",image: "Oversized Shades.jpg", price: "रु 2200", description: "Covering large area, ideal for summer." },
    { name: "Sport Wrap Sunglasses",image: "Sport Wrap Sunglasses.jpg", price: "रु 2000", description: "Designed for outdoor activities." },
    { name: "Mirrored Aviators",image: "Mirrored Aviators.jpg", price: "रु 1700", description: "Reflective lenses with metal frame." },
    { name: "Polarized Shades", image: "Polarized Shades.jpg",price: "रु 2500", description: "Reduces glare, ideal for driving." },
    { name: "Gradient Lens Sunglasses",image: "Gradient Lens Sunglasses.jpg", price: "रु 1400", description: "Soft fade tint for stylish vibe." },
    { name: "Kids' Colorful Shades",image: "Kids' Colorful Shades.jpg", price: "रु 850", description: "Fun shades designed for children." },
    { name: "Men's Square Frame", image: "Men's Square Frame.jpg",price: "रु 1350", description: "Bold masculine look with UV filter." },
    { name: "Women's Butterfly Frame", image: "Women's Butterfly Frame.jpg",price: "रु 1850", description: "Elegant wide shape sunglasses." },
    { name: "Transparent Frame Shades", image: "Transparent Frame Shades.jpg",price: "रु 1600", description: "Trendy clear frame with contrast lens." },
    { name: "Tortoise Shell Sunglasses",image: "Tortoise Shell Sunglasses.jpg", price: "रु 1750", description: "Vintage pattern plastic frames." },
    { name: "Flip-up Sunglasses",image: "Flip-up Sunglasses.jpg", price: "रु 1900", description: "Convertible lens for indoor & outdoor." },
    { name: "Rimless Sunglasses",image: "Rimless Sunglasses.jpg", price: "रु 2200", description: "Lightweight minimalistic design." },
    { name: "Photochromic Sunglasses", image: "Photochromic Sunglasses.jpg",price: "रु 3000", description: "Changes tint with sunlight exposure." },
    { name: "Biker Style Shades",image: "Biker Style Shades.jpg", price: "रु 1550", description: "Bold wrap for adventurous rides." },
    { name: "Luxury Gold Frame",image: "Luxury Gold Frame.jpg", price: "रु 3200", description: "Premium design with gold plating." },
    { name: "Festival Reflective Shades",image: "Festival Reflective Shades.jpg", price: "रु 1450", description: "Funky and colorful reflective style." },
  ]
   return (
    <div>
      <h1>Sunglasses</h1>
      <div className="product">
        {sunglasses.map((item) => <div>
          <h2>{item.name}</h2>
          <img src={item.image} alt={item.name} />
          <p>Price: {item.price}</p>
          <p>Description: {item.description}</p>
        </div> )}

      </div>
    </div>
  );
}

export default sunglasses;

  
