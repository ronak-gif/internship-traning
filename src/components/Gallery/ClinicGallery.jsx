function Gallery() {
  return (
    <section className="bg-gray-100 p-10 text-center">
      <h2 className="text-3xl font-bold mb-6">Clinic Gallery</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="bg-white p-10 rounded shadow">Image 1</div>
        <div className="bg-white p-10 rounded shadow">Image 2</div>
        <div className="bg-white p-10 rounded shadow">Image 3</div>
        <div className="bg-white p-10 rounded shadow">Image 4</div>
      </div>
    </section>
  );
}

export default Gallery;