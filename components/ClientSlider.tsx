export default function ClientSlider() {
  // Add your client logo paths here
  const logos = [
    { name: "Client 1", url: "/logos/c1.png" },
    { name: "Client 2", url: "/logos/c2.png" },
    { name: "Client 3", url: "/logos/c3.png" },
    { name: "Client 4", url: "/logos/c4.png" },
    { name: "Client 5", url: "/logos/c5.png" },
  ];

  return (
    <div className="w-full overflow-hidden relative">
      <div className="flex space-x-16 animate-infinite-scroll w-max">
        {/* Duplicate items for seamless loop */}
        {[...logos, ...logos].map((logo, index) => (
          <div key={index} className="flex items-center justify-center h-16 w-32">
             <span className="text-gray-300 font-bold grayscale opacity-60 hover:opacity-100 hover:grayscale-0 transition-all cursor-default">
               {logo.name} 
             </span>
             {/* If you have images, use: <img src={logo.url} alt={logo.name} className="..." /> */}
          </div>
        ))}
      </div>
      {/* Gradient Fade Edges */}
      <div className="absolute inset-y-0 left-0 w-20 bg-gradient-to-r from-white to-transparent pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-20 bg-gradient-to-l from-white to-transparent pointer-events-none" />
    </div>
  );
}