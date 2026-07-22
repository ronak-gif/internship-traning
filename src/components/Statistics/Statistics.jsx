function Statistics() {
  return (
    <section className="p-10 text-center">
      <h2 className="text-3xl font-bold mb-6">Statistics</h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        <div>
          <h3 className="text-2xl font-bold">50+</h3>
          <p>Doctors</p>
        </div>

        <div>
          <h3 className="text-2xl font-bold">10K+</h3>
          <p>Patients</p>
        </div>

        <div>
          <h3 className="text-2xl font-bold">15+</h3>
          <p>Departments</p>
        </div>

        <div>
          <h3 className="text-2xl font-bold">20+</h3>
          <p>Years</p>
        </div>
      </div>
    </section>
  );
}

export default Statistics;