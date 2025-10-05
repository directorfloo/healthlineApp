const Doctor = require('./Health'); 

describe("Test for HealthApp condition", () => {

  test("Doctor should be able to write his name", () => {
    const doctor = new Health("Olamide", "Cardiology", "Lagos", 1234567890);
    expect(doctor.doctorName).toBe("Olamide"); 
  });

  test("Department name should be correct", () => {
    const doctor = new Health("Olamide", "Cardiology", "Lagos", 1234567890);
    expect(doctor.departmentName).toBe("Cardiology");
  });

  test("Contact must be an integer", () => {
    const doctor = new Health("Olamide", "Cardiology", "Lagos", 1234567890);
    expect(() => {
      doctor.contactNumber = "notNumber";
    }).toThrow("contact must be integer");
  });

  test("Doctor should have an auto-incrementing ID", () => {
    const doctor = new Health("Olamide", "Cardiology", "Lagos", 1234567890);
    const doc1 = doctor.addDoctor();
    const doc2 = doctor.addDoctor();

    expect(doc1.id).toBe(1);
    expect(doc2.id).toBe(2);
  });
});
