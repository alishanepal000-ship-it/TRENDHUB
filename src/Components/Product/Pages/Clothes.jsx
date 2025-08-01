function clothes(){
    const clothes = [
    { 
    name: "Men's Denim Jacket", image: "Men's Denim Jacket.jpg",
     price: "रु 2200",
     description: "Classic blue denim with button closure." },
    { 
    name: "Women's Floral Dress",image: "Women's Floral Dress.jpg",
    price: "रु 3000", 
   description: "Lightweight and perfect for summer." },
    {
     name: "Unisex Cotton Hoodie",image: "Unisex Cotton Hoodie.jpg",
     price: "रु 1800",
   description: "Soft hoodie with front pocket and drawstring." },
    {
         name: "Men’s Slim Fit Shirt", image: "Men’s Slim Fit Shirt.jpg",
     price: "रु 1500",
     description: "Formal cotton shirt in slim fit cut." },
    { 
        name: "Women's Palazzo Pants",image: "Women's Palazzo Pants.jpg",
      price: "रु 1600",
     description: "Flowy, high-waisted cotton pants." },
    { name: "Printed T-Shirt",image: "Printed T-Shirt.jpg", price: "रु 950", description: "Trendy round-neck T-shirt with graphic design." },
    { name: "Black Leather Jacket",image: "Black Leather Jacket.jpg", price: "रु 4500", description: "Stylish biker jacket in pure leather." },
    { name: "Women's Long Kurti", image: "Women's Long Kurti.jpg",price: "रु 2100", description: "Embroidered kurti perfect for events." },
    { name: "Cargo Pants",image: "Cargo Pants.jpg", price: "रु 1750", description: "Multi-pocket utility pants for casual wear." },
    { name: "Denim Skirt", image: "Denim Skirt.jpg",price: "रु 1450", description: "High-waisted mini skirt in faded denim." },
    { name: "Men's Sweatshirt",image: "Men's Sweatshirt.jpg", price: "रु 1350", description: "Cozy fleece-lined pullover." },
    { name: "Women's Blazer",image: "Women's Blazer.jpg", price: "रु 3500", description: "Tailored blazer for formal occasions." },
    { name: "Boys' Cotton Shorts", image: "Boys' Cotton Shorts.jpg",price: "रु 900", description: "Comfortable summer wear for kids." },
    { name: "Girls' Party Frock",image: "Girls' Party Frock.jpg", price: "रु 1600", description: "Colorful and glittery party dress." },
    { name: "Ethnic Sherwani",image: "Ethnic Sherwani.jpg", price: "रु 6500", description: "Traditional wear for weddings." },
    { name: "Women’s Crop Top",image: "Women’s Crop Top.jpg", price: "रु 850", description: "Stylish cotton crop top for casual days." },
    { name: "Men’s Polo Shirt",image: "Men’s Polo Shirt.jpg", price: "रु 1150", description: "Breathable polo shirt with collar." },
    { name: "Unisex Windcheater",image: "Unisex Windcheater.jpg", price: "रु 2000", description: "Weather-proof and stylish." },
    { name: "Women’s Maxi Dress",image: "Women’s Maxi Dress.jpg", price: "रु 2700", description: "Long dress perfect for evening outings." },
    { name: "Jogger Pants",image: "Jogger Pants.jpg",price: "रु 1300", description: "Stretchy joggers for gym or lounge wear." },
  ]
   return (
    <div>
      <h1>Clothing</h1>
      <div className="product">
        {clothes.map((item) => <div>
          <h2>{item.name}</h2>
          <img src={item.image} alt={item.name} />
          <p>Price: {item.price}</p>
          <p>Description: {item.description}</p>
        </div> )}

      </div>
    </div>
  );
}

export default clothes;

  
