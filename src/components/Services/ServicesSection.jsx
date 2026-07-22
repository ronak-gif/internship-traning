function Services() {
  return (
    <section className="p-10 bg-gray-100 text-center">
      <h2 className="text-3xl font-bold mb-6">Our Services</h2>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-5 bg-white rounded shadow">General Checkup</div>
        <div className="p-5 bg-white rounded shadow">Cardiology</div>
        <div className="p-5 bg-white rounded shadow">Dental Care</div>
      </div>
    </section>
  );
}

export default Services;