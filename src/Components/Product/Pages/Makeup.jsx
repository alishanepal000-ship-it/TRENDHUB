// import ProductList from "../components/ProductList";
// import products from "../data/products";
import "./makeup.css";

function Makeup() {

  const makeup = [
    { name: "Lakme Lipstick",image: "Lakme╠ü Lipstick.jpg", price: "रु 850", description: "Long-lasting matte lipstick for bold looks." },
    { name: "Maybelline Mascara", image: "Maybelline Mascara.jpg",price: "रु 1100", description: "Volumizing waterproof mascara for dramatic lashes." },
    { name: "L'Oréal Foundation",image: "L'Oréal Foundation.jpg", price: "रु 1500", description: "Full coverage foundation for all skin types." },
    { name: "Revlon Blush",image: "Revlon Blush.jpg", price: "रु 950", description: "Smooth blend blush for natural radiance." },
    { name: "Nykaa Eyeliner", image: "Nykaa Eyeliner.jpg",price: "रु 620", description: "Smudge-proof liquid eyeliner for sharp eyes." },
    { name: "Faces Canada Compact", image: "Faces Canada Compact.jpg",price: "रु 700", description: "Pressed powder for oil control and smooth finish." },
    { name: "Swiss Beauty Highlighter",image: "Swiss Beauty Highlighter.jpg", price: "रु 680", description: "Shimmery highlighter to enhance your glow." },
    { name: "Colorbar Primer",image: "Colorbar Primer.jpg", price: "रु 900", description: "Smooth base primer for flawless makeup." },
    { name: "Huda Beauty Palette",image: "Huda Beauty Palette.jpg", price: "रु 2200", description: "18-shade eyeshadow palette with vibrant hues." },
    { name: "Avon Lip Gloss",image: "Avon Lip Gloss.jpg", price: "रु 500", description: "Moisturizing lip gloss with subtle shine." },
    { name: "Miss Claire Brow Pencil",image: "Miss Claire Brow Pencil.jpg", price: "रु 280", description: "Define brows with a natural finish." },
    { name: "MAC Setting Spray",image: "MAC Setting Spray.jpg", price: "रु 2500", description: "Fix+ spray to set makeup and refresh skin." },
    { name: "Wet n Wild Contour Kit", image: "Wet n Wild Contour Kit.jpg",price: "रु 1150", description: "Contour and highlight duo for sculpted looks." },
    { name: "Inglot Gel Eyeliner", image: "Inglot Gel Eyeliner.jpg",price: "रु 1350", description: "Waterproof and smudge-proof gel eyeliner." },
    { name: "Essence Nail Polish",image: "Essence Nail Polish.jpg", price: "रु 180", description: "Vibrant, quick-dry nail color." },
    { name: "Fenty Beauty Bronzer", image: "Fenty Beauty Bronzer.jpg",price: "रु 3400", description: "Sun-kissed glow bronzer with matte finish." },
    { name: "E.L.F. Makeup Remover",image: "E.L.F. Makeup Remover.jpg", price: "रु 650", description: "Gentle wipes to remove all makeup easily." },
    { name: "PAC Beauty Blender",image: "PAC Beauty Blender.jpg", price: "रु 480", description: "Soft sponge for perfect foundation blending." },
    { name: "Clinique Moisturizer",image: "Clinique Moisturizer.jpg", price: "रु 3000", description: "Hydrating moisturizer for daily use." },
    { name: "Sugar Cosmetics Tint", image: "Sugar Cosmetics Tint.jpg",price: "रु 799", description: "Lip and cheek tint with long wear." },
  ]

  return (
    <div>
      <h1>Makeup Item</h1>
      <div className="product">
        {makeup.map((item) => <div>
          <h2>{item.name}</h2>
          <img src={item.image} alt={item.name} />
          <p>Price: {item.price}</p>
          <p>Description: {item.description}</p>
        </div> )}

      </div>
    </div>
  );
}

export default Makeup;
