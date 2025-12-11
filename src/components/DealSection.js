import "../Design/DealSection.css";
import lipstick2 from "../assets/lipstick2.jpg"; 

function DealSection() {
  return (
    <div className="deal-section">

      <img src={lipstick2} alt="Deal Product" className="deal-img" />

      <h2>SUMMER SALE START SOON</h2>
      <h3>50% Discount</h3>

      <button>Shop More</button>
    </div>
  );
}

export default DealSection;
