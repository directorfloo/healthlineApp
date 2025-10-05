class Appointment {
  constructor(patientId, doctorId, datetime) {
    this.patientId = patientId;
    this.doctorId = doctorId;
    this.datetime = new Date(datetime);
    this.appointments = [];
    this.nextAppointmentId = 1;
  }


  get patientIdentification() {
    return this.patientId;
  }


  set patientIdentification(numberId) {
    if (!Number.isInteger(numberId)) {
      throw new Error("Patient ID must be integer");
    }
    this.patientId = numberId;
  }

  
  get doctorIdentification() {
    return this.doctorId;
  }

  
  set doctorIdentification(numberId) {
    if (!Number.isInteger(numberId)) {
      throw new Error("Doctor ID must be integer");
    }
    this.doctorId = numberId;
  }

 
  get appointmentTime() {
    return this.appointmentStatus;
  }

  
  set appointmentTime(status) {
    if (status) {
      this.appointmentStatus = "Scheduled";
    } else {
      this.appointmentStatus = "UnScheduled";
    }
  }

  get dateAndTime() {
    return this.datetime;
  }
  set dateAndTime(newDateTime) {
    const parsedDate = new Date(newDateTime);
    if (isNaN(parsedDate.getTime())) {
      throw new Error("Invalid date or time format");
    }
    this.datetime = parsedDate;
  }
  
  addAppointment() {
    const appointment = {
      id: this.nextAppointmentId++,
      patientId: this.patientId,
      doctorId: this.doctorId,
      datetime: this.datetime,
      status: this.appointmentStatus 
    };
    this.appointments.push(appointment);
    return appointment;
  }
}

module.exports = Appointment;
