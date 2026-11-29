const Car = ({ brand, index }) => {
  return <h2 className="text-xl font-semibold text-gray-800">{index}: I am a {brand} Car!</h2>;
};

export default Car;