function FeaturedDoctors() {
  return (
    <section className="p-10 text-center">
      <h2 className="text-3xl font-bold mb-6">Featured Doctors</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="border p-5 rounded">Dr. John Smith</div>
        <div className="border p-5 rounded">Dr. Sarah Lee</div>
        <div className="border p-5 rounded">Dr. David Wilson</div>
      </div>
    </section>
  );
}

export default FeaturedDoctors;